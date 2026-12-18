'use strict';
// Interactive home field notes: the source articles remain in the page HTML.
(() => {
  const triggers = [...document.querySelectorAll('[data-field-note-trigger]')];
  const panels = [...document.querySelectorAll('[data-field-note-panel]')];
  if (!triggers.length || !panels.length) return;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  function hideNotes(restoreFocus) {
    const active = triggers.find(button => button.getAttribute('aria-expanded') === 'true');
    triggers.forEach(button => button.setAttribute('aria-expanded','false'));
    panels.forEach(panel => panel.hidden = true);
    if (restoreFocus && active) active.focus();
  }
  triggers.forEach(button => button.addEventListener('click', () => {
    const panel = document.getElementById(button.dataset.fieldNoteTrigger);
    if (!panel || !panels.includes(panel)) return;
    if (button.getAttribute('aria-expanded') === 'true') {
      hideNotes(false);
      return;
    }
    hideNotes(false);
    panel.hidden = false;
    button.setAttribute('aria-expanded','true');
    panel.scrollIntoView({
      behavior: reduceMotion.matches ? 'auto' : 'smooth',
      block: 'start'
    });
    panel.focus({preventScroll:true});
  }));
  panels.forEach(panel => {
    panel.querySelector('[data-field-note-close]')?.addEventListener('click', () => hideNotes(true));
  });
})();
