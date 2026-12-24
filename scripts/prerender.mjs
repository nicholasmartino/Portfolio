// Injects server-rendered HTML into the built index.html / resume.html so
// crawlers get full page content without executing JavaScript.
import { readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(root, 'dist');

const { renderApp, renderResume } = await import(
	pathToFileURL(resolve(root, 'dist-ssr/entry-server.js')).href
);

const targets = [
	{ file: 'index.html', render: renderApp },
	{ file: 'resume.html', render: renderResume },
];

for (const { file, render } of targets) {
	const path = resolve(dist, file);
	const template = await readFile(path, 'utf8');
	const html = render();
	const rootRe = /<div id="root"([^>]*)><\/div>/;
	if (!rootRe.test(template)) {
		throw new Error(`Could not find root container in ${file}`);
	}
	const out = template.replace(rootRe, (_m, attrs) => `<div id="root"${attrs}>${html}</div>`);
	await writeFile(path, out);
	console.log(`prerendered ${file} (${html.length} chars)`);
}
