import { Editor, Extension, Node } from '@tiptap/core';
import { Plugin } from '@tiptap/pm/state';
import { closeHistory } from '@tiptap/pm/history';
import StarterKit from '@tiptap/starter-kit';
import { ListKit } from '@tiptap/extension-list';
import { TableKit } from '@tiptap/extension-table';
import { Mathematics } from '@tiptap/extension-mathematics';
import katex from 'katex';
import 'katex/dist/katex.min.css';

const DocumentLimit = Extension.create({
  name: 'documentLimit',
  addProseMirrorPlugins() {
    return [new Plugin({ filterTransaction: transaction => !transaction.docChanged || transaction.doc.textContent.length <= 100000 })];
  }
});

const safeImageSource = value => typeof value === 'string' && value.length <= 1500000 &&
  /^data:image\/(?:png|jpeg|webp|gif);base64,[A-Za-z0-9+/]+={0,2}$/u.test(value);

const LocalImage = Node.create({
  name: 'localImage',
  group: 'block',
  atom: true,
  selectable: true,
  isolating: true,
  addAttributes() {
    return {
      src: { default: '', parseHTML: element => element.querySelector('img')?.getAttribute('src') || '' },
      alt: { default: '', parseHTML: element => element.querySelector('img')?.getAttribute('alt') || '' }
    };
  },
  parseHTML() { return [{ tag: 'figure[data-type="local-image"]' }]; },
  renderHTML({ node }) {
    const src = safeImageSource(node.attrs.src) ? node.attrs.src : '';
    return ['figure', { 'data-type': 'local-image' }, ['img', { src, alt: String(node.attrs.alt || '').slice(0, 120) }]];
  }
});

window.isSafeDocumentImage = safeImageSource;
window.separateDocumentUndo = editor => editor.view.dispatch(closeHistory(editor.state.tr));

window.renderDocumentMathInto = (element, latex, displayMode) => katex.render(latex, element, {
  displayMode, trust: false, throwOnError: false, maxSize: 8, maxExpand: 1000
});
window.previewDocumentMath = (latex, displayMode, element) => katex.render(latex, element, {
  displayMode, trust: false, throwOnError: true, maxSize: 8, maxExpand: 1000
});

window.createDocumentEditor = (element, content, onUpdate, onSelectionUpdate) => new Editor({
  element,
  injectCSS: false,
  extensions: [
    StarterKit.configure({ bulletList: false, orderedList: false, listItem: false, listKeymap: false }),
    ListKit.configure({ taskItem: { nested: true } }),
    TableKit.configure({ table: { resizable: false } }),
    Mathematics.configure({
      katexOptions: { trust: false, throwOnError: false, maxSize: 8, maxExpand: 1000 },
      blockOptions: { onClick: (node, pos) => window.openDocumentFormula?.('block', node.attrs.latex, pos) },
      inlineOptions: { onClick: (node, pos) => window.openDocumentFormula?.('inline', node.attrs.latex, pos) }
    }),
    LocalImage,
    DocumentLimit
  ],
  content,
  onUpdate,
  onSelectionUpdate,
  editorProps: {
    attributes: { 'aria-label': 'Document. Type or paste here.', 'role': 'textbox', 'aria-multiline': 'true', 'spellcheck': 'true' },
    handleDrop: () => true,
    handlePaste: (_view, event) => {
      if (window.handleDocumentPaste) return window.handleDocumentPaste(event);
      return false;
    }
  }
});
