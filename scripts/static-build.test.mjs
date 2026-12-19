import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';

test('static entrypoint loads the browser runtime and Sebian source', async () => {
  const html = await readFile('index.html', 'utf8');
  const source = await readFile('index.seb', 'utf8');
  const runtime = await readFile('public/sebian-runtime.js', 'utf8');

  assert.match(html, /id="sebian-root"/);
  assert.match(html, /src="\.\/sebian-runtime\.js"/);
  assert.match(html, /fetch\('\.\/index\.seb'\)/);
  assert.match(source, /Sebian Studio 2\.0/);
  assert.match(runtime, /var SebianRuntime=/);
});

test('static build emits the required runtime assets', async () => {
  await stat('public/sebian-runtime.js');
  await stat('index.html');
  await stat('index.seb');
  await stat('ide/editor.seb');
  await stat('ide/preview.seb');
  await stat('ide/terminal.seb');
  await stat('ide/docs.seb');
  await stat('ide/runtime.seb');
});
