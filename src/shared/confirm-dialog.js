export function bindConfirmDialog({ dialog, trigger, cancel, confirm, onConfirm }) {
  if (trigger) trigger.addEventListener('click', () => dialog.showModal());
  cancel.addEventListener('click', () => dialog.close());
  confirm.addEventListener('click', () => {
    dialog.close();
    onConfirm();
  });
  return { open: () => dialog.showModal(), close: () => dialog.close() };
}
