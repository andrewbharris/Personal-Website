/* Load once after the page header, or defer. No effect outside illustrated interior headers.
   With JS disabled the title still wraps safely and the banner can grow by a line. */
(() => {
  const title = document.querySelector('.page-header .ph-motif ~ .wrap h1');
  if (!title) return;
  const band = title.closest('.page-header');
  const wide = matchMedia('(min-width: 861px)');
  function fitTitle() {
    if (!wide.matches) {
      band.style.removeProperty('--line-space');
      return;
    }
    const framed = title.getBoundingClientRect().height;
    title.classList.add('measure-original-title');
    const original = title.getBoundingClientRect().height;
    title.classList.remove('measure-original-title');
    const extra = Math.max(0, Math.min(60, framed - original));
    band.style.setProperty('--line-space', (extra / 2) + 'px');
  }
  fitTitle();
  if (document.fonts) document.fonts.ready.then(fitTitle);
  if ('ResizeObserver' in window) {
    const resize = new ResizeObserver(fitTitle);
    resize.observe(title);
    resize.observe(title.parentElement);
    // The title may keep its capped width while the viewport crosses a breakpoint.
    wide.addEventListener('change', fitTitle);
  } else {
    window.addEventListener('resize', fitTitle, {passive:true});
  }
})();
