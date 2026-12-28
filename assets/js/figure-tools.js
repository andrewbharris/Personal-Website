/* Simulated X-ray comparisons and figure keys. Loaded deferred on the symptom and arthritis pages.
   Without it, the static two-panel images and their captions stay in place. */
(() => {
  document.querySelectorAll('.xray-compare').forEach((fig) => {
    const live = fig.querySelector('.xc-live');
    if (!live) return;
    const img = live.querySelector('.xc-img');
    const btns = Array.from(live.querySelectorAll('button[data-src]'));
    const status = live.querySelector('.xc-status');
    // The head script has already swapped in the switchable view (html.js), so the static pair is not
    // downloaded as well. Fall back to the static pair if either matched image fails to load.
    const fallBack = () => fig.classList.add('xc-failed');
    img.addEventListener('error', fallBack);
    btns.forEach((b) => {
      const pre = new Image();
      pre.onerror = fallBack;
      pre.src = b.dataset.src;
    });
    const select = (b) => {
      btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      img.src = b.dataset.src;
      img.alt = b.dataset.alt;
      if (status) status.textContent = b.textContent.trim() + ' view shown.';
    };
    btns.forEach((b) => b.addEventListener('click', () => select(b)));
  });
  const openKey = () => {
    if (location.hash !== '#joint-changes') return;
    const f = document.getElementById('joint-changes');
    const d = f && f.querySelector('details');
    if (!d) return;
    d.open = true;
    requestAnimationFrame(() => f.scrollIntoView());
  };
  window.addEventListener('load', openKey);
  openKey();
  window.addEventListener('hashchange', openKey);
})();
