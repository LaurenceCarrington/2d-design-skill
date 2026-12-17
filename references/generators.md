# Generator catalogue

Use the family as generator and the ID as profile. The first profile is the default. Supply overrides in params. The engine also checks relationships between fields.

## hinge / staggered

Staggered slots

A flexible panel with alternating cuts. Higher flexibility reduces row spacing. Bend across the rows and test your material first.

|Key|Meaning|Default|Range|
|---|---|---|---|
|width|Width (mm)|120|10 to 2000|
|height|Height (mm)|60|10 to 2000|
|thickness|Sheet thickness (mm)|3|0.5 to 30|
|length|Cut length (mm)|22|2 to 500|
|spacing|Row spacing (mm)|3|0.5 to 100|
|bridge|Bridge length (mm)|3|0.5 to 100|
|border|Border (mm)|5|1 to 100|
|flex|Flexibility (%)|100|50 to 150|

## hinge / paired

Paired slots

A flexible panel with alternating cuts. Higher flexibility reduces row spacing. Bend across the rows and test your material first.

|Key|Meaning|Default|Range|
|---|---|---|---|
|width|Width (mm)|120|10 to 2000|
|height|Height (mm)|60|10 to 2000|
|thickness|Sheet thickness (mm)|3|0.5 to 30|
|length|Cut length (mm)|22|2 to 500|
|spacing|Row spacing (mm)|3|0.5 to 100|
|bridge|Bridge length (mm)|3|0.5 to 100|
|border|Border (mm)|5|1 to 100|
|flex|Flexibility (%)|100|50 to 150|

## hinge / chevron

Chevron slots

A flexible panel with alternating cuts. Higher flexibility reduces row spacing. Bend across the rows and test your material first.

|Key|Meaning|Default|Range|
|---|---|---|---|
|width|Width (mm)|120|10 to 2000|
|height|Height (mm)|60|10 to 2000|
|thickness|Sheet thickness (mm)|3|0.5 to 30|
|length|Cut length (mm)|22|2 to 500|
|spacing|Row spacing (mm)|3|0.5 to 100|
|bridge|Bridge length (mm)|3|0.5 to 100|
|border|Border (mm)|5|1 to 100|
|flex|Flexibility (%)|100|50 to 150|

## gear / gear

Gear

20° pressure angle involute spur gear. Match the module on both gears.

|Key|Meaning|Default|Range|
|---|---|---|---|
|teeth|Teeth|24|18 to 180|
|module|Module (mm)|2|0.2 to 10|
|bore|Bore diameter (mm)|6|0 to 500|

## kerf / kerf

Kerf Test

Cut the strips, press them together and measure the remaining gap inside the frame.

|Key|Meaning|Default|Range|
|---|---|---|---|
|pieces|Strips|10|2 to 40|
|strip|Strip width (mm)|8|2 to 50|
|length|Strip length (mm)|30|5 to 200|
|border|Border (mm)|5|1 to 100|
|thickness|Sheet thickness (mm)|3|0.5 to 30|

## compartment / compartment

Compartment Box

Open finger-jointed tray with removable cross-lapped dividers. Rows and columns count compartments.

|Key|Meaning|Default|Range|
|---|---|---|---|
|width|Outside width (mm)|120|10 to 2000|
|depth|Outside depth (mm)|80|10 to 2000|
|height|Outside height (mm)|60|10 to 2000|
|thickness|Sheet thickness (mm)|3|0.5 to 30|
|finger|Target finger width (mm)|10|1 to 100|
|fit|Joint clearance (mm)|0.1|0 to 2|
|gap|Layout gap (mm)|8|1 to 100|
|columns|Columns|5|1 to 24|
|rows|Rows|4|1 to 24|
|play|Divider clearance (mm)|0.15|0 to 1|

## sliding / sliding

Finger-jointed Sliding Lid Box

Open finger-jointed body with a sliding cover. Glue spacer strips and retaining rails above the side walls. Height includes the tracks.

|Key|Meaning|Default|Range|
|---|---|---|---|
|width|Outside width (mm)|120|10 to 2000|
|depth|Outside depth (mm)|80|10 to 2000|
|height|Outside height (mm)|60|10 to 2000|
|thickness|Sheet thickness (mm)|3|0.5 to 30|
|finger|Target finger width (mm)|10|1 to 100|
|fit|Joint clearance (mm)|0.1|0 to 2|
|gap|Layout gap (mm)|8|1 to 100|
|play|Slide clearance (mm)|0.3|0.05 to 2|
|pull|Finger hole diameter (mm)|12|2 to 50|

## jigsaw / jigsaw

Jigsaw Puzzle

Each shared seam is cut once. Change the seed to vary tab positions and direction.

|Key|Meaning|Default|Range|
|---|---|---|---|
|width|Width (mm)|120|10 to 2000|
|height|Height (mm)|60|10 to 2000|
|columns|Columns|5|2 to 24|
|rows|Rows|4|2 to 24|
|tab|Tab depth (%)|20|10 to 26|
|seed|Random seed|42|1 to 999999|

## qr / qr-M

Medium error correction

Filled vector modules for engraving. Keep the four-module white margin clear and scan a sample before production.

|Key|Meaning|Default|Range|
|---|---|---|---|
|size|Code width including margin (mm)|40|10 to 1000|
|content|Text or URL|required|Supply the exact payload|

## qr / qr-H

High error correction

Filled vector modules for engraving. Keep the four-module white margin clear and scan a sample before production.

|Key|Meaning|Default|Range|
|---|---|---|---|
|size|Code width including margin (mm)|40|10 to 1000|
|content|Text or URL|required|Supply the exact payload|

## voronoi / voronoi

Voronoi

Cell openings separated by a continuous frame. Change the seed to explore different layouts.

|Key|Meaning|Default|Range|
|---|---|---|---|
|width|Width (mm)|120|10 to 2000|
|height|Height (mm)|60|10 to 2000|
|cells|Cells|24|3 to 180|
|web|Web width (mm)|2|0.2 to 50|
|border|Border (mm)|5|1 to 100|
|seed|Random seed|42|1 to 999999|

## thickness / thickness

Material Thickness Test

Test graduated slots from narrowest on the left to widest on the right.

|Key|Meaning|Default|Range|
|---|---|---|---|
|thickness|Sheet thickness (mm)|3|0.5 to 30|
|steps|Slots|9|3 to 31|
|increment|Width increment (mm)|0.05|0.01 to 1|
|depth|Slot depth (mm)|12|2 to 80|
|web|Tooth width (mm)|4|1 to 30|

## clock / numbered

Numbers and minute marks

A round face with single-line numerals, minute ticks and a centre hole.

|Key|Meaning|Default|Range|
|---|---|---|---|
|diameter|Diameter (mm)|240|40 to 1200|
|hole|Centre hole diameter (mm)|8|1 to 50|
|tick|Hour mark length (mm)|10|1 to 100|
|numeral|Number height (mm)|20|3 to 100|

## clock / minimal

Hour marks only

A simple dial with twelve hour markers and a centre hole.

|Key|Meaning|Default|Range|
|---|---|---|---|
|diameter|Diameter (mm)|240|40 to 1200|
|hole|Centre hole diameter (mm)|8|1 to 50|
|tick|Hour mark length (mm)|10|1 to 100|

## box / finger-box

Closed finger-jointed box · 6 panels

Outside dimensions. Complementary joints on all twelve edges; front/back panels own the corner blocks. Finger widths adjust evenly along each edge.

|Key|Meaning|Default|Range|
|---|---|---|---|
|width|Outside width (mm)|120|10 to 2000|
|depth|Outside depth (mm)|80|10 to 2000|
|height|Outside height (mm)|60|10 to 2000|
|thickness|Sheet thickness (mm)|3|0.5 to 30|
|finger|Target finger width (mm)|10|1 to 100|
|fit|Joint clearance (mm)|0.1|0 to 2|
|gap|Layout gap (mm)|8|1 to 100|

## box / open-box

Open finger-jointed box · 5 panels

Open-top box with complementary bottom and vertical joints. Outside height includes the base thickness.

|Key|Meaning|Default|Range|
|---|---|---|---|
|width|Outside width (mm)|120|10 to 2000|
|depth|Outside depth (mm)|80|10 to 2000|
|height|Outside height (mm)|60|10 to 2000|
|thickness|Sheet thickness (mm)|3|0.5 to 30|
|finger|Target finger width (mm)|10|1 to 100|
|fit|Joint clearance (mm)|0.1|0 to 2|
|gap|Layout gap (mm)|8|1 to 100|
