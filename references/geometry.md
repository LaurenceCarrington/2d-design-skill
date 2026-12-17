# Geometry

- Position primitives by the top left of their unrotated bounding box. Positive x runs right and positive y runs down. Rotation is in degrees about the centre. Use numeric millimetres throughout.
- Set width and height for rectangle, ellipse, heart, star and polygon. Supply count from 3 to 64 for a star or polygon. Circle width is the diameter. For centre (cx, cy) subtract half the diameter from each coordinate.
- For arc give width, height, arcStart and signed arcSweep in degrees, with magnitude strictly between 0 and 360. Use a circle or ellipse for a full turn.
- For text provide text and positive size in mm. Use single lines and the bundled Montserrat Latin-1 subset. The visible glyph height can differ from size. Inspect the generated bounds and reposition. Preserve spelling and do not silently substitute unsupported characters.
- For path give at least two nodes, with closed true for a loop. Use [x,y] for a corner or {"at":[10,0],"in":[5,0],"out":[15,0]} for a smooth node. Handle coordinates are points in the same frame as anchors. Item x and y translate the whole path. Do not duplicate the initial node to close a loop.
- Use repeat with integer count including the original (1 to 1000), dx and dy as step distances. For polar repeats calculate each centre from angle and radius. Preserve true circles and Bézier controls.

A mountain line on an 80 × 40 mm tag can use {"type":"path","name":"Peaks","layer":"engrave","nodes":[[25,28],[39,12],[48,22],[55,15],[68,28]]}.
