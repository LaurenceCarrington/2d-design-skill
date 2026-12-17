# Layers and styling

Give layers unique string IDs, descriptive names, a type and a six-digit hex color such as #b32b21. Use the ID in each recipe item's layer field. Start with visible, unlocked layers. Choose an active layer that exists.

|Type|Use|
|---|---|
|cut|Through cuts, outer profiles and holes|
|score|Intentional surface lines, ticks and frames|
|engrave|Lettering, motifs and filled QR modules|
|artwork|Illustration or reference artwork|

Colour alone does not select an operation. Verify the exported job in the destination software.

For a closed decorative shape use "fill":{"color":"#944122","opacity":1}. For a gradient add "gradient":{"kind":"linear","endColor":"#ffcc66","angle":45} inside fill. Use linear or radial, opacity from 0 to 1 and an angle from 0 up to but excluding 360 degrees. The editor can separate a fill into an editable region on opening. For a decorative outline try "stroke":{"width":0.3,"pattern":"solid"} on a rectangle. Keep fabrication contours unfilled and avoid duplicate outlines.
