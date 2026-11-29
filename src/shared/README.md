# Shared UI

These small browser components are used by both `/editor` and `/document`:

- `toast.js`: timed, accessible notification state.
- `copy-feedback.js`: temporary copied label and disabled button state.
- `confirm-dialog.js`: opening and closing native confirmation dialogs.
- `page-settings.js`: shared page view, line numbers, and toolbar position preferences.
- `settings-disclosure.js`: settings panel dismissal.

`index.js` exposes them as `window.SharedUI`. `npm run bundle` creates
`assets/shared-ui.js`, adds its Subresource Integrity value to both pages, and
updates the strict CSP hash in `vercel.json`. Page-specific markup, styles,
editor logic, and document logic remain in their existing files.
