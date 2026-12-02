"""Phase 11 (talent careers): the import manifest from ChatGPT's notes.txt (exact boxes, drawn on the 3x3 grid).

Usage:  python -E -P tools/art/p11manifest.py "<P11 folder>" <out manifest.json>
The folder has notes.txt and the seven sheets of LES-art-P11.zip (Dec 2026): the Arts Centre and Gaming Cafe, the
stage, gallery and gaming rooms, talent things for homes, and 14 people poses of four frames (adults 48 x 72,
children 48 x 60 per frame). The props people hold keep their own colours (every colour of the pose sheets that is
not a mask colour or the magenta key).
"""
import json, os, re, sys
from PIL import Image

IDS = {  # notes name -> game id
    'Arts Centre': 'town.artscentre', 'Gaming Cafe': 'town.gamingcafe', 'Curved metal sculpture': 'town.sculpture_metal', 'Stone figure on plinth': 'town.sculpture_stone',
    'Busker platform': 'town.busker',
    'Wood stage floor': 'pub.floor.stage', 'Stage front edge': 'pub.floor.stageedge', 'Left curtain': 'pub.curtain_l', 'Right curtain': 'pub.curtain_r', 'Spotlight bar': 'pub.spotlights',
    'Theatre seats': 'pub.theatre_seats', 'Grand piano': 'pub.grand_piano', 'Drum kit': 'pub.drum_kit', 'Microphone stand': 'pub.mic_stand', 'Tall speaker': 'pub.tall_speaker',
    'Music stand 1': 'pub.music_stand', 'Music stand 2': 'pub.music_stand2', 'Prize table': 'pub.prize_table',
    'Pale gallery floor': 'pub.floor.gallery', 'Landscape painting': 'pub.paint_landscape', 'Portrait shape': 'pub.paint_portrait', 'Abstract painting': 'pub.paint_abstract',
    'Large framed painting': 'pub.paint_large', 'Sculpture on plinth': 'pub.sculpture', 'Easel and canvas': 'pub.easel', 'Paint table': 'pub.paint_table', 'Potter wheel': 'pub.potter_wheel',
    'Drawing desk': 'pub.drawing_desk', 'Gallery bench': 'pub.gallery_bench', 'Rope barrier': 'pub.rope_barrier',
    'Dark carpet': 'pub.floor.carpetdark', 'Gaming desk front': 'pub.gaming_desk', 'Gaming desk rear': 'pub.gaming_desk_back', 'Tournament screen': 'pub.tourney_screen',
    'Wall light strip': 'pub.light_strip', 'Sofa and television': 'pub.console_sofa', 'Snack counter': 'pub.snack_counter', 'Headset rack': 'pub.headset_rack', 'Trophy shelf': 'pub.trophy_shelf',
    'Electric keyboard': 'home.talent.keyboard', 'Upright piano': 'home.talent.piano', 'Guitar on stand': 'home.talent.guitar', 'Open violin case': 'home.talent.violin',
    'Half-finished painting easel': 'home.talent.easel', 'Paints and sketchbooks': 'home.talent.paints', 'Home gaming desk': 'home.talent.gamedesk', 'Trophies and certificates': 'home.talent.trophies',
}
SHEETS = ['p11-buildings.png', 'p11-stage.png', 'p11-gallery.png', 'p11-gaming.png', 'p11-home.png']
POSES = {
    'p11-poses-adult.png': ('adult', {'Guitar': 'guitar', 'Singing': 'sing', 'Violin': 'violin', 'Keyboard seated': 'keys', 'Painting': 'paint', 'Acting': 'act',
                                      'Bowing': 'bow', 'Gaming seated': 'game', 'Clapping seated': 'clap'}),
    'p11-poses-kids.png': ('child', {'Recorder': 'recorder', 'Drawing': 'draw', 'paper crown': 'crown', 'Controller seated': 'controller', 'Bowing': 'bow'}),
}
MASK = {'#FF8080', '#FF0000', '#990000', '#80FF80', '#00CC00', '#006600', '#8080FF', '#0000FF', '#000099', '#FFFF80', '#E0E000', '#808000', '#00FFFF', '#008080',
        '#3B2A1D', '#F4F1E8', '#FF00FF'}

folder, out = sys.argv[1], sys.argv[2]
text = open(os.path.join(folder, 'notes.txt'), encoding='utf-8').read()
def section(sheet):
    part = text[text.index(sheet + ' -'):]
    nxt = re.search(r'\n\S+\.png -', part[10:])
    return part[:10 + nxt.start()] if nxt else part
man = {'batch': 'P11', 'fit': 'box', 'colours': 'own', 'sheets': []}
for sheet in SHEETS:
    items, boxes = [], []
    for name, x, y, w, h in re.findall(r'^\s+([A-Z][^:\n]*): \((\d+), (\d+), (\d+), (\d+)\)', section(sheet), re.M):
        x, y, w, h = map(int, (x, y, w, h))
        items.append({'id': IDS[name.strip()], 'w': w // 3, 'h': h // 3, 'type': 'art', 'fit': 'stretch'})
        boxes.append([x, y, w, h])
    man['sheets'].append({'file': sheet, 'rows': [items], 'boxes': boxes})
    print(sheet, len(items))
keep = set()
for sheet, (grp, names) in POSES.items():
    im = Image.open(os.path.join(folder, sheet)).convert('RGB')
    keep |= {'#%02X%02X%02X' % c for _, c in im.getcolors(1 << 20)} - MASK
    rows, boxes = [], []
    for name, f, x, y, w, h in re.findall(r'^\s+(.+), frame (\d): \((\d+), (\d+), (\d+), (\d+)\)', section(sheet), re.M):
        if f == '1': rows.append([])
        rows[-1].append({'id': f'person.{grp}.{names[name]}.{int(f) - 1}', 'w': int(w) // 3, 'h': int(h) // 3, 'type': 'mask', 'fit': 'stretch'})
        boxes.append([int(x), int(y), int(w), int(h)])
    man['sheets'].append({'file': sheet, 'rows': rows, 'boxes': boxes})
    print(sheet, sum(map(len, rows)))
man['keep'] = sorted(keep)
print('kept prop colours', len(keep))
json.dump(man, open(out, 'w', encoding='utf-8'), indent=1)
