// Check deterministic designs and the editor’s native reader and SVG writer.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { compile, report, preview } from '../scripts/project.mjs';
import { CATALOG, parseProject } from '../scripts/engine.mjs';
/** Read a fixture relative to the skill, independent of the working directory. */
function fixture(path) {
  return readFileSync(new URL('../' + path, import.meta.url), 'utf8');
}
/** Wrap a single test item in a millimetre drawing. */
function drawing(item) {
  return {
    name: 'Sample',
    layers: [{ id: 'a', name: 'Outline', type: 'cut', color: '#cc4422' }],
    items: [{ layer: 'a', ...item }],
  };
}
for (const file of readdirSync(new URL('../recipes/', import.meta.url)).filter(
  (f) => f.endsWith('.json'),
)) {
  test('Regenerate ' + file, () => {
    const project = compile(JSON.parse(fixture('recipes/' + file)));
    assert.deepEqual(project, parseProject(fixture('examples/' + file)));
    assert.equal(
      preview(project),
      fixture('previews/' + file.replace('.json', '.svg')),
    );
    assert.ok(report(project).objects > 10);
  });
}
for (const [generator, g] of Object.entries(CATALOG))
  for (const p of g.profiles) {
    test('Generate ' + p.id, () => {
      const project = compile(
        drawing({
          generator,
          profile: p.id,
          params: p.text ? { content: 'Test' } : {},
        }),
      );
      assert.ok(report(project).objects > 0);
      assert.doesNotMatch(preview(project), /NaN|Infinity/);
    });
  }
const hole = { type: 'circle', width: 4, name: 'Hole' };
test('Place three holes by diameter', () => {
  assert.deepEqual(
    report(compile(drawing({ ...hole, repeat: { count: 3, dx: 12 } })))
      .extentMM,
    [0, 0, 28, 4],
  );
});
for (const item of [
  { ...hole, name: '' },
  { ...hole, layer: 'missing' },
  { ...hole, x: Infinity },
  { ...hole, height: 5 },
  { ...hole, repeat: { count: 2 } },
  { generator: 'qr' },
  { generator: 'gear', params: { teath: 20 } },
  { type: 'path', name: 'Line', nodes: [[0, 0]] },
  { generator: 'box', params: { width: -1 } },
]) {
  test('Reject ' + JSON.stringify(item), () =>
    assert.throws(() => compile(drawing(item))),
  );
}
test('Reject inches in a native project', () =>
  assert.throws(() =>
    parseProject(JSON.stringify({ ...compile(drawing(hole)), unit: 'in' })),
  ));
/** Extract the verbatim JSON examples that readers will paste into a chat. */
function samples(file) {
  return [...fixture(file).matchAll(/~~~json\s+([\s\S]+?)~~~/g)].map((m) =>
    JSON.parse(m[1]),
  );
}
test('Read the complete chat example with the optional triangle', () => {
  const [tag, triangle] = samples('CHAT.md');
  assert.equal(parseProject(JSON.stringify(tag)).objects.length, 2);
  tag.objects.push(triangle);
  assert.equal(parseProject(JSON.stringify(tag)).objects.length, 3);
});
test('Apply the documented gradient and preserve repeated fixings', () => {
  const [recipe] = samples('references/file-format.md');
  assert.equal(compile(recipe).objects.length, 4);
  recipe.items[0].fill = {
    color: '#944122',
    opacity: 1,
    gradient: { kind: 'linear', endColor: '#ffcc66', angle: 45 },
  };
  assert.match(preview(compile(recipe)), /linearGradient/);
});
