// Builds _ds_bundle.js: every components/<group>/<Name>.tsx, put on
// window.OpenVitalsDesignSystem_626946 for the preview cards and the UI kit.
// They are opened as plain pages, so React stays the page's own global.
//
//   npm run bundle
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, posix } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const NAMESPACE = 'OpenVitalsDesignSystem_626946';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');

const dirs = (path) => readdirSync(path, { withFileTypes: true })
  .filter((entry) => entry.isDirectory()).map((entry) => entry.name).sort();

const ids = dirs(join(root, 'components')).flatMap((group) =>
  readdirSync(join(root, 'components', group))
    .filter((file) => file.endsWith('.tsx')).sort()
    .map((file) => `components/${group}/${file.slice(0, -'.tsx'.length)}`));

const problems = [];

const modules = ids.map((id) => {
  const { outputText, diagnostics } = ts.transpileModule(readFileSync(join(root, `${id}.tsx`), 'utf8'), {
    fileName: `${id}.tsx`,
    reportDiagnostics: true,
    compilerOptions: {
      target: ts.ScriptTarget.ES2020,
      module: ts.ModuleKind.CommonJS,
      jsx: ts.JsxEmit.React,
      esModuleInterop: true,
    },
  });
  for (const d of diagnostics) problems.push(`${id}.tsx: ${ts.flattenDiagnosticMessageText(d.messageText, ' ')}`);

  // Imports become ids here, so one that leads nowhere stops the build and not a page.
  const code = outputText.replace(/\brequire\("([^"]+)"\)/g, (whole, spec) => {
    if (spec === 'react') return whole;
    const target = posix.join(posix.dirname(id), spec);
    if (!spec.startsWith('.') || !ids.includes(target)) problems.push(`${id}.tsx: cannot bundle the import "${spec}"`);
    return `require(${JSON.stringify(target)})`;
  });
  return `${JSON.stringify(id)}: function (exports, require) {\n${code.trim()}\n},`;
});

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}

writeFileSync(join(root, '_ds_bundle.js'), `// Generated from components/ by scripts/bundle.mjs. Do not edit: run \`npm run bundle\`.
(() => {
const modules = {
${modules.join('\n\n')}
};

const loaded = { react: window.React };
const require = (id) => {
  if (!loaded[id]) modules[id]((loaded[id] = {}), require);
  return loaded[id];
};

const ns = (window.${NAMESPACE} = window.${NAMESPACE} || {});
for (const id of Object.keys(modules)) Object.assign(ns, require(id));
})();
`);
console.log(`_ds_bundle.js: ${ids.length} components`);
