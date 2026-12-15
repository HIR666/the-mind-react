import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import ts from 'typescript';

async function loadTs(path) {
  const source = await readFile(new URL(path, import.meta.url), 'utf8');
  const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext } });
  return import(`data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`);
}
const { boardGames, filterGames, gameCategories } = await loadTs('../src/content/boardgames.ts');
const { moodTokens } = await loadTs('../src/theme/moods.ts');
test('catalogue search handles case, whitespace, Arabic aliases and combined filters', () => {
  assert.equal(filterGames('  uNo  ', 'all')[0].id, 'uno');
  assert.equal(filterGames('شطرنج', 'classic')[0].id, 'chess');
  assert.equal(filterGames('uno', 'strategy').length, 0);
  assert.equal(filterGames('no-such-game', 'all').length, 0);
  assert.equal(filterGames('', 'all').length, 12);
  for (const category of Object.keys(gameCategories).filter(key => key !== 'all')) {
    assert.ok(filterGames('', category).length > 0);
    assert.ok(filterGames('', category).every(game => game.category === category));
  }
});
test('demonstration data is explicit, complete and has no operational inventory fields', () => {
  assert.equal(new Set(boardGames.map(game => game.id)).size, boardGames.length);
  for (const game of boardGames) {
    assert.equal(game.demonstration, true);
    for (const key of ['name', 'category', 'players', 'minutes', 'difficulty', 'description', 'art']) assert.ok(game[key]);
    for (const key of ['price', 'availability', 'stock', 'bookingStatus']) assert.equal(key in game, false);
  }
});
function luminance(hex) {
  const rgb = hex.slice(1).match(/../g).map(value => parseInt(value, 16) / 255).map(value => value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4);
  return rgb[0] * .2126 + rgb[1] * .7152 + rgb[2] * .0722;
}
function contrast(a, b) { const values = [luminance(a), luminance(b)].sort((x, y) => y - x); return (values[0] + .05) / (values[1] + .05); }
test('all moods meet AA for text, accents and primary controls, with visible input outlines', () => {
  for (const [name, mood] of Object.entries(moodTokens)) {
    for (const surface of ['canvas', 'surface', 'elevated']) {
      for (const ink of ['ink', 'muted', 'accent', 'secondary']) assert.ok(contrast(mood[ink], mood[surface]) >= 4.5, `${name}: ${ink}/${surface}`);
      assert.ok(contrast(mood.borderStrong, mood[surface]) >= 3, `${name}: control outline/${surface}`);
    }
    assert.ok(contrast(mood.onAccent, mood.accent) >= 4.5, name);
    assert.ok(contrast(mood.onAccent, mood.secondary) >= 4.5, name);
    assert.deepEqual(Object.keys(mood), Object.keys(moodTokens.cafe));
  }
});
