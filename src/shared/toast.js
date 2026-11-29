export function createToast(element, { reducedMotion = { matches: false }, transitionMs = 0 } = {}) {
  let visibleTimer;
  let clearTimer;

  function hide() {
    clearTimeout(visibleTimer);
    clearTimeout(clearTimer);
    element.classList.remove('visible');
    if (reducedMotion.matches || transitionMs === 0) element.textContent = '';
    else clearTimer = setTimeout(() => {
      if (!element.classList.contains('visible')) element.textContent = '';
    }, transitionMs);
  }

  function show(text, duration = text.length > 55 ? 6000 : 3000) {
    clearTimeout(visibleTimer);
    clearTimeout(clearTimer);
    element.textContent = text;
    element.classList.add('visible');
    visibleTimer = setTimeout(hide, duration);
  }

  return { show, hide };
}
