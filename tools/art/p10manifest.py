"""Phase 10 (festivals and seasons): the import manifest from ChatGPT's notes.txt (exact boxes, drawn on the 3x3 grid).

Usage:  python -I tools/art/p10manifest.py <notes.txt> <out manifest.json>
The three people sheets (p10-poses-*.png) are left out: their frames did not match the game's style (Dec 2026).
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
json.dump(man, open(out, 'w', encoding='utf-8'), indent=1)
