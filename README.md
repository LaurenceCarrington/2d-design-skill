# 2D Design skill

Turn a brief into a layered, editable [2D Design](https://laurencecarrington.github.io/2d-design/) project. The included tools run offline with Node.js 22 or later. They use the editor’s project reader, geometry generators, text outlines and SVG exporter. No npm install or API key is needed. Your chosen AI service may receive the brief and any files you share with it.

## Try a finished design

Download a project from the table using GitHub’s **Download raw file** button. In 2D Design choose **File → Open** and zoom out to see the layout. Change the part sizes or lettering and use **File → Save As** to keep an editable copy.

|Project|What to explore|Source|Preview|
|---|---|---|---|
|[Jewellery box](examples/jewellery-box.json)|Sliding lid, floral Bézier engraving and removable dividers|[Recipe](recipes/jewellery-box.json)|[SVG](previews/jewellery-box.svg)|
|[Desk organiser](examples/desk-organiser.json)|Six compartments and a framed label|[Recipe](recipes/desk-organiser.json)|[SVG](previews/desk-organiser.svg)|
|[Decorative panel](examples/decorative-panel.json)|Seeded Voronoi cells, mounting holes and scored border|[Recipe](recipes/decorative-panel.json)|[SVG](previews/decorative-panel.svg)|
|[Mechanical clock face](examples/mechanical-clock.json)|Dial, ticks and separate decorative gears. Supply your own movement.|[Recipe](recipes/mechanical-clock.json)|[SVG](previews/mechanical-clock.svg)|

## Use with an AI agent

1. Choose **Code → Download ZIP** and extract it. Rename the directory containing SKILL.md to **2d-design-skill**.
2. In an agent that supports local skills, add that whole directory to its skills folder. For Codex, place it at ~/.codex/skills/2d-design-skill/ and start a new session. Make sure the agent can run node --version and see the scripts folder.
3. Try a prompt and ask for the project JSON and a preview. Download the project and open it in the editor.

> Use $2d-design-skill to design a 200 × 150 × 80 mm sliding jewellery box in measured 3 mm stock. Add six compartments, floral engraving on the lid and the word LILY on the front. Return native JSON and an SVG preview.

> Make a 260 × 150 mm cellular screen with 36 cells, a 15 mm border, four 4 mm mounting holes and a separate scored frame. Check the cut layer and tell me the final bounds.

For a chat without local tools, attach [CHAT.md](CHAT.md) and describe a simple drawing. Complex layouts need the generator. Chat support for files and code execution varies.

## Run it yourself

From this folder, choose fresh output names. Existing files are protected.

~~~sh
node scripts/run.mjs generate recipes/desk-organiser.json studio.json
node scripts/run.mjs validate studio.json
node scripts/run.mjs preview studio.json studio.svg
node scripts/run.mjs catalog
node --test tests/project.test.mjs
~~~

Python launchers scripts/generate.py and scripts/validate.py accept the same positional filenames and still require Node.js. See the [recipe guide](references/file-format.md), [generator catalogue](references/generators.md) and [design checks](references/design-guidelines.md).

Validation checks the project format. Confirm stock size, overlaps, kerf, fit and operation assignments in your own workflow. Test mating pieces before cutting a complete layout. These examples have no physical cut certification.

## Maintaining the editor snapshot

The bundled engine comes from [2D Design f03bd79](https://github.com/LaurenceCarrington/2d-design/tree/f03bd7981dbff8a40860711aba3c9d2543707489). To rebuild, run npm ci in a trusted editor checkout and run node /path/to/2d-design-skill/scripts/build-engine.mjs there with Node 24. Review catalogue and format changes, run the tests above, then reopen the four examples in the editor. Third-party notices are in licenses/.
