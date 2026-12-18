/* Thesis page boot: show the notes when signed in with GitHub, else start the game. */
'use strict';
(async () => {
  let shown = false;
  try { shown = await VAULT.boot(); } catch (_) { shown = false; }
  if (!shown) {
    document.getElementById('gate').hidden = false;
    WORLD.start();
  }
})();
