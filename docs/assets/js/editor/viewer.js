// /blog/view/: a post drawn the way the blog's post layout draws it.
// ?preview=<id>: the editor's copy in this browser. ?p=<key>: an "only me" post
// in the private repository (blog-drafts/<key>.json), read after GitHub sign-in.
import {schema} from './schema.js';
import {bodyHTML} from './format.js';
import * as store from './store.js';

const root = document.getElementById('pv');
const $ = s => root.querySelector(s);
const BASE = root.dataset.base.replace(/\/$/, '');
const DATA = JSON.parse(document.getElementById('blog-data').textContent || '{}');
const q = new URLSearchParams(location.search);

function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
}

function banner(text, action) {
  const b = $('[data-banner]');
  b.textContent = text;
  if (action) b.append(' ', action);
}

const longDay = s => {
  const d = s ? new Date(String(s).replace(' ', 'T').replace(/ ([+-]\d\d)(\d\d)$/, '$1:$2')) : new Date();
  return (isNaN(d) ? new Date() : d).toLocaleDateString('en-US', {year: 'numeric', month: 'long', day: 'numeric'});
};

function head(m) {
  const h = $('[data-head]');
  const kind = (DATA.kinds || []).find(k => k.key === m.kind);
  const eye = el('p', 'page__eyebrow');
  eye.append(el('time', '', longDay(m.date)));
  if (kind) eye.append(` · ${kind.label}`);
  h.append(eye, el('h1', 'page__title', m.title || 'Untitled'));
  if (m.fields && m.fields.length) {
    const tags = el('span', 'tags');
    for (const key of m.fields) {
      const f = (DATA.fields || []).find(x => x.key === key);
      const t = el('span', 'tag tag--topic', f ? f.label : key);
      if (f && f.pen) t.style.setProperty('--tag', `var(--pen-${f.pen})`);
      tags.append(t);
    }
    const p = el('p', 'post__fields');
    p.append(tags);
    h.append(p);
  }
  if (m.description && m.description.trim()) h.append(el('p', 'page__lede', m.description));
  const p = m.paper || {};
  if (m.kind === 'paper' && p.title) {
    const a = el('aside', 'paper-ref');
    a.setAttribute('aria-label', 'Paper');
    a.append(el('p', 'paper-ref__kind', 'Paper'));
    const t = el('p', 'paper-ref__title');
    if (p.link) {
      const l = el('a', '', p.title);
      l.href = p.link;
      t.append(l);
    } else t.textContent = p.title;
    a.append(t);
    if (p.authors || p.venue) a.append(el('p', 'paper-ref__meta', [p.authors, p.venue].filter(Boolean).join(' · ')));
    const links = (p.links || []).filter(l => l.label && l.url);
    if (links.length) {
      const ls = el('p', 'paper-ref__links');
      for (const l of links) {
        const x = el('a', '', l.label);
        x.href = l.url;
        ls.append(x);
      }
      a.append(ls);
    }
    h.append(a);
  }
  $('[data-crumb]').textContent = m.title || 'Post';
  document.title = `${m.title || 'Post'} · ${document.title.split(' · ').pop()}`;
}

// as _layouts/post.html: tables scroll in their own box, code can take focus
const layoutFixes = html => html
  .replaceAll('<table', '<div class="table-scroll"><table').replaceAll('</table>', '</table></div>')
  .replaceAll('<pre class="highlight">', '<pre class="highlight" tabindex="0">');

function renderMath(node) {
  const go = () => window.renderMathInElement(node, {
    delimiters: [{left: '$$', right: '$$', display: true}, {left: '\\[', right: '\\]', display: true}, {left: '\\(', right: '\\)', display: false}],
    macros: Object.fromEntries(['blue', 'red', 'green', 'purple', 'teal', 'magenta', 'pencil'].map(p => ['\\' + p, `\\htmlClass{${p}}{#1}`])),
    trust: c => c.command === '\\htmlClass',
    strict: c => (c === 'htmlExtension' ? 'ignore' : 'warn'),
  });
  if (window.renderMathInElement) return go();
  let tries = 0;
  const t = setInterval(() => {
    if (window.renderMathInElement) { clearInterval(t); go(); } else if (++tries > 100) clearInterval(t);
  }, 100);
}

async function show(rec, note) {
  const m = rec.meta || {};
  const doc = schema.nodeFromJSON(rec.doc);
  // pictures added in the editor live in this browser's storage
  const local = new Map();
  const ids = [];
  doc.descendants(n => {
    if (n.type.name === 'figure' && /^local:/.test(n.attrs.src)) ids.push(n.attrs.src);
  });
  for (const src of ids) {
    const img = await store.getImage(src.slice(6)).catch(() => null);
    if (img) local.set(src, URL.createObjectURL(img.blob));
  }
  const src = s => local.get(s) || (s.startsWith('/') && !s.startsWith('//') ? BASE + s : s);
  head(m);
  $('[data-body]').innerHTML = layoutFixes(await bodyHTML(m, doc, src));
  $('[data-article]').hidden = false;
  banner(note);
  renderMath($('[data-article]'));
}

async function main() {
  if (q.get('preview')) {
    const rec = await store.getDraft(q.get('preview')).catch(() => null);
    if (!rec) return banner('Nothing to preview here any more. Press Preview in the editor again.');
    return show(rec, 'Preview: this is how the post will look. Nothing has been saved to GitHub or published.');
  }
  const key = q.get('p');
  if (!key || !/^[\w.-]+$/.test(key)) return banner('No post given.');
  if (!window.GHAUTH || !GHAUTH.signedIn) {
    const b = el('button', 'pill', 'Sign in with GitHub');
    b.type = 'button';
    b.addEventListener('click', () => GHAUTH.signIn(location.pathname + location.search));
    return banner('This post is only for its owner.', b);
  }
  let rec;
  try {
    rec = await GHAUTH.json(`blog-drafts/${key}.json`);
  } catch (e) {
    const msg = e.message === 'denied' ? 'This post is not there, or this sign-in cannot open it.'
      : e.message === 'signin' ? 'Sign in again to open this post.' : 'Could not reach GitHub; try again.';
    return banner(msg);
  }
  await show(rec, 'Only you can see this post. It is kept in the private repository and is not on the public blog.');
}

// gh-auth.js is deferred: wait for it before reading the sign-in
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => main());
else main();
