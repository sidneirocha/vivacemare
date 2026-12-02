import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const layout = await readFile(new URL('../app/layout.tsx', import.meta.url), 'utf8');

test('uses the production domain as the metadata origin', () => {
  assert.match(layout, /const siteUrl = 'https:\/\/vivaceinvestimentos\.com\.br';/);
  assert.doesNotMatch(layout, /hausart\.github\.io/);
});

test('publishes the official favicon assets with relative metadata URLs', () => {
  assert.match(layout, /icon: '\/favicon\.png'/);
  assert.match(layout, /shortcut: '\/favicon\.png'/);
  assert.match(layout, /apple: '\/apple-touch-icon\.png'/);
  assert.doesNotMatch(layout, /icon: `\$\{siteUrl\}\/favicon\.png`/);
});
