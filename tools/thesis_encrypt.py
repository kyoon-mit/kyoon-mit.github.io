#!/usr/bin/env python3
"""Build the thesis notes for the site, and the password check for the /thesis/ tree.

The notes live outside the repository, one folder per section:

    SRC/
      bns/
        _section.md       first line "# Title"; the rest is the section's note
        01-a-note.md      an article: first line "# Title", then Markdown
        02-snippet.tex    a LaTeX snippet; title from a first line "% Title"

Notes (default): written unencrypted to ../site-private/build/thesis.json, which the
page reads from the private repository after GitHub sign-in:

    uv run --no-project --with cryptography python tools/thesis_encrypt.py

Password check (--check): docs/thesis/check.json holds only a fixed marker encrypted
with the password (PBKDF2-HMAC-SHA256, 1,000,000 iterations -> AES-256-GCM), so the
tree can tell the right password from a wrong one. The password is prompted for (or
read from THESIS_PASSWORD) and never written to disk:

    uv run --no-project --with cryptography python tools/thesis_encrypt.py --check
"""
import argparse
import base64
import datetime
import getpass
import json
import os
import re
import secrets
import sys
from pathlib import Path

from cryptography.exceptions import InvalidTag
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC

ITER = 1_000_000
AAD = b"thesis-vault-v1"
OUT = Path(__file__).resolve().parent.parent / "docs" / "thesis" / "vault.json"


def derive(pw: str, salt: bytes, iters: int) -> bytes:
    kdf = PBKDF2HMAC(algorithm=hashes.SHA256(), length=32, salt=salt, iterations=iters)
    return kdf.derive(pw.encode("utf-8"))


def title_of(text: str, fallback: str, mark: str) -> tuple[str, str]:
    lines = text.splitlines()
    if lines and lines[0].startswith(mark + " "):
        return lines[0][len(mark) + 1:].strip(), "\n".join(lines[1:]).strip("\n")
    return fallback, text


def collect(src: Path) -> dict:
    sections = []
    for d in sorted(p for p in src.iterdir() if p.is_dir() and not p.name.startswith(".")):
        sec = {"id": re.sub(r"[^a-z0-9-]", "-", d.name.lower()), "title": d.name.upper(), "note": "", "articles": []}
        head = d / "_section.md"
        if head.exists():
            sec["title"], sec["note"] = title_of(head.read_text(), sec["title"], "#")
        for f in sorted(d.iterdir()):
            if f.name.startswith(("_", ".")) or f.suffix not in (".md", ".tex"):
                continue
            text = f.read_text()
            kind = "tex" if f.suffix == ".tex" else "md"
            title, body = title_of(text, f.stem, "%" if kind == "tex" else "#")
            sec["articles"].append({"id": f.stem, "title": title, "kind": kind, "text": body if kind == "md" else text})
        sections.append(sec)
    return {
        "title": "My unfinished LaTeX snippets",
        "built": datetime.date.today().isoformat(),
        "sections": sections,
    }


CHECK = Path(__file__).resolve().parent.parent / "docs" / "thesis" / "check.json"
CHECK_AAD = b"thesis-check-v1"
SRC_DEFAULT = Path(__file__).resolve().parent.parent.parent / "site-private" / "thesis"
PLAIN_DEFAULT = Path(__file__).resolve().parent.parent.parent / "site-private" / "build" / "thesis.json"


def write_check() -> int:
    """docs/thesis/check.json: a fixed marker encrypted with the password, nothing else."""
    pw = os.environ.get("THESIS_PASSWORD") or getpass.getpass("Thesis password: ")
    if not pw:
        print("empty password", file=sys.stderr)
        return 1
    if not os.environ.get("THESIS_PASSWORD") and getpass.getpass("Repeat: ") != pw:
        print("passwords differ", file=sys.stderr)
        return 1
    if OUT.exists():  # the old vault, while it is still there, catches a typo
        old = json.loads(OUT.read_text())
        try:
            AESGCM(derive(pw, base64.b64decode(old["salt"]), old["iter"])).decrypt(
                base64.b64decode(old["iv"]), base64.b64decode(old["ct"]), AAD)
        except InvalidTag:
            print("This password does not open the existing vault.json; check it and try again.", file=sys.stderr)
            return 2
    salt, iv = secrets.token_bytes(16), secrets.token_bytes(12)
    ct = AESGCM(derive(pw, salt, ITER)).encrypt(iv, CHECK_AAD, CHECK_AAD)
    b64 = lambda b: base64.b64encode(b).decode("ascii")
    CHECK.write_text(json.dumps({"v": 1, "kdf": "PBKDF2-SHA256", "iter": ITER, "salt": b64(salt), "iv": b64(iv), "ct": b64(ct)}, indent=1) + "\n")
    print(f"wrote {CHECK} (holds no notes)")
    return 0


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("src", type=Path, nargs="?", default=SRC_DEFAULT, help="folder with one subfolder per section (default ../site-private/thesis)")
    ap.add_argument("--plain", type=Path, default=PLAIN_DEFAULT, help="where to write the notes (default ../site-private/build/thesis.json)")
    ap.add_argument("--check", action="store_true", help="write docs/thesis/check.json from the password instead")
    args = ap.parse_args()
    if args.check:
        return write_check()
    args.plain.parent.mkdir(parents=True, exist_ok=True)
    args.plain.write_text(json.dumps(collect(args.src), ensure_ascii=False, indent=1) + "\n")
    print(f"wrote {args.plain}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
