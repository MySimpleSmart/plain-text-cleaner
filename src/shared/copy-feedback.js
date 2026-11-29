export function createCopyFeedback(button, { idleLabel, copiedLabel, canCopy, onReset, duration = 2600 }) {
  let timer;

  function reset() {
    clearTimeout(timer);
    timer = undefined;
    button.textContent = idleLabel;
    button.classList.remove('copied');
    button.disabled = !canCopy();
    if (onReset) onReset();
  }

  function copied() {
    reset();
    button.textContent = copiedLabel;
    button.classList.add('copied');
    button.disabled = true;
    timer = setTimeout(reset, duration);
  }

  return { reset, copied };
}
