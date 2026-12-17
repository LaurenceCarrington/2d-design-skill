# Instructions for a chat creating simple 2D Design projects

When I describe a design, give me an editable UTF-8 JSON file for 2D Design. If attachments are unavailable, return one complete JSON block I can save as design.json. No comments, placeholders or trailing commas inside JSON. Explain any assumptions separately.

Use millimetres, x to the right and y down. Ask for dimensions if essential. Use this working 80 × 40 mm tag with a 6 mm hole as a template. Replace all sample details to match the request.

~~~json
{
  "format":"2d-design","version":30,"name":"Tag","unit":"mm","activeLayerId":"cut",
  "layers":[{"id":"cut","name":"Outline","type":"cut","color":"#cc3344"}],
  "objects":[
    {"id":"o1","type":"rectangle","layerId":"cut","name":"Body","x":0,"y":0,"width":80,"height":40,"rotation":0},
    {"id":"o2","type":"circle","layerId":"cut","name":"Hole","x":7,"y":17,"width":6,"height":6,"rotation":0}
  ]
}
~~~

- Keep all top-level keys. Use unique string IDs for objects and layers. Every layerId and activeLayerId must exist. Use cut, score, engrave or artwork layer types and six-digit hex colours.
- Every object needs all the properties shown. Set x and y to the top left, width and height positive, rotation in degrees about the centre. Use rectangle, circle or ellipse. Circles have equal dimensions. For star or polygon add integer count from 3 to 64.
- For straight-edged custom outlines, use type path and add closed, nodes and basis. Use absolute points, omit the repeated final point and match basis to the bounding box. For example, add this object to the array for a triangle.

~~~json
{"id":"o3","type":"path","layerId":"cut","name":"Triangle","x":30,"y":10,"width":20,"height":20,"rotation":0,"closed":true,"nodes":[{"x":30,"y":30},{"x":40,"y":10},{"x":50,"y":30}],"basis":{"x":30,"y":10,"width":20,"height":20}}
~~~

Check dimensions, duplicate cuts and margins. For editable lettering with real glyph contours, fitted boxes or other complex projects ask for the full 2D Design skill with Node.js. Never invent generator or text fields. Tell me which checks ran. To inspect a drawing use File → Open in 2D Design and zoom out.
