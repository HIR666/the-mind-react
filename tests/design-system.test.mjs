import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import ts from 'typescript';

async function loadTs(path) {
  const source = await readFile(new URL(path, import.meta.url), 'utf8');
  const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext } });
  return import(`data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`);
}
const { buildMenuGroups, groupCategories, selectedGroupCategory } = await loadTs('../src/content/menuGroups.ts');
const { moodTokens } = await loadTs('../src/theme/moods.ts');
test('API groups use managed IDs and preserve group and category order', () => {
  const categories = [{ id: 81, group_id: 37 }, { id: 29, group_id: 37 }, { id: 12, group_id: 99 }];
  const body = { data: categories, groups: [
    { id: 99, slug: 'new-coffee', name: 'قهوة', name_en: 'COFFEE', icon: 'coffee', is_active: true },
    { id: 37, slug: 'new-food', name: 'أكل', name_en: 'FOOD', icon: 'food', is_active: true },
  ] };
  const groups = buildMenuGroups(body);
  assert.deepEqual(groups.map(group => group.id), ['new-coffee', 'new-food']);
  assert.deepEqual(groupCategories(categories, 'new-food', groups).map(category => category.id), [81, 29]);
  assert.equal(selectedGroupCategory(categories, 'new-food', 29, groups).id, 29);
  assert.equal(selectedGroupCategory(categories, 'new-food', 999, groups).id, 81);
  assert.deepEqual(buildMenuGroups(null), []);
});
test('ungrouped categories stay reachable during a rolling deployment', () => {
  assert.deepEqual(buildMenuGroups({ data: [{ id: 482 }], groups: [] })[0].categoryIds, [482]);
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
