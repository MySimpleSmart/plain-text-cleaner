export function bindSettingsDisclosure(details, { onOpen } = {}) {
  details.addEventListener('toggle', () => {
    if (details.open && onOpen) onOpen();
  });
  document.addEventListener('click', event => {
    if (!details.contains(event.target)) details.open = false;
  });
  return { close: () => { details.open = false; } };
}
