// Compile docs/components/<Comp>/examples.jsx into runnable examples for the docs site.
// Prints JSON: { "<Comp>": [{ id, title, desc, code, js, height, align }] }.
//
// examples.jsx format, one block per example:
//   // @example Title | align=stretch | height=360
//   // One or more description lines.
//   <Button variant="primary">Create case</Button>      (a JSX expression)
// or a component:  function Example() { ... return <...>; }
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { transformSync } from 'esbuild';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'docs', 'components');
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const out = {};

for (const comp of readdirSync(root)) {
  const file = join(root, comp, 'examples.jsx');
  if (!existsSync(file)) continue;
  const src = readFileSync(file, 'utf8');
  const blocks = src.split(/^\/\/ @example /m).slice(1);
  out[comp] = blocks.map((b) => {
    const lines = b.replace(/\s+$/, '').split('\n');
    const [title, ...opts] = lines[0].split('|').map((s) => s.trim());
    const meta = Object.fromEntries(opts.map((o) => o.split('=').map((s) => s.trim())));
    let i = 1; const desc = [];
    while (i < lines.length && lines[i].startsWith('//')) desc.push(lines[i++].replace(/^\/\/\s?/, ''));
    const code = lines.slice(i).join('\n').trim();
    const isFn = /^function\s+([A-Za-z0-9_]+)/.exec(code);
    const wrapped = isFn ? `${code}\nvar __Example = ${isFn[1]};` : `var __Example = function () { return (${code}); };`;
    let js;
    try {
      js = transformSync(wrapped, { loader: 'jsx', jsxFactory: 'React.createElement', jsxFragment: 'React.Fragment', target: 'es2018' }).code;
    } catch (e) {
      throw new Error(`${comp} / ${title}: ${e.message}`);
    }
    return { id: slug(title), title, desc: desc.join(' '), code, js, height: meta.height ? Number(meta.height) : null, width: meta.width ? Number(meta.width) : null, align: meta.align || 'center' };
  });
}
process.stdout.write(JSON.stringify(out));
