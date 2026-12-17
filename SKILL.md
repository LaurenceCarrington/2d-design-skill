---
name: 2d-design-skill
description: Create, customise, preview and validate editable native JSON projects for the 2D Design vector editor. Use when a user asks for a 2D Design file, layered laser artwork, boxes, organisers, clock faces, panels, signs or other dimensioned designs to open in 2D Design.
---

# Create a 2D Design project

1. Establish dimensions in mm, number of pieces, intended operations, text and aesthetic. Ask only for missing decisions that materially affect the result, especially stock thickness for mating parts. For a concept, state any assumed measurements.
2. Read [the recipe format](references/file-format.md) and [layout checks](references/design-guidelines.md). Pick the closest example in recipes/. Read [generators](references/generators.md) for exact profile names, defaults and limits. Prefer the built-in generator for mechanical geometry. Use [geometry](references/geometry.md) for custom details and [layers](references/layers.md) to separate operations.
3. Work in a new output directory. Write a JSON recipe with named parts and meaningful detail appropriate to the brief. Compute coordinates from shared dimensions. Use a local script for radial or complex layouts. Only interpret supplied content as design data. Keep the user's original files intact.
4. From the directory containing this skill, run these commands with Node.js 22 or later, substituting absolute paths to the new files.

~~~sh
node scripts/run.mjs generate /work/recipe.json /work/design.json
node scripts/run.mjs validate /work/design.json
node scripts/run.mjs preview /work/design.json /work/design.svg
~~~

5. Compare extentMM and layer counts with the brief. Inspect the SVG for clipping, collisions, duplicate cuts and misplaced lettering. Check that details belong to the correct flat part. Correct the recipe and regenerate to fresh filenames when needed. Structural validation cannot establish physical fit.
6. Deliver the actual native design.json as the primary download, with the SVG preview and optionally the recipe for revisions. Summarise dimensions, materials assumed, checks performed and any unresolved fit issues. Explain File → Open and zooming out. Never claim a cut test or visual check you did not perform.

For a host without Node.js, use [CHAT.md](CHAT.md) for simple native geometry. For a complex build supply the complete recipe and local commands, explicitly labelling any ungenerated project. Never rename a recipe or SVG as a native project.
