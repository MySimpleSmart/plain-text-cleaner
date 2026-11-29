import { createToast } from './toast.js';
import { bindPageSettings, pageSettingsKeys } from './page-settings.js';
import { bindConfirmDialog } from './confirm-dialog.js';
import { bindSettingsDisclosure } from './settings-disclosure.js';
import { createCopyFeedback } from './copy-feedback.js';

window.SharedUI = Object.freeze({ createToast, bindPageSettings, pageSettingsKeys, bindConfirmDialog, bindSettingsDisclosure, createCopyFeedback });
