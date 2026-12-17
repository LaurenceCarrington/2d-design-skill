// Compile declarative design recipes to native 2D Design projects. No network or code evaluation.
import { readFileSync, writeFileSync } from 'node:fs';
import {
  CATALOG,
  defaults,
  generate,
  generatedPath,
  prepareGeneratedArtwork,
  outlineText,
  parseProject,
  serializeProject,
  snapshotForExport,
  exportSvg,
  shapeBounds,
} from './engine.mjs';

/** Fail before writing a partial or misleading project. */
function check(condition, message) {
  if (!condition) throw Error(message);
}
/** Reject mistyped fields instead of silently using a different physical measurement. */
function fields(obj, allowed) {
  check(
    obj && typeof obj === 'object' && !Array.isArray(obj),
    'Expected an object',
  );
  for (const k of Object.keys(obj))
    check(allowed.includes(k), 'Unexpected field ' + k);
}
/** Load the app’s Montserrat glyphs as needed, in original font units. */
function loadFont() {
  const { glyphs, units, ascender, kern } = JSON.parse(
    readFileSync(new URL('./glyphs.json', import.meta.url)),
  );
  return {
    unitsPerEm: units,
    ascender,
    hasChar: (c) => Object.hasOwn(glyphs, c),
    getKerningValue: (a, b) => kern[a.char + b.char] ?? 0,
    charToGlyph(char) {
      const [advanceWidth, commands] = glyphs[char];
      return {
        char,
        advanceWidth,
        getPath(x, y, size) {
          return {
            commands: commands.map((c) =>
              Object.fromEntries(
                Object.entries(c).map(([key, value]) => [
                  key,
                  key === 'type'
                    ? value
                    : (key.startsWith('x') ? x : y) + (value * size) / units,
                ]),
              ),
            ),
          };
        },
      };
    },
  };
}
let font;
/** Construct an editable text object with actual glyph contours and preserved spelling. */
function lettering(item) {
  const { text, size, x, y } = item;
  check(
    typeof text === 'string' &&
      text.trim() &&
      Number.isFinite(size) &&
      size > 0,
    'Text needs a string and a positive size',
  );
  const { bounds, contours } = outlineText(
    (font ??= loadFont()),
    text,
    0,
    0,
    size,
  );
  const { width, height } = bounds;
  return {
    type: 'text',
    text,
    fontSize: size,
    fontId: 'montserrat',
    x,
    y,
    width,
    height,
    basis: { x: bounds.x, y: bounds.y, width, height },
    contours,
  };
}
/** Use the real workbench, preserving the generated panel offsets and handles. */
function buildParts(item) {
  const {
    generator,
    profile,
    params = {},
    x,
    y,
    layer,
    name,
    parts,
    marks,
  } = item;
  fields(item, [
    'generator',
    'profile',
    'params',
    'x',
    'y',
    'layer',
    'name',
    'parts',
    'marks',
    'repeat',
  ]);
  check(Object.hasOwn(CATALOG, generator), 'Unknown generator ' + generator);
  const list = CATALOG[generator].profiles;
  const p =
    profile === undefined ? list[0] : list.find((p) => p.id === profile);
  check(p, 'Unknown profile ' + profile);
  fields(params, Object.keys(defaults(p)));
  if (p.text)
    check(
      typeof params[p.text.key] === 'string' && params[p.text.key].trim(),
      'Provide ' + p.text.key,
    );
  for (const f of p.fields)
    if (Object.hasOwn(params, f.key))
      check(
        Number.isFinite(params[f.key]) &&
          params[f.key] >= f.min &&
          params[f.key] <= f.max,
        'Invalid ' + f.key,
      );
  const result = generate(generator, p.id, { ...defaults(p), ...params });
  if (parts)
    check(
      Array.isArray(parts) &&
        parts.length &&
        parts.every((n) => result.parts.some((p) => p.name === n)),
      'Unknown part. Available parts: ' +
        result.parts.map((p) => p.name).join(', '),
    );
  if (marks) check(generator === 'clock', 'marks applies to clock only');
  const { width, height } = result.bounds;
  const selected = parts
    ? result.parts.filter((p) => parts.includes(p.name))
    : result.parts;
  const { objects } = prepareGeneratedArtwork(
    { activeLayerId: layer, canEditLayer: () => true },
    { ...result, parts: selected },
    { x: x + width / 2, y: y + height / 2 },
  );
  for (const o of objects) {
    if (marks && o.type === 'path') o.layerId = marks;
    if (name) o.name = name + ' · ' + o.name;
  }
  return objects;
}
/** Expand one primitive or generator at its absolute position, measured in mm. */
function buildItem(item) {
  const { layer, name, type, x = 0, y = 0, rotation = 0, fill, stroke } = item;
  check(Number.isFinite(x) && Number.isFinite(y), 'Invalid position');
  if (item.generator) return buildParts({ ...item, x, y });
  const common = [
    'layer',
    'name',
    'type',
    'rotation',
    'fill',
    'stroke',
    'repeat',
    'x',
    'y',
  ];
  let geometry;
  if (type === 'text') {
    fields(item, [...common, 'text', 'size']);
    geometry = lettering({ ...item, x, y });
  } else if (type === 'path') {
    fields(item, [...common, 'nodes', 'closed']);
    /** Translate an anchor or absolute control handle by the local frame origin. */
    const move = (p) => {
      check(
        Array.isArray(p) && p.length === 2 && p.every(Number.isFinite),
        'Expected [x,y] point',
      );
      return { x: x + p[0], y: y + p[1] };
    };
    const nodes = item.nodes.map((n) => {
      if (Array.isArray(n)) return move(n);
      fields(n, ['at', 'in', 'out']);
      return {
        ...move(n.at),
        ...(n.in ? { in: move(n.in) } : {}),
        ...(n.out ? { out: move(n.out) } : {}),
      };
    });
    check(nodes.length >= 2, 'A path needs at least two anchors');
    geometry = generatedPath(name, layer, nodes, item.closed ?? false);
  } else {
    const {
      width,
      height = type === 'circle' ? width : undefined,
      count,
      arcStart,
      arcSweep,
      closed,
    } = item;
    fields(item, [
      ...common,
      'width',
      'height',
      'count',
      'arcStart',
      'arcSweep',
      'closed',
    ]);
    check(
      [
        'rectangle',
        'circle',
        'ellipse',
        'arc',
        'heart',
        'star',
        'polygon',
      ].includes(type),
      'Unknown primitive ' + type,
    );
    check(
      type !== 'circle' || width === height,
      'Circle dimensions must match',
    );
    geometry = { type, x, y, width, height, count, arcStart, arcSweep, closed };
  }
  return [{ ...geometry, name, layerId: layer, rotation, fill, stroke }];
}
/** Validate named layers and duplicate simple items at fixed offsets. */
export function compile(recipe) {
  fields(recipe, ['name', 'layers', 'activeLayerId', 'items']);
  const { name, layers, items } = recipe;
  check(typeof name === 'string' && name.trim(), 'Name the project');
  check(Array.isArray(layers) && layers.length, 'Provide a layer');
  const objects = [];
  check(Array.isArray(items) && items.length, 'Provide at least one item');
  for (const [index, item] of items.entries()) {
    try {
      check(
        layers.some((l) => l.id === item.layer),
        'Unknown layer',
      );
      if (!item.generator || item.name !== undefined)
        check(
          typeof item.name === 'string' && item.name.trim(),
          'Name the item',
        );
      const { count = 1, dx = 0, dy = 0 } = item.repeat ?? {};
      if (item.repeat) fields(item.repeat, ['count', 'dx', 'dy']);
      check(
        Number.isInteger(count) &&
          count >= 1 &&
          count <= 1000 &&
          Number.isFinite(dx) &&
          Number.isFinite(dy) &&
          (count === 1 || dx || dy),
        'Invalid repeat or coincident copies',
      );
      for (let i = 0; i < count; i++) {
        const result = buildItem({
          ...item,
          x: (item.x ?? 0) + dx * i,
          y: (item.y ?? 0) + dy * i,
        });
        for (const o of result) {
          o.id = 'o' + (objects.length + 1);
          if (count > 1) o.name += ' ' + (i + 1);
          objects.push(o);
        }
      }
    } catch (error) {
      throw Error(
        'Item ' +
          (index + 1) +
          ' (' +
          (item?.name ?? item?.generator) +
          '): ' +
          error.message,
      );
    }
  }
  const raw = {
    format: '2d-design',
    version: 30,
    unit: 'mm',
    name,
    layers,
    activeLayerId: recipe.activeLayerId ?? layers[0].id,
    objects,
  };
  const project = parseProject(JSON.stringify(raw));
  return parseProject(serializeProject(project, name));
}
/** Report actual bounds rather than assuming the requested dimensions fit a sheet. */
export function report(project) {
  const bounds = project.objects.map(shapeBounds);
  check(
    bounds.every((b) => [b.x, b.y, b.width, b.height].every(Number.isFinite)),
    'Nonfinite geometry',
  );
  const extent = bounds.reduce(
    (a, b) => [
      Math.min(a[0], b.x),
      Math.min(a[1], b.y),
      Math.max(a[2], b.x + b.width),
      Math.max(a[3], b.y + b.height),
    ],
    [Infinity, Infinity, -Infinity, -Infinity],
  );
  return {
    name: project.name,
    version: project.version,
    objects: bounds.length,
    extentMM: extent,
    layers: project.layers.map((l) => [
      l.name,
      l.type,
      project.objects.filter((o) => o.layerId === l.id).length,
    ]),
  };
}
/** Export a companion preview without changing the native project. */
export function preview(project) {
  return exportSvg(
    snapshotForExport({
      ...project,
      isLayerVisible: (id) =>
        project.layers.some((l) => l.id === id && l.visible !== false),
    }),
  );
}
/** The output path must be new so a user's original project is preserved. */
export function cli([command, input, output]) {
  if (command === 'catalog') {
    console.log(JSON.stringify(CATALOG, null, 2));
    return;
  }
  check(
    ['generate', 'validate', 'preview'].includes(command) && input,
    'Use generate recipe.json project.json, validate project.json, preview project.json preview.svg, or catalog',
  );
  const data = readFileSync(input, 'utf8');
  const project =
    command === 'generate' ? compile(JSON.parse(data)) : parseProject(data);
  const summary = report(project);
  if (command !== 'validate') {
    check(output, 'Supply a new output filename');
    writeFileSync(
      output,
      command === 'generate' ? JSON.stringify(project) : preview(project),
      { flag: 'wx' },
    );
  }
  console.log(JSON.stringify(summary));
}
