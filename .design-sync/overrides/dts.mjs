// forked from design-sync lib/dts.mjs - the prop types sit beside the components, not in types/
// A wrapper and not a copy: everything but the folder the .d.ts files are read from is upstream's.
import { join } from 'node:path';
import * as upstream from '../../.ds-sync/lib/dts.mjs';

export * from '../../.ds-sync/lib/dts.mjs';

export const findTypesRoot = (pkgDir) => join(pkgDir, 'components');

// Upstream parses a package once and keeps the result. Parsing components/ here, before it
// looks for a folder itself, is what makes every later lookup read these files.
export function exportedNames(pkgDir, pkgJson) {
  upstream.loadDts(findTypesRoot(pkgDir));
  return upstream.exportedNames(pkgDir, pkgJson);
}

// Upstream writes a component's props alone. Types declared beside them (SelectOption,
// BottomNavItem) are written out in place, so a contract never names one it does not define,
// and a type upstream loses is put back as declared: one too long for it, which it leaves as
// unknown, and a null, which it drops because it does not parse in strict mode.
export function propsBodyFor(name, ctx) {
  const props = upstream.propsBodyFor(name, ctx);
  const file = ctx.project.getSourceFiles().find((f) => f.getInterface(`${name}Props`));
  if (!props || !file) return props;
  const own = file.getInterface(`${name}Props`);
  const oneLine = (text) => text.replace(/\s+/g, ' ').trim();
  const types = new Map([
    ...file.getImportDeclarations().filter((d) => d.getModuleSpecifierValue() === 'react')
      .flatMap((d) => d.getNamedImports()).map((i) => [i.getName(), `React.${i.getName()}`]),
    ...file.getTypeAliases().map((t) => [t.getName(), `(${oneLine(t.getTypeNodeOrThrow().getText())})`]),
    ...file.getInterfaces().filter((i) => i !== own)
      .map((i) => [i.getName(), `{ ${i.getMembers().map((m) => oneLine(m.getText(true))).join(' ')} }`]),
  ]);
  const body = props.body.split('\n').map((line) => (/^\s*\/\*\*/.test(line) ? line : line
    .replace(/^(\s*(\w+)\??: )(.+);$/, (whole, head, prop, type) => {
      const declared = own.getProperty(prop)?.getTypeNode()?.getText();
      const lost = type === 'unknown' || (/\bnull\b/.test(declared) && !/\bnull\b/.test(type));
      return declared && lost ? `${head}${oneLine(declared)};` : whole;
    })
    .replace(/(?<![.\w"])[A-Z]\w*\b(?!")/g, (word) => types.get(word) ?? word))).join('\n');
  return { ...props, body };
}
