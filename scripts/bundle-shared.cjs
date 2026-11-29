const path = require('node:path');
const esbuild = require('esbuild');

esbuild.buildSync({
  entryPoints: [path.join(__dirname, '../src/shared/index.js')],
  outfile: path.join(__dirname, '../assets/shared-ui.js'),
  bundle: true,
  minify: true,
  format: 'iife',
  platform: 'browser',
  target: ['es2022'],
  logLevel: 'warning'
});
