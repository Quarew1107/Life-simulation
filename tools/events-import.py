"""Import ChatGPT's life moments for Play a Life: the redesign of the 320 moments (with 40 callbacks) and the new
moments (Idea/Event redesign/...).

Usage:  python -E -P tools/events-import.py "<redesign folder>" "<new moments folder>" <events.json> ["<translations folder>"]
Since Nov 30 2026 the folders are:
  python -E -P tools/events-import.py "Idea/Event redesign/redesign" "Idea/Event redesign/new-moments" <events.json> "Idea/Event redesign/translations"
(a new set of moments from ChatGPT: put its new-<kind>.txt into new-moments/, its summary as summary-<kind>.txt, its zip in new-moments/zips/.)

The redesign folder has redesign-*.txt and summary.txt; the new moments folder has new-*.txt. events.json is the
game's own list of the original 320 moments (LES.Player.EVENTS dumped from tests.html before this import), used to
map each choice letter to the game's choice id and to check requests, names and situations. Writes:
  js/sim/player-moments-data.js        effects of every choice, the callbacks and the new moments (data;
                                       js/sim/player-moments.js applies them)
  js/i18n/<lang>-moments.js            titles, situations, labels and results, and the words for what changed
                                       (en, zh-Hans, ja, ko, es; loaded after each language's own file)
and prints every problem it finds; nothing is written if there is one.
"""
import json, re, sys, os

red, new, evjson = sys.argv[1], sys.argv[2], sys.argv[3]
trans = sys.argv[4] if len(sys.argv) > 4 else None  # optional: a folder with moments-<lang>.txt (key TAB text) for ja, ko, es
raw = open(evjson, encoding='utf-8').read()
EV = {e['id']: e for e in json.loads(raw[raw.index('{'):raw.rindex('}') + 1])['ev']}
LANGS = ['en', 'zh-Hans', 'ja', 'ko', 'es']
TR = {'ZH': 'zh-Hans', 'JA': 'ja', 'KO': 'ko', 'ES': 'es'}
problems = []

def blocks(path):
    text = open(path, encoding='utf-8').read().replace('\r\n', '\n')
    for b in re.split(r'\n\s*\n(?=ID: )', text.strip()):
        if b.startswith('ID: '): yield b

ABIL = {'intelligence': 'INT', 'charisma': 'CHA', 'agility': 'AGI', 'strength': 'STR', 'perception': 'PER'}
TRAITS = {'kind', 'brave', 'studious', 'sociable', 'careful', 'ambitious'}
MOOD = {'happiness': 'happy', 'stress': 'stress', 'energy': 'energy'}

def effects(text, names, where):
    e = {}
    for tok in [t.strip() for t in text.split(';') if t.strip()]:
        m = re.fullmatch(r'MOOD (happiness|stress|energy) ([+-]\d+)', tok)
        if m:
            k = MOOD[m.group(1)]; v = int(m.group(2))
            if abs(v) > (10 if k == 'energy' else 6): problems.append(f'{where}: {tok} too big')
            e[k] = e.get(k, 0) + v; continue
        m = re.fullmatch(r'THEIR MOOD \{(\w+)\} (happiness|stress) ([+-]\d+)', tok)
        if m:
            if m.group(1) not in names: problems.append(f'{where}: THEIR MOOD {{{m.group(1)}}} not an available name')
            e.setdefault('their', []).append([m.group(1), MOOD[m.group(2)], int(m.group(3))]); continue
        m = re.fullmatch(r'GROW (\w+)', tok)
        if m and m.group(1) in ABIL: e['grow'] = ABIL[m.group(1)]; continue
        m = re.fullmatch(r'TRAIT (\w+) \+1', tok)
        if m and m.group(1) in TRAITS: e.setdefault('trait', []).append(m.group(1)); continue
        m = re.fullmatch(r'BOND \{(\w+)\} ([+-]\d+)', tok)
        if m:
            if m.group(1) not in names: problems.append(f'{where}: BOND {{{m.group(1)}}} not an available name')
            e.setdefault('bond', []).append([m.group(1), int(m.group(2))]); continue
        m = re.fullmatch(r'REPUTATION ([+-]\d+)', tok)
        if m: e['rep'] = int(m.group(1)); continue
        m = re.fullmatch(r'SUSPICION ([+-]\d+)', tok)
        if m: e['susp'] = int(m.group(1)); continue
        m = re.fullmatch(r'MEMORY (\w+)', tok)
        if m: e['mem'] = m.group(1); continue
        m = re.fullmatch(r'TIME (\d+(?:\.\d+)?)', tok)
        if m: e['time'] = float(m.group(1)); continue
        m = re.fullmatch(r'COST (\d*\.?\d+) pay', tok)
        if m: e['cost'] = float(m.group(1)); continue
        if re.fullmatch(r'REQUEST \w+', tok): e['req'] = tok.split()[1]; continue
        # sport moments (SP-xxx, Nov 2026): skill in the sport, form for the next matches, fame, a small injury
        m = re.fullmatch(r'(SKILL|FORM|FAME) ([+-]\d+)', tok)
        if m:
            v = int(m.group(2)); lim = {'SKILL': 4, 'FORM': 10, 'FAME': 3}[m.group(1)]
            if abs(v) > lim or (m.group(1) == 'SKILL' and v < 0): problems.append(f'{where}: {tok} out of range')
            e[m.group(1).lower()] = e.get(m.group(1).lower(), 0) + v; continue
        if tok == 'INJURY minor': e['inj'] = 1; continue
        # talent moments (TA-xxx, Dec 2026): skill in your talent (music, art, acting, e-sports) and how known you are
        m = re.fullmatch(r'TALENT (SKILL|FAME) ([+-]\d+)', tok)
        if m:
            v = int(m.group(2)); lim = {'SKILL': 4, 'FAME': 3}[m.group(1)]
            if abs(v) > lim or (m.group(1) == 'SKILL' and v < 0): problems.append(f'{where}: {tok} out of range')
            k = 't' + m.group(1).lower(); e[k] = e.get(k, 0) + v; continue
        # feud moments (FA-xxx, Dec 2026): a feud more or less bitter, an alliance stronger or weaker
        m = re.fullmatch(r'(FEUD|ALLY) \{(\w+)\} ([+-]\d+)', tok)
        if m:
            if m.group(2) not in names: problems.append(f'{where}: {m.group(1)} {{{m.group(2)}}} not an available name')
            if not 5 <= abs(int(m.group(3))) <= 20: problems.append(f'{where}: {tok} out of range')
            e.setdefault(m.group(1).lower(), []).append([m.group(2), int(m.group(3))]); continue
        problems.append(f'{where}: unknown effect "{tok}"')
    return e

def parse(b):
    L, ch = {}, []
    for line in b.split('\n'):
        m = re.match(r'^([A-D])\. Label: (.*?) \| Result: (.*?) \| Effects: (.*)$', line)
        if m: ch.append(m.groups()); continue
        m = re.match(r'^(\w[\w ]*?): (.*)$', line)
        if m: L[m.group(1)] = m.group(2)
    return L, ch

texts = {l: {} for l in LANGS}
def add_texts(eid, L, ch, ids, names, langs):
    en = [L['Title'], L['Situation']] + [x for c in ch for x in (c[1], c[2])]
    keys = [f'ev.{eid}.title', f'ev.{eid}.body'] + [k for cid in ids for k in (f'ev.{eid}.{cid}', f'ev.{eid}.{cid}.res')]
    for k, t in zip(keys, en):
        ph = set(re.findall(r'\{(\w+)\}', t))
        if not ph <= names: problems.append(f'{k}: uses {ph - names} not available')
        texts['en'][k] = t
    for tag in langs:
        parts = [x.strip() for x in L.get(tag, '').split(' / ')]
        if len(parts) != len(keys): problems.append(f'{eid}: {tag} has {len(parts)} parts, wanted {len(keys)}'); continue
        for k, t, z in zip(keys, en, parts):
            if set(re.findall(r'\{(\w+)\}', t)) != set(re.findall(r'\{(\w+)\}', z)): problems.append(f'{k}: {tag} placeholders differ')
            texts[TR[tag]][k] = z

# ---- 1. The redesign of the 320 moments and its 40 callbacks ----
moments, callbacks = {}, []
summary = open(os.path.join(red, 'summary.txt'), encoding='utf-8').read()
TRIG = {m.group(1): m.group(2) for m in re.finditer(r'^(\w+): SET \w{2}-\d+\.[A-D]; USED \w{2}-\d+; ages [^;]*; current trigger (\w{2}-\d+)', summary, re.M)}
for f in ['redesign-baby.txt', 'redesign-child.txt', 'redesign-teen.txt', 'redesign-adult.txt', 'redesign-senior.txt', 'redesign-callbacks.txt']:
    for b in blocks(os.path.join(red, f)):
        L, ch = parse(b)
        eid = L['ID']; names = set(re.findall(r'\{(\w+)\}', L.get('Names available', '')))
        if 'NEEDS MEMORY' in L.get('When', ''):
            mem = re.search(r'NEEDS MEMORY (\w+)', L['When']).group(1); trig = TRIG.get(mem)
            if not trig or trig not in EV: problems.append(f'{eid}: no trigger moment for memory {mem}'); continue
            ids = ['a', 'b', 'c', 'd'][:len(ch)]
            ages = re.match(r'(\d+(?:\.\d+)?) to (\d+(?:\.\d+)?)', L['Ages'])
            callbacks.append({'id': eid, 'from': trig, 'mem': mem, 'minAge': float(ages.group(1)), 'maxAge': float(ages.group(2)), 'fx': [effects(c[3], names, f'{eid}.{c[0]}') for c in ch]})
        else:
            if eid not in EV: problems.append(f'{eid}: not in the game'); continue
            ids = [c['id'] for c in EV[eid]['choices']]
            if len(ids) != len(ch): problems.append(f'{eid}: {len(ch)} choices, the game has {len(ids)}'); continue
            fx = [effects(c[3], names, f'{eid}.{c[0]}') for c in ch]
            for c, e in zip(EV[eid]['choices'], fx):
                if (c.get('cmd') or None) != (e.get('req') or None): problems.append(f'{eid}.{c["id"]}: request {e.get("req")} but the game has {c.get("cmd")}')
            moments[eid] = fx
        add_texts(eid, L, ch, ids, names, ['ZH'])
missing = sorted(set(EV) - set(moments))
if missing: problems.append(f'moments missing from the redesign: {missing}')

# ---- 2. The new moments ----
# A request in a new moment uses the same target as that request in the moment whose situation it borrows,
# else the usual one for that request.
DEFAULT_TARGET = {'AFFAIR': 'personInCard', 'END_AFFAIR': 'endAffair', 'CONFESS': 'confess', 'COUNSEL': 'partnerInCard', 'SEPARATE': 'partnerInCard', 'ASK_CARE': 'care',
                  'CARE_CHILD': 'personInCard', 'COUNSELLING': 'counselling', 'DONATE': 'donateSmall', 'ENROLL': 'bestCourse', 'GIFT': 'personGift', 'MAKE_FRIEND': 'friendInCard',
                  'VISIT': 'personVisit', 'VOLUNTEER': 'volunteer', 'WELCOME': 'newcomerInCard', 'APPLY_JOB': 'typicalPay',
                  # home buying (Nov 2026, js/sim/player-home.js)
                  'BUY_HOME': 'homeBuy', 'BUY_SMALLER': 'homeSmaller', 'SELL_HOME': 'homeSell', 'PAY_EXTRA': 'homeExtra', 'ASK_DEPOSIT': 'homeDeposit',
                  'BUY_LET': 'homeLet', 'SELL_LET': 'homeSellLet', 'MOVE_HOME': 'homeMoveDown', 'DATE_NIGHT': 'dateNight',
                  # businesses that hire people (Nov 2026, js/sim/player-staff.js)
                  'OFFER_JOB': 'bizOfferRel', 'RAISE_STAFF': 'bizWorker', 'LET_GO': 'bizWorker', 'ASK_RAISE': 'raise', 'QUIT_JOB': 'quit', 'INJECT': 'inject25',
                  # sport (Nov 2026, js/sim/player-sport.js): most need nothing; a coach to ask; the student the moment names
                  'REST': 'rest', 'FIND_COACH': 'sportFindCoach', 'TAKE_STUDENT': 'sportStudent',
                  **{k: 'sportNone' for k in ['TRAIN_HARD', 'TRAIN_LIGHT', 'TRY_OUT', 'ENTER_EVENT', 'SIGN_CONTRACT', 'RETIRE_SPORT', 'BECOME_COACH', 'REPORT_BRIBE', 'TAKE_BRIBE', 'USE_SUPPLEMENT']},
                  # festivals and seasons (Dec 2026, js/sim/player-festival.js)
                  'VISIT_OPEN_HOUSE': 'fsOpenHouse', 'HOLIDAY_PROGRAMME': 'fsKid',
                  **{k: 'fsNone' for k in ['GO_HOME', 'HOST_OPEN_HOUSE', 'GIVE_ANGPOW', 'FESTIVAL_STALL', 'SEASONAL_JOB', 'TAKE_LEAVE', 'PREPARE_FLOOD', 'EVACUATE', 'JOIN_CLEANUP']},
                  # feuds and alliances (Dec 2026, js/sim/player-ties.js): the person the moment names (params.pid)
                  'MAKE_PEACE': 'tiPid', 'FORM_ALLIANCE': 'tiPid', 'COMPLAIN': 'tiPid', 'TAKE_SIDES': 'tiSides',
                  # talent careers (Dec 2026, js/sim/player-talent.js): a teacher to ask; the rest need nothing
                  'FIND_TEACHER': 'talentFindTeacher',
                  **{k: 'talentNone' for k in ['PRACTISE_HARD', 'PRACTISE_LIGHT', 'ENTER_CONTEST', 'SHOWCASE', 'JOIN_GROUP', 'SIGN_AGENT', 'GO_PRO', 'BECOME_TEACHER', 'QUIT_TALENT', 'COPY_WORK']}}
AFFAIR_WHEN = {'affairChance': ('affairChance', {'other', 'partner'}), 'affairOn': ('affair', {'lover', 'partner'}), 'affairLong': ('affair', {'lover', 'partner'}),
               'affairSuspect': ('affair', {'lover', 'partner'}), 'affairFound': ('affair', {'lover', 'partner'}), 'affairOver': ('affair', {'lover', 'partner'})}
# Home moments (new-home.txt, IDs HM-xxx): the situations of js/sim/player-home.js and the names each offers.
HOME_WHEN = {'homeRenting': {'partner'}, 'homeNearDeposit': {'partner'}, 'homeParentsCould': {'parent', 'partner'}, 'homeNewOwner': {'partner'}, 'homeOwner': {'partner', 'neighbour'},
             'homeBehind': {'partner'}, 'homeRateUp': {'partner'}, 'homeBoom': {'partner'}, 'homeSlump': {'partner'}, 'homeLandlord': {'tenant'}, 'homeTenant': {'landlord'},
             'homeInherited': {'late', 'partner'}, 'homeOwnerSenior': {'child', 'partner'}}
# Business moments (new-business.txt, IDs BZ-xxx): the situations of js/sim/player-staff.js.
HOME_WHEN.update({'bizHiring': {'relative', 'partner'}, 'bizStaff': {'worker'}, 'bizLosing': {'worker', 'partner'}, 'bizBoss': {'boss'}, 'bizFamilyBoss': {'boss'}})
# Sport moments (new-sport.txt, IDs SP-xxx): the situations of js/sim/player-sport.js; each also offers {sport}.
HOME_WHEN.update({'sportKid': {'sport', 'coach', 'parent'}, 'sportTeen': {'sport', 'coach', 'teammate', 'parent'}, 'sportScouted': {'sport', 'coach', 'parent'},
                  'sportBigEvent': {'sport', 'coach', 'teammate'}, 'sportPro': {'sport', 'coach', 'teammate', 'partner'}, 'sportInjured': {'sport', 'coach', 'partner'},
                  'sportFading': {'sport', 'coach', 'partner'}, 'sportCoach': {'sport', 'student', 'parent'}, 'sportCoachNew': {'sport', 'student', 'parent'},
                  'sportFun': {'sport', 'friend'}, 'sportParent': {'sport', 'child', 'coach'}})
# Festival moments (new-festival.txt, IDs FE-xxx): the situations of js/sim/player-festival.js; "Only:" limits a moment to festivals.
HOME_WHEN.update({'festPrep': {'festival', 'parent'}, 'festHome': {'festival', 'parent'}, 'festReunion': {'festival', 'relative'}, 'festOpenHouse': {'festival', 'neighbour', 'friend'},
                  'festHosting': {'festival', 'guest'}, 'festGiving': {'festival', 'child'}, 'festChild': {'festival', 'elder'}, 'schoolHoliday': {'parent', 'friend'}, 'holidayParent': {'child'},
                  'seasonalWork': {'festival', 'boss'}, 'floodWarning': {'neighbour'}, 'floodShelter': {'neighbour', 'volunteer'}, 'floodCleanup': {'neighbour', 'friend'}, 'floodHelper': {'neighbour'},
                  'badAir': {'friend'}, 'snowDay': {'friend'}, 'rainySeason': {'friend'}})
# Feud moments (new-feud.txt, IDs FA-xxx): the situations of js/sim/player-ties.js. Requests act on params.pid: the
# rival in most, the friend in tieFriendFeud, so MAKE_PEACE and COMPLAIN are not allowed there or for a child.
TIE_WHEN = {'tieFeud': {'rival'}, 'tieNeighbour': {'neighbour'}, 'tieRival': {'rival'}, 'tieWork': {'colleague'}, 'tieFamily': {'relative'},
            'tieElection': {'rival'}, 'tieBitter': {'rival'}, 'tiePeace': {'festival', 'rival'}, 'tieAlly': {'ally'}, 'tieAllyNeed': {'ally'},
            'tieFriendFeud': {'friend', 'rival'}, 'tieChild': {'parent', 'rival'}}
HOME_WHEN.update(TIE_WHEN)
# Talent moments (new-talent.txt, IDs TA-xxx): the situations of js/sim/player-talent.js; each also offers {field}.
# "Field:" limits a moment to one talent. Each situation allows only the requests that can happen there.
TA_WHEN = {'talentKid': {'field', 'parent'}, 'talentTeen': {'field', 'parent', 'friend'}, 'talentGaming': {'field', 'parent'}, 'talentEvent': {'field'},
           'talentSemi': {'field'}, 'talentPro': {'field'}, 'talentStruggling': {'field'}, 'talentTeacher': {'field', 'student', 'parent'},
           'talentParent': {'field', 'child'}, 'talentRival': {'field', 'rival'}}
HOME_WHEN.update(TA_WHEN)
TA_REQ_OK = {'talentKid': {'PRACTISE_HARD', 'PRACTISE_LIGHT', 'FIND_TEACHER', 'ENTER_CONTEST', 'QUIT_TALENT'},
             'talentTeen': {'PRACTISE_HARD', 'PRACTISE_LIGHT', 'FIND_TEACHER', 'ENTER_CONTEST', 'SHOWCASE', 'JOIN_GROUP', 'QUIT_TALENT'},
             'talentGaming': {'PRACTISE_HARD', 'PRACTISE_LIGHT', 'ENTER_CONTEST', 'QUIT_TALENT'},
             'talentEvent': {'PRACTISE_HARD', 'ENTER_CONTEST', 'REST'},
             'talentSemi': {'PRACTISE_HARD', 'FIND_TEACHER', 'ENTER_CONTEST', 'SHOWCASE', 'JOIN_GROUP', 'SIGN_AGENT', 'GO_PRO', 'BECOME_TEACHER'},
             'talentPro': {'PRACTISE_HARD', 'PRACTISE_LIGHT', 'SHOWCASE', 'SIGN_AGENT', 'BECOME_TEACHER', 'QUIT_TALENT', 'REST', 'COUNSELLING'},
             'talentStruggling': {'PRACTISE_LIGHT', 'ENTER_CONTEST', 'SHOWCASE', 'SIGN_AGENT', 'BECOME_TEACHER', 'QUIT_TALENT', 'APPLY_JOB', 'COUNSELLING'},
             'talentTeacher': set(), 'talentParent': set(), 'talentRival': {'PRACTISE_HARD', 'ENTER_CONTEST', 'COPY_WORK'}}
TA_FIELDS = {'music', 'art', 'acting', 'esports'}
TIE_REQ_OK = {'tieFriendFeud': {'TAKE_SIDES', 'FORM_ALLIANCE'}, 'tieChild': set()}
FEST_IDS = {'raya', 'cny', 'deepavali', 'christmas', 'gawai', 'merdeka', 'easter', 'bonfire', 'july4', 'halloween', 'thanksgiving', 'qingming', 'dragonboat', 'midautumn', 'nationalday', 'newyear'}
PH = {}  # names each original moment offers: from its texts
for k, v in texts['en'].items():
    m = re.match(r'ev\.(\w{2}-\d+)\.', k)
    if m and m.group(1) in EV: PH.setdefault(m.group(1), set()).update(re.findall(r'\{(\w+)\}', v))
STAGE = {'BA': 'baby', 'CH': 'child', 'TE': 'teen', 'AD': 'adult', 'SE': 'senior', 'AF': 'adult'}
fresh, mems_new_set, mems_new_used = [], set(), set()
for f in ['new-baby.txt', 'new-child.txt', 'new-teen.txt', 'new-adult.txt', 'new-senior.txt', 'new-affair.txt', 'new-home.txt', 'new-business.txt', 'new-sport.txt', 'new-festival.txt', 'new-feud.txt', 'new-talent.txt']:
    if not os.path.exists(os.path.join(new, f)) and f in ('new-home.txt', 'new-business.txt', 'new-sport.txt', 'new-festival.txt', 'new-feud.txt', 'new-talent.txt'): continue  # (these come later)
    for b in blocks(os.path.join(new, f)):
        L, ch = parse(b)
        eid = L['ID']; when = L.get('When', '')
        if eid in EV or eid in moments: problems.append(f'{eid}: the ID is already used'); continue
        needs = (re.search(r'NEEDS MEMORY (\w+)', when) or [None, None])[1]
        m = re.match(r'same as (\w{2}-\d+)', when)
        if m:
            src = m.group(1)
            if src not in EV: problems.append(f'{eid}: borrows {src}, which is not in the game'); continue
            entry = {'from': src}; names = set(PH.get(src, set()))
            src_cmds = {c.get('cmd'): c.get('target') for c in EV[src]['choices'] if c.get('cmd')}
        elif when.split(';')[0].strip() in AFFAIR_WHEN:
            w0 = when.split(';')[0].strip(); entry = {'when': w0, 'params': AFFAIR_WHEN[w0][0]}; names = AFFAIR_WHEN[w0][1]; src_cmds = {}
        elif when.split(';')[0].strip() in HOME_WHEN:
            w0 = when.split(';')[0].strip()
            if w0 == 'sportCoach' and 'REQUEST TAKE_STUDENT' in b: w0 = 'sportCoachNew'
            entry = {'when': w0, 'params': w0}; names = HOME_WHEN[w0]; src_cmds = {}
        else: problems.append(f'{eid}: unknown When "{when}"'); continue
        ages = re.match(r'(\d+(?:\.\d+)?) to (\d+(?:\.\d+)?)', L['Ages'])
        fx = [effects(c[3], names, f'{eid}.{c[0]}') for c in ch]
        targets = []
        for e in fx:
            r = e.get('req')
            if r and r not in src_cmds and r not in DEFAULT_TARGET: problems.append(f'{eid}: no target for request {r}')
            w1 = entry.get('when')
            if r and w1 in TIE_WHEN and r not in TIE_REQ_OK.get(w1, {'MAKE_PEACE', 'FORM_ALLIANCE', 'COMPLAIN'} if w1 in ('tieNeighbour', 'tieRival', 'tieWork') else {'MAKE_PEACE', 'FORM_ALLIANCE'}): problems.append(f'{eid}: request {r} does not fit {w1}')
            if r and w1 in TA_REQ_OK and r not in TA_REQ_OK[w1]: problems.append(f'{eid}: request {r} does not fit {w1}')
            if any(k in e for k in ('feud', 'ally')) and w1 in TA_WHEN and (w1 != 'talentRival' or 'ally' in e): problems.append(f'{eid}: FEUD only in talentRival')
            targets.append(src_cmds.get(r) or DEFAULT_TARGET.get(r) if r else None)
        for e in fx:
            if 'mem' in e: mems_new_set.add(e['mem'])
        if needs: mems_new_used.add(needs)
        a0 = float(ages.group(1))
        stage = STAGE.get(eid[:2]) or (('child' if a0 < 12 else 'teen' if a0 < 18 else 'adult' if a0 < 60 else 'senior') if eid[:2] in ('SP', 'FE', 'FA', 'TA') else 'senior' if a0 >= 65 else 'adult')  # HM, BZ: by age; SP, FE: the game's stages
        if L.get('Only'):
            only = [x.strip() for x in L['Only'].split(',') if x.strip()]
            if not only or set(only) - FEST_IDS: problems.append(f'{eid}: Only has unknown festivals {set(only) - FEST_IDS}')
            entry['only'] = only
        if eid[:2] in ('FA', 'TA') and stage == 'adult' and float(ages.group(2)) >= 60: entry['stages'] = ['adult', 'senior']  # feud and talent moments reach seniors too
        if eid[:2] == 'TA': entry['stages'] = [k for k, lo, hi in (('child', 3, 12), ('teen', 12, 18), ('adult', 18, 60), ('senior', 60, 999)) if a0 < hi and float(ages.group(2)) >= lo]  # every stage its ages touch
        if L.get('Field'):
            if L['Field'].strip() not in TA_FIELDS or eid[:2] != 'TA': problems.append(f'{eid}: Field "{L["Field"]}" unknown')
            elif entry.get('when') == 'talentRival' and L['Field'].strip() not in ('music', 'art'): problems.append(f'{eid}: talentRival is only music or art')
            else: entry['field'] = L['Field'].strip()
        entry.update({'id': eid, 'stage': stage, 'minAge': float(ages.group(1)), 'maxAge': float(ages.group(2)), 'mature': L.get('Mature', '').lower() == 'yes', 'needs': needs, 'fx': fx, 'targets': targets})
        fresh.append(entry)
        add_texts(eid, L, ch, ['a', 'b', 'c', 'd'][:len(ch)], names, ['ZH', 'JA', 'KO', 'ES'])

# ---- 3. Translations of the redesign for the other languages (key TAB text, same keys as moments-en.txt) ----
if trans:
    for l in ('ja', 'ko', 'es'):
        f = os.path.join(trans, f'moments-{l}.txt')
        if not os.path.exists(f): continue
        for line in open(f, encoding='utf-8-sig'):
            line = line.rstrip(chr(13) + chr(10))
            if chr(9) not in line: continue
            k, t = line.split(chr(9), 1)
            if k not in texts['en'] or k in texts[l]: continue  # the new moments already have their own translations
            if set(re.findall(r'\{(\w+)\}', t)) != set(re.findall(r'\{(\w+)\}', texts['en'][k])): problems.append(f'{l} {k}: placeholders differ'); continue
            texts[l][k] = t

mems_set = {e['mem'] for fx in list(moments.values()) + [c['fx'] for c in callbacks] for e in fx if 'mem' in e} | mems_new_set
mems_used = {c['mem'] for c in callbacks} | mems_new_used
if mems_used - mems_set: problems.append(f'memories used but never set: {mems_used - mems_set}')
print(f'{len(moments)} moments, {len(callbacks)} callbacks, {len(fresh)} new moments, {len(texts["en"])} English texts, {len(problems)} problems')
for p in problems[:60]: print('  -', p)
if problems: sys.exit(1)

# ---- The words for what changed (journal, pop-up and profile), in every language ----
FXW = {
 'en': {'evt.choseRes': '{result}{fx}', 'fx.list0': '', 'fx.skill': 'sport skill {n}', 'fx.form': 'form {n}', 'fx.fame': 'fame {n}', 'fx.injury': 'injured, {count} wk out', 'fx.happy': 'happiness {n}', 'fx.stress': 'stress {n}', 'fx.energy': 'energy {n}', 'fx.rep': 'reputation {n}', 'fx.susp': 'suspicion {n}',
        'fx.their.happy': '{name} happiness {n}', 'fx.their.stress': '{name} stress {n}', 'fx.grow': '{ability} grows', 'fx.trait': '{trait} +1', 'fx.traitUp': '{trait} levels up!', 'fx.bond': 'closeness with {name} {n}', 'fx.time': '{count} h', 'fx.cost': 'spent {amt}',
        'fx.ab.INT': 'intelligence', 'fx.ab.CHA': 'charisma', 'fx.ab.AGI': 'agility', 'fx.ab.STR': 'strength', 'fx.ab.PER': 'perception',
        'trait.kind': 'Kind', 'trait.brave': 'Brave', 'trait.studious': 'Studious', 'trait.sociable': 'Sociable', 'trait.careful': 'Careful', 'trait.ambitious': 'Ambitious',
        'life.noTraits': 'Your choices will shape your character.', 'life.traitPts': '{count} choices so far', 'life.rep': 'Standing in town {n}', 'life.closest': 'closest: {names}', 'life.susp': 'suspicion {n}',
        'act.CONFESS': 'Tell {other} about the affair', 'cmd.CONFESS.stayed': 'You told {other} about the affair. They stayed, but trust will take time.', 'cmd.CONFESS.left': 'You told {other} about the affair, and they left you.',
        'cmd.CONFESS.no_affair': 'There is nothing to confess.', 'cmd.CONFESS.no_partner': 'You have no partner.', 'cmd.CONFESS.mature_off': 'Mature stories are switched off.'},
 'zh-Hans': {'evt.choseRes': '{result}{fx}', 'fx.list0': '', 'fx.skill': '运动技能 {n}', 'fx.form': '状态 {n}', 'fx.fame': '知名度 {n}', 'fx.injury': '受伤，休息 {count} 周', 'fx.happy': '幸福感 {n}', 'fx.stress': '压力 {n}', 'fx.energy': '精力 {n}', 'fx.rep': '声望 {n}', 'fx.susp': '怀疑 {n}',
        'fx.their.happy': '{name}的幸福感 {n}', 'fx.their.stress': '{name}的压力 {n}', 'fx.grow': '{ability}提升', 'fx.trait': '{trait} +1', 'fx.traitUp': '{trait}升级！', 'fx.bond': '与{name}的亲密度 {n}', 'fx.time': '{count} 小时', 'fx.cost': '花费 {amt}',
        'fx.ab.INT': '智力', 'fx.ab.CHA': '魅力', 'fx.ab.AGI': '敏捷', 'fx.ab.STR': '力量', 'fx.ab.PER': '观察力',
        'trait.kind': '善良', 'trait.brave': '勇敢', 'trait.studious': '好学', 'trait.sociable': '合群', 'trait.careful': '谨慎', 'trait.ambitious': '进取',
        'life.noTraits': '你的选择将塑造你的性格。', 'life.traitPts': '至今 {count} 次选择', 'life.rep': '在镇上的声望 {n}', 'life.closest': '最亲近：{names}', 'life.susp': '怀疑 {n}',
        'act.CONFESS': '向{other}坦白婚外情', 'cmd.CONFESS.stayed': '你向{other}坦白了婚外情。对方留了下来，但信任需要时间重建。', 'cmd.CONFESS.left': '你向{other}坦白了婚外情，对方离开了你。',
        'cmd.CONFESS.no_affair': '没有需要坦白的事。', 'cmd.CONFESS.no_partner': '你没有伴侣。', 'cmd.CONFESS.mature_off': '成人内容已关闭。'},
 'ja': {'evt.choseRes': '{result}{fx}', 'fx.list0': '', 'fx.skill': '競技の技術 {n}', 'fx.form': '調子 {n}', 'fx.fame': '知名度 {n}', 'fx.injury': 'けが（{count}週間休み）', 'fx.happy': '幸福度 {n}', 'fx.stress': 'ストレス {n}', 'fx.energy': '元気 {n}', 'fx.rep': '評判 {n}', 'fx.susp': '疑い {n}',
        'fx.their.happy': '{name}の幸福度 {n}', 'fx.their.stress': '{name}のストレス {n}', 'fx.grow': '{ability}が伸びた', 'fx.trait': '{trait} +1', 'fx.traitUp': '{trait}がレベルアップ！', 'fx.bond': '{name}との親しさ {n}', 'fx.time': '{count}時間', 'fx.cost': '{amt}を使った',
        'fx.ab.INT': '知力', 'fx.ab.CHA': '魅力', 'fx.ab.AGI': '敏捷さ', 'fx.ab.STR': '体力', 'fx.ab.PER': '観察力',
        'trait.kind': '優しい', 'trait.brave': '勇敢', 'trait.studious': '勉強熱心', 'trait.sociable': '社交的', 'trait.careful': '慎重', 'trait.ambitious': '野心的',
        'life.noTraits': '選択が性格を形作ります。', 'life.traitPts': 'これまで{count}回の選択', 'life.rep': '町での評判 {n}', 'life.closest': '親しい人：{names}', 'life.susp': '疑い {n}',
        'act.CONFESS': '{other}に浮気を打ち明ける', 'cmd.CONFESS.stayed': '{other}に浮気を打ち明けた。相手は残ったが、信頼の回復には時間がかかる。', 'cmd.CONFESS.left': '{other}に浮気を打ち明け、相手は去っていった。',
        'cmd.CONFESS.no_affair': '打ち明けることはありません。', 'cmd.CONFESS.no_partner': 'パートナーがいません。', 'cmd.CONFESS.mature_off': '大人向けのストーリーは無効になっています。'},
 'ko': {'evt.choseRes': '{result}{fx}', 'fx.list0': '', 'fx.skill': '운동 실력 {n}', 'fx.form': '컨디션 {n}', 'fx.fame': '인지도 {n}', 'fx.injury': '부상, {count}주 휴식', 'fx.happy': '행복 {n}', 'fx.stress': '스트레스 {n}', 'fx.energy': '기운 {n}', 'fx.rep': '평판 {n}', 'fx.susp': '의심 {n}',
        'fx.their.happy': '{name}의 행복 {n}', 'fx.their.stress': '{name}의 스트레스 {n}', 'fx.grow': '{ability} 성장', 'fx.trait': '{trait} +1', 'fx.traitUp': '{trait} 레벨 업!', 'fx.bond': '{name}와의 친밀도 {n}', 'fx.time': '{count}시간', 'fx.cost': '{amt} 지출',
        'fx.ab.INT': '지능', 'fx.ab.CHA': '매력', 'fx.ab.AGI': '민첩', 'fx.ab.STR': '힘', 'fx.ab.PER': '관찰력',
        'trait.kind': '다정함', 'trait.brave': '용감함', 'trait.studious': '성실함', 'trait.sociable': '사교적', 'trait.careful': '신중함', 'trait.ambitious': '야심',
        'life.noTraits': '선택이 성격을 만들어 갑니다.', 'life.traitPts': '지금까지 {count}번의 선택', 'life.rep': '마을 평판 {n}', 'life.closest': '가까운 사람: {names}', 'life.susp': '의심 {n}',
        'act.CONFESS': '{other}에게 외도를 털어놓기', 'cmd.CONFESS.stayed': '{other}에게 외도를 털어놓았다. 상대는 남았지만 신뢰를 되찾는 데는 시간이 걸린다.', 'cmd.CONFESS.left': '{other}에게 외도를 털어놓았고, 상대는 떠났다.',
        'cmd.CONFESS.no_affair': '털어놓을 일이 없습니다.', 'cmd.CONFESS.no_partner': '파트너가 없습니다.', 'cmd.CONFESS.mature_off': '성인용 이야기가 꺼져 있습니다.'},
 'es': {'evt.choseRes': '{result}{fx}', 'fx.list0': '', 'fx.skill': 'habilidad deportiva {n}', 'fx.form': 'forma {n}', 'fx.fame': 'fama {n}', 'fx.injury': 'lesión, {count} sem. de baja', 'fx.happy': 'felicidad {n}', 'fx.stress': 'estrés {n}', 'fx.energy': 'energía {n}', 'fx.rep': 'reputación {n}', 'fx.susp': 'sospecha {n}',
        'fx.their.happy': 'felicidad de {name} {n}', 'fx.their.stress': 'estrés de {name} {n}', 'fx.grow': 'crece tu {ability}', 'fx.trait': '{trait} +1', 'fx.traitUp': '¡{trait} sube de nivel!', 'fx.bond': 'cercanía con {name} {n}', 'fx.time': '{count} h', 'fx.cost': 'gastaste {amt}',
        'fx.ab.INT': 'inteligencia', 'fx.ab.CHA': 'carisma', 'fx.ab.AGI': 'agilidad', 'fx.ab.STR': 'fuerza', 'fx.ab.PER': 'percepción',
        'trait.kind': 'Amable', 'trait.brave': 'Valiente', 'trait.studious': 'Estudioso', 'trait.sociable': 'Sociable', 'trait.careful': 'Prudente', 'trait.ambitious': 'Ambicioso',
        'life.noTraits': 'Tus decisiones irán formando tu carácter.', 'life.traitPts': '{count} decisiones hasta ahora', 'life.rep': 'Reputación en el pueblo {n}', 'life.closest': 'más cercanos: {names}', 'life.susp': 'sospecha {n}',
        'act.CONFESS': 'Contarle a {other} la aventura', 'cmd.CONFESS.stayed': 'Le contaste a {other} la aventura. Se quedó, pero recuperar la confianza llevará tiempo.', 'cmd.CONFESS.left': 'Le contaste a {other} la aventura y te dejó.',
        'cmd.CONFESS.no_affair': 'No hay nada que confesar.', 'cmd.CONFESS.no_partner': 'No tienes pareja.', 'cmd.CONFESS.mature_off': 'Las historias para adultos están desactivadas.'},
}
# Talent moments (TA-xxx): skill in your talent and how known you are.
FXW["en"].update({'fx.tskill': "{field} skill {n}", 'fx.tfame': "fame {n}"})
FXW["zh-Hans"].update({'fx.tskill': "{field}技能 {n}", 'fx.tfame': "名气 {n}"})
FXW["ja"].update({'fx.tskill': "{field}の技術 {n}", 'fx.tfame': "知名度 {n}"})
FXW["ko"].update({'fx.tskill': "{field} 실력 {n}", 'fx.tfame': "인지도 {n}"})
FXW["es"].update({'fx.tskill': "habilidad en {field} {n}", 'fx.tfame': "fama {n}"})
# Feud moments (FA-xxx): the words for a feud or an alliance that changed or ended.
FXW["en"].update({'fx.feud': "feud with {name} {n}", 'fx.ally': "alliance with {name} {n}", 'fx.end.feud': "the quarrel with {name} is over", 'fx.end.ally': "the alliance with {name} faded"})
FXW["zh-Hans"].update({'fx.feud': "与{name}的积怨 {n}", 'fx.ally': "与{name}的同盟 {n}", 'fx.end.feud': "与{name}的争执结束了", 'fx.end.ally': "与{name}的同盟淡了"})
FXW["ja"].update({'fx.feud': "{name}との確執 {n}", 'fx.ally': "{name}との同盟 {n}", 'fx.end.feud': "{name}との争いが終わった", 'fx.end.ally': "{name}との同盟が自然に消えた"})
FXW["ko"].update({'fx.feud': "{name}와의 앙금 {n}", 'fx.ally': "{name}와의 동맹 {n}", 'fx.end.feud': "{name}와의 다툼이 끝났다", 'fx.end.ally': "{name}와의 동맹이 멀어졌다"})
FXW["es"].update({'fx.feud': "enemistad con {name} {n}", 'fx.ally': "alianza con {name} {n}", 'fx.end.feud': "se acabó la disputa con {name}", 'fx.end.ally': "la alianza con {name} se enfrió"})
# {sport} in a sport moment: the sport's own name in each language (in lowercase where a language writes it so).
for l in LANGS:
    src = open(f'js/i18n/{l}.js', encoding='utf-8').read()
    for sid in ['football', 'basketball', 'badminton', 'tennis', 'pingpong', 'swimming', 'sprint', 'marathon']:
        m = re.search(r'"sport\.' + sid + r'": "([^"]*)"', src)
        if not m: problems.append(f'{l}: no name for sport {sid}'); continue
        FXW[l][f'sport.lc.{sid}'] = m.group(1).lower() if l in ('en', 'es') else m.group(1)
if problems: print(problems); sys.exit(1)
SEP = {'en': (' (', ', ', ')'), 'zh-Hans': ('（', '，', '）'), 'ja': ('（', '、', '）'), 'ko': (' (', ', ', ')'), 'es': (' (', ', ', ')')}
for l, (o, s_, c) in SEP.items():
    for n in range(1, 9): FXW[l][f'fx.list{n}'] = o + s_.join('{' + 'abcdefgh'[i] + '}' for i in range(n)) + c

def js(o): return json.dumps(o, ensure_ascii=False, separators=(',', ':'))
HEAD = '// Made by tools/events-import.py from ChatGPT\'s life moments (Nov 2026). Do not edit by hand.\n'
open('js/sim/player-moments-data.js', 'w', encoding='utf-8', newline='\n').write(
    HEAD + '(function (LES) {\n  const Pl = LES.Player;\n'
    f'  Pl.MOMENT_FX = {js(moments)};\n  Pl.CALLBACKS = {js(callbacks)};\n  Pl.NEW_MOMENTS = {js(fresh)};\n'
    '})(globalThis.LES = globalThis.LES || {});\n')
for l in LANGS:
    d = dict(texts[l]); d.update(FXW[l])
    body = ',\n'.join(f'  {js(k)}: {js(v)}' for k, v in d.items())
    open(f'js/i18n/{l}-moments.js', 'w', encoding='utf-8', newline='\n').write(HEAD + f"LES.I18n.add('{l}', {{\n{body},\n}});\n")
print('written:', {l: len(texts[l]) for l in LANGS})
