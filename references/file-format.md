# Recipe to project

A recipe describes the design. Run generate to produce the native project. The following complete recipe uses a repeated hole and editable lettering.

~~~json
{
  "name": "Workshop plaque",
  "layers": [
    {"id":"mark","name":"Label","type":"engrave","color":"#774422"},
    {"id":"cut","name":"Outline","type":"cut","color":"#b22222"}
  ],
  "activeLayerId":"cut",
  "items":[
    {"name":"Plate","layer":"cut","type":"rectangle","width":120,"height":40},
    {"name":"Fixing","layer":"cut","type":"circle","width":5,"x":7.5,"y":17.5,"repeat":{"count":2,"dx":100}},
    {"name":"Caption","layer":"mark","type":"text","text":"STUDIO","size":10,"x":40,"y":16}
  ]
}
~~~

Give every item a layer ID. Name each primitive. Generated pieces receive automatic names. Position defaults to (0,0). Optional activeLayerId defaults to the first layer. The editor uses physical mm and a downwards y axis.

A generator item replaces type with generator. For example, use {"layer":"cut","generator":"box","profile":"open-box","params":{"width":120,"depth":80,"height":60,"thickness":3}}. Use catalog for parameter metadata. Optional parts selects exact part names while keeping the full layout origin. For clocks set marks to a score layer ID to separate ticks from circles. Supply QR content explicitly and use an engraving layer.

The native file holds format "2d-design", unit "mm", version, name, activeLayerId, layers and objects. IDs are unique within each collection. The writer chooses a compatible format version based on the features used. Never force an older version. See [the structural schema](../schemas/project.schema.json) for the common output fields. Run validate for the complete version-specific checks, geometry rules and cross-references.

Validation prints extentMM in the order left, top, right, bottom. Subtract left from right and top from bottom to obtain the entire layout size, including separate parts. The SVG preview omits hidden layers.
