"""Phase 10 (festivals and seasons): the import manifest from ChatGPT's notes.txt (exact boxes, drawn on the 3x3 grid).

Usage:  python -I tools/art/p10manifest.py <notes-objects.txt> <out manifest.json> [<notes-poses.txt>]
The first people sheets did not match the game's style and were not used; ChatGPT's redo (LES-art-P10-poses.zip,
Dec 2026, notes-poses.txt) is: 18 poses of four frames, adults 48 x 72 and children 48 x 60 per frame (3 x 3 grid).
"""
import json, re, sys

IDS = {  # notes name -> game id
    'festival_market': 'town.festmarket', 'food_stall_tent': 'town.foodstall', 'flood_water': 'town.floodwater', 'flood_water_edge': 'town.floodedge',
    'mud_wet_ground': 'town.mud', 'sandbag_wall': 'town.sandbags', 'ruined_furniture_rubbish': 'town.rubbish', 'relief_centre_tent': 'town.relieftent',
    'raya_ketupat_bunch': 'home.fest.ketupat', 'raya_pelita_lamps': 'home.fest.pelita', 'raya_kuih_jar_table': 'home.fest.kuih', 'cny_red_lantern_pair': 'home.fest.lanterns',
    'cny_patterned_scrolls': 'home.fest.scrolls', 'cny_mandarin_oranges': 'home.fest.oranges', 'deepavali_kolam': 'home.fest.kolam', 'deepavali_clay_lamps': 'home.fest.diyas',
    'christmas_tree': 'home.fest.tree', 'christmas_presents': 'home.fest.presents', 'midautumn_lantern_string': 'home.fest.moonlanterns', 'midautumn_mooncakes': 'home.fest.mooncakes',
    'general_fairy_lights': 'home.fest.lights',
    'buffet_table': 'home.oh.buffet', 'rice_pot': 'home.oh.ricepot', 'drinks_dispenser': 'home.oh.drinks', 'stacked_plastic_chairs': 'home.oh.chairstack', 'folding_chairs_row': 'home.oh.chairs',
    'shoe_pile': 'home.oh.shoes', 'festival_packet_holder': 'home.oh.packets',
    'camp_bed': 'pub.relief.cot', 'family_mat': 'pub.relief.mat', 'aid_boxes': 'pub.relief.boxes', 'water_bottle_pallet': 'pub.relief.water', 'food_line': 'pub.relief.foodline',
    'registration_desk': 'pub.relief.desk', 'first_aid_corner': 'pub.relief.firstaid',
    'shallow_muddy_water_floor': 'home.flood.water', 'muddy_floor': 'home.flood.mud', 'half_scrubbed_floor': 'home.flood.scrub', 'water_damaged_sofa': 'home.flood.sofa',
    'fallen_fridge': 'home.flood.fridge', 'bucket_mop': 'home.flood.mop', 'raised_belongings': 'home.flood.raised',
}
SHEETS = ['p10-town.png', 'p10-festive-home.png', 'p10-openhouse.png', 'p10-relief.png', 'p10-flood-room.png']

notes, out = sys.argv[1], sys.argv[2]
poses = sys.argv[3] if len(sys.argv) > 3 else None
text = open(notes, encoding='utf-8').read()
man = {'batch': 'P10', 'fit': 'box', 'colours': 'own', 'sheets': []}
for sheet in SHEETS:
    part = text[text.index(sheet + ' -'):]
    nxt = re.search(r'\n\S+\.png -', part[10:])
    part = part[:10 + nxt.start()] if nxt else part
    items, boxes = [], []
    for name, x, y, w, h in re.findall(r'^(\w+): \((\d+), (\d+), (\d+), (\d+)\)', part, re.M):
        x, y, w, h = map(int, (x, y, w, h))
        items.append({'id': IDS[name], 'w': w // 3, 'h': h // 3, 'type': 'art', 'fit': 'stretch'})
        boxes.append([x, y, w, h])
    man['sheets'].append({'file': sheet, 'rows': [items], 'boxes': boxes})
    print(sheet, len(items))
POSES = {  # notes name -> pose id (person.<adult|child>.<id>.<frame>)
    'p10-poses-festival.png': ('adult', {'festival money packet - giving': 'angpow', 'salam greeting and bow': 'salam', 'eating at a table': 'feast',
                                         'carrying a dish': 'dish', 'lighting an oil lamp': 'lamp', 'waving goodbye': 'wave'}),
    'p10-poses-weather.png': ('adult', {'walking with umbrella in rain': 'umbrella', 'wading through knee-deep water': 'wade', 'carrying a box': 'carrybox',
                                        'sweeping mud': 'sweep', 'scrubbing a floor': 'scrub', 'handing out water bottle': 'handout', 'winter coat and scarf walk': 'coat'}),
    'p10-poses-kids.png': ('child', {'receiving festival money packet': 'angpow', 'holding a lantern': 'lantern', 'jumping in puddles': 'puddle',
                                     'building a snowman': 'snowman', 'waving a sparkler': 'sparkler'}),
}
if poses:
    ptext = open(poses, encoding='utf-8').read()
    # the props people hold keep their own neutral colours (wood, gold, grey, mud, the snowman)
    man['keep'] = ['#E39138', '#B69B79', '#4F4B45', '#60452F', '#D8D3C7', '#84512F', '#C89032', '#7A756E', '#DBAB66', '#A8A39A', '#F3CF88',
                   '#B68143', '#C4B6A0', '#926D4E', '#A4896C', '#F5CD58', '#F9E5AB', '#241E19', '#FFFFFF', '#D9C5A5']
    for sheet, (grp, names) in POSES.items():
        part = ptext[ptext.index(sheet + ' -'):]
        nxt = re.search(r'\n\S+\.png -', part[10:])
        part = part[:10 + nxt.start()] if nxt else part
        rows, boxes = [], []
        for name, f, x, y, w, h in re.findall(r'^\s+(.+), frame (\d): \((\d+), (\d+), (\d+), (\d+)\)', part, re.M):
            if f == '1': rows.append([])
            rows[-1].append({'id': f'person.{grp}.{names[name]}.{int(f) - 1}', 'w': int(w) // 3, 'h': int(h) // 3, 'type': 'mask', 'fit': 'stretch'})
            boxes.append([int(x), int(y), int(w), int(h)])
        man['sheets'].append({'file': sheet, 'rows': rows, 'boxes': boxes})
        print(sheet, sum(map(len, rows)))
json.dump(man, open(out, 'w', encoding='utf-8'), indent=1)
