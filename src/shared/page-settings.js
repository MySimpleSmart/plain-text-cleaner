const keys = {
  pageView: 'plain-text-cleaner.page-view.v1',
  lineNumbers: 'plain-text-cleaner.line-numbers.v1',
  toolbarPosition: 'plain-text-cleaner.toolbar-position.v1'
};
export const pageSettingsKeys = Object.freeze(keys);

export function bindPageSettings({ body, pageView, lineNumbers, toolbarOptions, pageClass, toolbarClass, onChange, onLineNumbersChange }) {
  const read = key => {
    try { return localStorage.getItem(key); } catch { return null; }
  };
  const write = (key, value) => {
    try { localStorage.setItem(key, value); } catch { /* Preferences still work for this session. */ }
  };

  pageView.checked = read(keys.pageView) === 'true';
  lineNumbers.checked = read(keys.lineNumbers) === 'true';
  let toolbarPosition = read(keys.toolbarPosition) === 'top' ? 'top' : 'bottom';

  function apply() {
    body.classList.toggle(pageClass, pageView.checked);
    body.classList.toggle(toolbarClass, toolbarPosition === 'top');
    if (onLineNumbersChange) onLineNumbersChange(lineNumbers.checked);
  }

  const selected = toolbarOptions.find(option => option.value === toolbarPosition);
  if (selected) selected.checked = true;
  apply();

  pageView.addEventListener('change', () => {
    write(keys.pageView, String(pageView.checked));
    apply();
    onChange();
  });
  lineNumbers.addEventListener('change', () => {
    write(keys.lineNumbers, String(lineNumbers.checked));
    apply();
    onChange();
  });
  for (const option of toolbarOptions) option.addEventListener('change', () => {
    if (!option.checked) return;
    toolbarPosition = option.value;
    write(keys.toolbarPosition, toolbarPosition);
    apply();
    onChange();
  });

  return { get toolbarPosition() { return toolbarPosition; } };
}
