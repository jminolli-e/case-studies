(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.expand-button').forEach(button => {
    const panel = document.getElementById(button.getAttribute('aria-controls'));
    const card = button.closest('.case-card');
    let animation;
    button.addEventListener('click', () => {
      const opening = button.getAttribute('aria-expanded') !== 'true';
      const start = panel.hidden ? 0 : panel.getBoundingClientRect().height;
      if (animation) { animation.cancel(); animation = null; }
      button.setAttribute('aria-expanded', String(opening));
      card.classList.toggle('is-open', opening);
      panel.hidden = false;
      panel.inert = !opening;
      if (reduced || !panel.animate) { panel.hidden = !opening; return; }
      const end = opening ? panel.scrollHeight : 0;
      animation = panel.animate({height:[start+'px',end+'px'],opacity:[opening ? .4 : 1,opening ? 1 : 0]}, {duration:opening ? 390 : 280,easing:'cubic-bezier(.22,1,.36,1)'});
      animation.onfinish = () => { panel.hidden = !opening; animation = null; };
    });
  });
})();
