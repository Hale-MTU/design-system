// forked from design-sync lib/docs.mjs - usage notes are <Name>.prompt.md, which upstream does not look for
// A wrapper and not a copy: it only fills in docsMap, so a new component needs no config.
import { existsSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import * as upstream from '../../.ds-sync/lib/docs.mjs';

export * from '../../.ds-sync/lib/docs.mjs';

export function discoverDocs({ components, PKG_DIR, cfg, cfgPath }) {
  const docsMap = {};
  for (const c of components) {
    if (!c.srcPath) continue;
    const notes = join(dirname(c.srcPath), `${c.name}.prompt.md`);
    if (existsSync(notes)) docsMap[c.name] = relative(PKG_DIR, notes);
  }
  return upstream.discoverDocs({ components, PKG_DIR, cfg: { ...cfg, docsMap: { ...docsMap, ...cfg.docsMap } }, cfgPath });
}
