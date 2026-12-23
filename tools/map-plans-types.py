# The plans of the capital, industrial, university, resort and farming towns, first laid out by tools/plan-quarters.py from the idea of
# each town (its quarters). The letters can be changed by hand here, like tools/map-plans.py; then run tools/draw-maps.py.
PLANS['capital-kampung'] = dict(who='up to 60 founders', W=168, river=(4, [(0, 69), (17, 64), (36, 69), (53, 72), (70, 67), (85, 63)]), trunk=1, centre=(85, 42), bridges=[3],
    idea="""The idea: a seat of government laid out on the east bank. The station road crosses the river to the square with the town hall;
offices, banks and malls stand round it, and a chain of lakes and parks makes a green axis through the middle. Condos and the
bungalow hills lie behind the towers, the old shophouse town and the flats across the water in the west, and the few factories
stay in one corner.""",
    westH=[14, 13, 14, 13, 14], eastH=[13, 14, 13, 14, 13],
    west=['AmT', 'fK', 'SPH', 'GQF', 'WIR'],
    east=['MkP/Bm', 'OY/HYZ', 'gQ/DC', 'jO/SJ', 'Mk/VEU'])

PLANS['capital-pekan'] = dict(who='60 to 250 founders', W=186, river=(5, [(0, 77), (23, 71), (49, 77), (72, 80), (95, 74), (116, 70)]), trunk=3, centre=(94, 58), bridges=[1, 5],
    idea="""The idea: a seat of government laid out on the east bank. The station road crosses the river to the square with the town hall;
offices, banks and malls stand round it, and a chain of lakes and parks makes a green axis through the middle. Condos and the
bungalow hills lie behind the towers, the old shophouse town and the flats across the water in the west, and the few factories
stay in one corner.""",
    westH=[14, 13, 14, 13, 14, 13, 14], eastH=[13, 14, 13, 14, 13, 14, 13],
    west=['mKK', 'AfT', 'GTP', 'FLS', 'PD/RQ', 'FIJ', 'WIW'],
    east=['LQk/Pm', 'OH/YC/BZ', 'Mg/YHD', 'OLQ/JC', 'Mj/OVS', 'OS/CE/FT', 'VkL/Uf'])

PLANS['capital-bandar'] = dict(who='250 to 700 founders', W=272, river=(6, [(0, 98), (26, 109), (56, 122), (85, 114), (118, 101), (147, 114)]), trunk=3, centre=(138, 74), bridges=[1, 5, 7],
    idea="""The idea: a seat of government laid out on the east bank. The station road crosses the river to the square with the town hall;
offices, banks and malls stand round it, and a chain of lakes and parks makes a green axis through the middle. Condos and the
bungalow hills lie behind the towers, the old shophouse town and the flats across the water in the west, and the few factories
stay in one corner.""",
    westH=[14, 13, 14, 13, 14, 13, 14, 13, 14], eastH=[13, 14, 13, 14, 13, 14, 13, 14, 13],
    west=['WI/IWF', 'IW/IWP', 'FRF/LF', 'DQ/FkM', 'GL/TF/SO', 'TSP/QL', 'PT/JD', 'fK/TKT', 'KAm/KK'],
    east=['QDJ/SF/TF/Ff', 'Lk/VTP/UQC', 'Sj/OSC/LET', 'HLH/EV/CYT', 'MM/VOQ/DJC', 'gS/OHV/TZ', 'OOY/YC/SC/BL', 'Lk/PLQ/DCB', 'kJ/Bm/Bm'])

PLANS['capital-bandaraya'] = dict(who='700 to 2,000 founders', W=380, river=(8, [(0, 160), (42, 141), (88, 160), (130, 171), (171, 152), (209, 137)]), trunk=5, centre=(193, 104), bridges=[1, 3, 7, 9], eastAve=[(281, 3, 1, 12)],
    idea="""The idea: a seat of government laid out on the east bank. The station road crosses the river to the square with the town hall;
offices, banks and malls stand round it, and a chain of lakes and parks makes a green axis through the middle. Condos and the
bungalow hills lie behind the towers, the old shophouse town and the flats across the water in the west, and the few factories
stay in one corner.""",
    westH=[14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14], eastH=[13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13],
    west=['mf/mKf/TKK', 'fm/Kmm/KT', 'KfA/KK/JD', 'ff/KKA/PQ', 'TL/TTS/TLP', 'TPT/JD/QT', 'GF/TFL/PS/Og', 'LF/TFS/FL/OOV', 'DFQ/LP/TJ/DQ', 'FF/PFS/QL', 'WW/RIF/RF/LF', 'IIW/II/PWF', 'WI/IWI/WW'],
    east=['LQB/mm/mm', 'kk/Pk/kL|CBm/Bm', 'LQ/DJ/kS|CB/BC/BB', 'POk/YM/OC|YL/QDJ', 'Ok/MH/VY|YCB/TCZ', 'ML/DH/MV|SC/TY/LC', 'MQO/JH|ME/ST/CT', 'OS/HOV|TSC/LCC', 'Hj/OLC|JE/TQD', 'jkV/SQ|ST/SJT', 'kS/TP/DV|CFL/UTF', 'kV/kL/FE|CU/TC/FE', 'JDP/kQS|FT/Fff'])

PLANS['capital-metropolis'] = dict(who='more than 2,000 founders', W=516, river=(10, [(0, 186), (57, 206), (120, 232), (184, 217), (254, 191), (317, 217)]), trunk=9, centre=(262, 158), bridges=[1, 5, 7, 11, 13, 17], westAve=[(90, 3, 1, 19)], eastAve=[(337, 3, 1, 19), (424, 3, 1, 19)],
    idea="""The idea: a seat of government laid out on the east bank. The station road crosses the river to the square with the town hall;
offices, banks and malls stand round it, and a chain of lakes and parks makes a green axis through the middle. Condos and the
bungalow hills lie behind the towers, the old shophouse town and the flats across the water in the west, and the few factories
stay in one corner.""",
    westH=[14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13], eastH=[13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14],
    west=['WI/IWI/WI/WIW', 'WW/IWF|WI/WWI', 'WII/WI|II/FW/FL', 'II/WWI|DQF/FPL', 'FW/FF/IR|RP/FFJ/FD', 'RPF/FL|RP/SLF/QL', 'FJ/FD|QFL/FS/PFL', 'FQ/FL|FT/FSP/OLQ', 'FF/TF|FJ/DFQ/MHj', 'LG/TP|TSP/TS/LOM', 'JD/QFT|FL/FST/QL', 'TT/LT|PQ/TL/JD', 'fT/TPT|JDT/TSP', 'fT/fKT|LT/ST/PT', 'fK/AK|QT/PQL', 'KK/fKT|KKL/DT', 'Km/Am|KK/TJL', 'fKK/TK|KA/PKP', 'mm/fm|AKK/TKT', 'mf/mK|AA/KK/KK'],
    east=['JLk/QP/SFF/fFf', 'DQ/kLS/Vk|TFL/CCF|UF/TFf', 'kk/QS/DJ|FS/FF/ST|DCT/CTF', 'kVS/kLT|PV/UTE|CJ/UFE', 'Vj/kP/VC|ETV/LC|QT/FLT', 'DJ/VOS|SE/JSC|CUT/CT', 'jMH/OV|TC/DC/TC|SE/TLC', 'HS/MOO|LOQ/TS|VT/ETT', 'VO/HVO|MS/MY/HC|CDC/JZ', 'MLD/JS|HV/OEV|LQ/TLC', 'gM/QOH|TOY/ST|ST/CT/CC', 'MO/HO/VM|SC/OC/CY|CCL/TQ', 'OkV/MHY|OL/YQS|TJ/TZ', 'OL/OQ/PS|VOY/CD|CC/BC/CL', 'LP/kk/Dk|JC/SYY|BLB/ZB', 'JDQ/LkP|SY/CLQ|DJ/CBB', 'Lk/kPk/Qk|LCB/CL|BB/mB', 'DJP|BC|BBm/Bm', 'LQ/kL|Q|BB/mBm', 'D|B|mm/mm'])

PLANS['industrial-kampung'] = dict(who='up to 60 founders', W=168, river=(4, [(0, 96), (21, 101), (42, 105), (64, 101), (85, 107)]), trunk=1, centre=(72, 39), bridges=[3],
    idea="""The idea: a town that works. The railway and the main road serve one long belt of factories and works in the south, on both
banks. A green belt of woods, lakes and playing fields keeps it away from the homes: rows of terraces and workers' flats in the
north-west, each with its food courts and shops, the old centre by the bridge, and a small hill of bungalows upwind in the
north-east.""",
    westH=[14, 13, 14, 13, 14], eastH=[13, 14, 13, 14, 13],
    west=['AK/STD', 'HO/PY', 'PFM/SQE', 'GR/gfV', 'IQ/IIk'],
    east=['Cmm', 'ZB', 'JU', 'kj', 'WW'])

PLANS['industrial-pekan'] = dict(who='60 to 250 founders', W=194, river=(5, [(0, 111), (29, 116), (58, 121), (87, 116), (116, 123)]), trunk=3, centre=(83, 53), bridges=[1, 5],
    idea="""The idea: a town that works. The railway and the main road serve one long belt of factories and works in the south, on both
banks. A green belt of woods, lakes and playing fields keeps it away from the homes: rows of terraces and workers' flats in the
north-west, each with its food courts and shops, the old centre by the bridge, and a small hill of bungalows upwind in the
north-east.""",
    westH=[14, 13, 14, 13, 14, 13, 14], eastH=[13, 14, 13, 14, 13, 14, 13],
    west=['AK/KPQ', 'ST/LPD', 'TPg/HOY', 'GF/MS/OL', 'FR/SV/Df', 'JQL/Ik', 'II/WII'],
    east=['Cmm', 'CZB', 'ETU', 'CQJ', 'Vfj', 'LWk', 'WWF'])

PLANS['industrial-bandar'] = dict(who='250 to 700 founders', W=264, river=(6, [(0, 174), (37, 158), (74, 169), (110, 158), (147, 145)]), trunk=3, centre=(113, 79), bridges=[1, 5, 7],
    idea="""The idea: a town that works. The railway and the main road serve one long belt of factories and works in the south, on both
banks. A green belt of woods, lakes and playing fields keeps it away from the homes: rows of terraces and workers' flats in the
north-west, each with its food courts and shops, the old centre by the bridge, and a small hill of bungalows upwind in the
north-east.""",
    westH=[14, 13, 14, 13, 14, 13, 14, 13, 14], eastH=[13, 14, 13, 14, 13, 14, 13, 14, 13],
    west=['II/III', 'II/LII/QJW', 'kFI/kf/LPV', 'GQ/RLP/SDH', 'Fg/VSH/LV/QV', 'FTF/FS/DMM/OEC', 'TS/QLT/OP/SO', 'TS/PDJ/TDP', 'KAS/KK/TKL'],
    east=['WW/QW', 'WW/WW', 'kL/kFf', 'JT/Fj', 'FC/ECU', 'YC/TTL', 'TLC/QZ', 'CJ/CBB', 'Dm/mBm'])

PLANS['industrial-bandaraya'] = dict(who='700 to 2,000 founders', W=392, river=(8, [(0, 216), (52, 235), (104, 251), (157, 235), (209, 259)]), trunk=5, centre=(167, 96), bridges=[1, 3, 7, 9], westAve=[(106, 3, 1, 12)],
    idea="""The idea: a town that works. The railway and the main road serve one long belt of factories and works in the south, on both
banks. A green belt of woods, lakes and playing fields keeps it away from the homes: rows of terraces and workers' flats in the
north-west, each with its food courts and shops, the old centre by the bridge, and a small hill of bungalows upwind in the
north-east.""",
    westH=[14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14], eastH=[13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13],
    west=['KK/AKK/TK/KLK/Km', 'KA/TSP|SJ/QTD', 'TST/DST|LP/TD/QP', 'SP/TS/TF|TTP/LJM', 'TF/SL/DF|MH/DYH/TY', 'TFP/TD|OM/SMS/POS', 'FJ/QLS|DgO/OV/LQ', 'FG/RFF/FF|PF/SVO/VJ', 'LRD/Lk|QL/SDV/VS', 'fk/QPf|fJf/kPk', 'II/kkI|kk/IL/fI', 'IIL/II|II/JQ/II', 'III|IIW/II/LQ'],
    east=['mmB/mm/mmm', 'Qm/BBm/BBm', 'TL/DCC/BC/CB', 'CCT/CC/JTZ', 'CC/ELT/QCC', 'TC/PEF/UL', 'HVC/TE/UF', 'EF/TLF/jj', 'Vf/kfF/fQ', 'LQJ/kF/kk', 'WW/LW/JW', 'WW/WW/WW', 'WWW/WW'])

PLANS['industrial-metropolis'] = dict(who='more than 2,000 founders', W=552, river=(10, [(0, 364), (79, 331), (158, 353), (238, 331), (317, 304)]), trunk=9, centre=(236, 171), bridges=[1, 5, 7, 11, 13, 17], westAve=[(101, 3, 1, 19), (198, 3, 1, 19)], eastAve=[(464, 3, 1, 19)],
    idea="""The idea: a town that works. The railway and the main road serve one long belt of factories and works in the south, on both
banks. A green belt of woods, lakes and playing fields keeps it away from the homes: rows of terraces and workers' flats in the
north-west, each with its food courts and shops, the old centre by the bridge, and a small hill of bungalows upwind in the
north-east.""",
    westH=[14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13], eastH=[13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14],
    west=['WI/ILI/IQ/IIW/II/WII/II', 'II/II|IL/III|IJI/IJ/II', 'III/II|IQ/III|LI/QIL/IW', 'Wk/LI|FIk/LI|QI/ILQ/IV', 'Fk/Qfk|kf/DFk|Jfk/LfL', 'Jk/Pf|Rk/QPS|fk/PL/JD', 'FR/RL/RF|fFL/kD|VV/SVM/VV', 'DL/GFF|FQ/SLP|SOS/LQ/VV', 'FFD/FLF|JF/SFD|OV/VJO/VS', 'JQ/FT|FFP/Fg|OS/MPH/VHE', 'FL/TPF|TL/SSQ|LMV/OV/MTO', 'TDJ/FT|QF/FJP|HO/SDS/LHY', 'TS/PST|PDF/TT|SM/OOP/MQC', 'TQ/TPS|LS/TTS|OHS/MH/TJ', 'SST/DS|DS/TSP|LD/TL/PD', 'KK/AFK|TLS/QD|TQ/DL/YP', 'KT/AKT|JT/SP|TTL/PDQ', 'KKS/KK|KT/SPT|DL/TJT', 'KA/AK|ADK/ST|TP/QDL', 'KK/TKK|KK/KK|PL'],
    east=['WWW/WW/WWW', 'WW/LW|WWW', 'WW/WW|WWW', 'QWW/QW|JWW', 'kL/kWf|LWW', 'kk/Jfk|Lfk', 'LFQ/TFL|kf/jF', 'VV/EFT|QF/jj', 'PT/FFE|FF/JL', 'LCT/EC|TU/FF', 'EQ/ECF|TL/FQ', 'TC/CJC|CC/FCU', 'ECP/TT|UT/UL', 'TL/CT/CC|TC/LZ', 'TY/CD/CQ|CJ/BB', 'CTD/CT/TC|BZ/BB', 'CL/CCC/CCC|BB/mB', 'JP/CCL/CC|BB/mm', 'mmQ/mC/BB|Bm/mB', 'mm/Bmm/mm|Bm/mB'])

PLANS['university-kampung'] = dict(who='up to 60 founders', W=172, river=(4, [(0, 65), (19, 62), (38, 56), (58, 53), (72, 58), (85, 64)]), trunk=1, centre=(49, 42), bridges=[3],
    idea="""The idea: a town round its campus. The lecture halls, colleges and libraries stand together on the east bank between lakes and
parks, with a road of tech offices leading away from them. Students' flats, food courts, cheap shops and night life make a ring
round the campus; the old town with the station keeps the west bank. Quiet terraces, condos and bungalows lie further out, farms
and the few works at the far edges.""",
    westH=[14, 13, 14, 13, 14], eastH=[13, 14, 13, 14, 13],
    west=['AK', 'O', 'Rg', 'GQ', 'WI'],
    east=['kmZ/Bm', 'YU/EF/HT', 'UM/HS/QD', 'PEk/PJ', 'SV/fCj'])

PLANS['university-pekan'] = dict(who='60 to 250 founders', W=186, river=(5, [(0, 70), (26, 67), (52, 61), (79, 58), (99, 63), (116, 69)]), trunk=3, centre=(53, 58), bridges=[1, 5],
    idea="""The idea: a town round its campus. The lecture halls, colleges and libraries stand together on the east bank between lakes and
parks, with a road of tech offices leading away from them. Students' flats, food courts, cheap shops and night life make a ring
round the campus; the old town with the station keeps the west bank. Quiet terraces, condos and bungalows lie further out, farms
and the few works at the far edges.""",
    westH=[14, 13, 14, 13, 14, 13, 14], eastH=[13, 14, 13, 14, 13, 14, 13],
    west=['AKK', 'fTO', 'Pg', 'O', 'GP', 'IIR', 'WW'],
    east=['LQm/Bm', 'YD/Sk/TZ', 'FU/EFT/HC', 'UHD/QSJ', 'DE/MkL/PC', 'JQ/LV/SV', 'TFL/Cfj'])

PLANS['university-bandar'] = dict(who='250 to 700 founders', W=276, river=(6, [(0, 108), (22, 94), (47, 80), (81, 88), (115, 102), (147, 110)]), trunk=3, centre=(79, 74), bridges=[1, 5, 7],
    idea="""The idea: a town round its campus. The lecture halls, colleges and libraries stand together on the east bank between lakes and
parks, with a road of tech offices leading away from them. Students' flats, food courts, cheap shops and night life make a ring
round the campus; the old town with the station keeps the west bank. Quiet terraces, condos and bungalows lie further out, farms
and the few works at the far edges.""",
    westH=[14, 13, 14, 13, 14, 13, 14, 13, 14], eastH=[13, 14, 13, 14, 13, 14, 13, 14, 13],
    west=['WW/IW', 'II/TI', 'QTR', 'TL', 'GPg', 'TO/MO', 'PJ/FQ', 'fK/KY', 'KAT/KK'],
    east=['VLQ/JF/Qfj', 'WL/FDS/FS/LCC', 'TP/VVk/EF/DCC', 'OSD/Sk/MVP/HCC', 'LE/DQH/JS/HT', 'YL/PDE/US/FUC', 'kFE/kD/LS/LZ', 'FD/FQT/JT/BB', 'Lm/mBT/Bm'])

PLANS['university-bandaraya'] = dict(who='700 to 2,000 founders', W=368, river=(8, [(0, 147), (46, 136), (94, 118), (142, 107), (178, 125), (209, 144)]), trunk=5, centre=(106, 104), bridges=[1, 3, 7, 9], eastAve=[(263, 3, 1, 12)],
    idea="""The idea: a town round its campus. The lecture halls, colleges and libraries stand together on the east bank between lakes and
parks, with a road of tech offices leading away from them. Students' flats, food courts, cheap shops and night life make a ring
round the campus; the old town with the station keeps the west bank. Quiet terraces, condos and bungalows lie further out, farms
and the few works at the far edges.""",
    westH=[14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14], eastH=[13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13],
    west=['KK/TKK/KK', 'Kf/AKA/KJ', 'fKT/TF/QLF', 'fT/TPY/PD', 'TL/TOY/OY', 'PJQ/LO', 'TP/OgO', 'LG/SSV', 'QPL/TMT', 'TR/TR/TP', 'WW/II/LT', 'IIW/IPW', 'WI/WIW/WI'],
    east=['mmQ/mm/Tmm/Bm/mm', 'LF/DF/LD|BTB/mBm', 'ES/QJ/kS|FT/BT/BB', 'FkL/UD/Fk|FQ/TJ/TB', 'kE/PSk/Fk|ETD/LTZ', 'DM/EFU/UEH|SH/CT/CL', 'SEL/UQ/DJ|HC/THC/CC', 'VM/Dkk/VPE|SDH/CS/CC', 'DQ/SLF/kS/kF|DS/FL/CQ', 'JFk/PV/EkF|QJ/CC/JC', 'VD/FMV/SLP|CFC/LC', 'QV/LFD/SF|jj', 'JfL/Qf|fff'])

PLANS['university-metropolis'] = dict(who='more than 2,000 founders', W=476, river=(10, [(0, 186), (48, 162), (101, 138), (174, 152), (247, 176), (317, 190)]), trunk=9, centre=(137, 158), bridges=[1, 5, 7, 11, 13, 17], eastAve=[(296, 3, 1, 19), (383, 3, 1, 19)],
    idea="""The idea: a town round its campus. The lecture halls, colleges and libraries stand together on the east bank between lakes and
parks, with a road of tech offices leading away from them. Students' flats, food courts, cheap shops and night life make a ring
round the campus; the old town with the station keeps the west bank. Quiet terraces, condos and bungalows lie further out, farms
and the few works at the far edges.""",
    westH=[14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13], eastH=[13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14],
    west=['WW/IWI/WI/WWI', 'WI/WWI/IW/WW', 'IWI/IW/WI/WL', 'II/WII/TI/IT', 'TP/QTP/TLT', 'PTT/RT/LTT', 'RR/TRP/QSV', 'QL/JTL/PV', 'LGP/TM/OSD', 'PJ/Og/QL', 'JQ/TLS/OMV', 'TTO/OS/OLD', 'LT/POQ/OY/OM', 'TP/JTY/TO/PY', 'TfT/LP/YF/DL', 'Tf/KTQ/TP/TQY', 'fK/KTK/LT/JL', 'KKf/AT/KKT/KP', 'KK/AKK/AA/KKK', 'KA/KKA/KK/KKK'],
    east=['LFV/JQ/LPL/Ff/Qff/ff', 'JF/FD/FV|LJ/fL|fjj', 'TQ/DV/SV|DQ/SFF|CJC/jC', 'LMF/kJ/VF|SF/LFL|CQ/CC/LC', 'VF/VQk/FSM|PDV/SD|SF/CC/CC', 'VS/kFD/Lkk|FF/PQJ|FCF/LCC', 'PDP/kE/VDk|VS/ELS|FC/CJ/CC', 'VE/MSk/FE/FP|kED/ED|SD/CC/QC', 'SD/PVU/LUQ|US/HPH|CLC/CLC', 'LSE/MU/SDE|HH/TSH|CT/SH/CC', 'JQ/DFE/UJ|PSL/HD|CL/CH/CC', 'YF/DEU/kL|FE/DFQ|HCC/QZ', 'FPU/kE/QD|Jk/TJ|CT/CT/CT', 'FS/kUE/FS|kkL/ST|LT/TZL', 'FL/SD/kk|FS/FD/FT|TBZ/BT', 'DQL/kFE|TF/SQF|TB/BTB', 'FJ/FF/SD|FTT/BJ|BB/TBB', 'FL/DQJ|FL/DLB|BTB/Bm', 'LQm/FL|Tm/QTT|Bm/mBm', 'mm/mm|mm/Tm|Bm/Bmm'])

PLANS['resort-kampung'] = dict(who='up to 60 founders', W=180, river=(9, [(0, 119), (17, 110), (34, 103), (51, 104), (68, 112), (85, 119)]), trunk=1, centre=(70, 39), bridges=[3],
    idea="""The idea: a holiday town on a broad water. The promenade follows both banks: restaurants, lounges and spas, cinemas and bowling,
food courts and parks look onto the river from north to south, with the malls by the middle bridge. Behind them stand the condos
and the villas on the eastern hills with the golf club; the people who work here live in terraces, flats and kampungs in the west,
near the station.""",
    westH=[14, 13, 14, 13, 14], eastH=[13, 14, 13, 14, 13],
    west=['AK/MV/Qk', 'Tg/OS', 'GHP/DY', 'jR/QF/EY', 'Wf/IUP'],
    east=['Bm', 'DZ', 'PSC', 'VJ', 'km'])

PLANS['resort-pekan'] = dict(who='60 to 250 founders', W=206, river=(11, [(0, 136), (23, 126), (46, 117), (70, 119), (93, 129), (116, 136)]), trunk=3, centre=(80, 53), bridges=[1, 5],
    idea="""The idea: a holiday town on a broad water. The promenade follows both banks: restaurants, lounges and spas, cinemas and bowling,
food courts and parks look onto the river from north to south, with the malls by the middle bridge. Behind them stand the condos
and the villas on the eastern hills with the golf club; the people who work here live in terraces, flats and kampungs in the west,
near the station.""",
    westH=[14, 13, 14, 13, 14, 13, 14], eastH=[13, 14, 13, 14, 13, 14, 13],
    west=['KT/PL/QV', 'AK/FFO/VM', 'GTH/OSP', 'Tg/DYQ', 'RQ/FL/SY', 'JED/PCV', 'Wf/Wj/IU'],
    east=['kf', 'Bm', 'VDZ', 'LJC', 'PCS', 'PL', 'km'])

PLANS['resort-bandar'] = dict(who='250 to 700 founders', W=268, river=(13, [(0, 188), (29, 172), (59, 150), (88, 147), (118, 166), (147, 188)]), trunk=3, centre=(104, 79), bridges=[1, 5, 7],
    idea="""The idea: a holiday town on a broad water. The promenade follows both banks: restaurants, lounges and spas, cinemas and bowling,
food courts and parks look onto the river from north to south, with the malls by the middle bridge. Behind them stand the condos
and the villas on the eastern hills with the golf club; the people who work here live in terraces, flats and kampungs in the west,
near the station.""",
    westH=[14, 13, 14, 13, 14, 13, 14, 13, 14], eastH=[13, 14, 13, 14, 13, 14, 13, 14, 13],
    west=['WW/fII/WW/ULk', 'jF/DCP/YQ/JV', 'FFE/FF/EFS/LL', 'QT/LRF/SOV', 'GT/TgS/DPY', 'TFT/OH/LO/MM', 'TJ/QSH/DPY', 'TK/TTS/DP/YV', 'KAm/KK/TL/kL'],
    east=['kCm', 'PDQ', 'VV/LC', 'VPC/DS', 'QJ/VBZ', 'DS/DC/CL', 'PV/QB', 'PJB', 'kfm'])

PLANS['resort-bandaraya'] = dict(who='700 to 2,000 founders', W=384, river=(18, [(0, 269), (42, 238), (84, 211), (125, 215), (167, 246), (209, 269)]), trunk=5, centre=(149, 96), bridges=[1, 3, 7, 9], westAve=[(103, 3, 1, 12)],
    idea="""The idea: a holiday town on a broad water. The promenade follows both banks: restaurants, lounges and spas, cinemas and bowling,
food courts and parks look onto the river from north to south, with the malls by the middle bridge. Behind them stand the condos
and the villas on the eastern hills with the golf club; the people who work here live in terraces, flats and kampungs in the west,
near the station.""",
    westH=[14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14], eastH=[13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13],
    west=['mm/KKL/KK/kkV/kQ', 'KK/AK/KT|TJ/DP/VL', 'KTA/TTT|QL/SDP/VJ', 'TT/LT/TT|OSQ/PY/MY', 'TT/QT/OT|TO/HS/LD', 'GJF/TL|HS/OD/PY', 'LT/FT/FT|gHS/DYM', 'FR/LRF/TF|OS/LM/PS', 'FQF/FT/FE|SF/JQ/DY', 'jj/FF/EF|FSP/VP/YV', 'ff/WW/FW|FE/FSL/CDP', 'fII/WIW|LU/EQD/CVL', 'Wf/WIW|UJC/kP/kQ'],
    east=['ff/mf', 'kk/fBm', 'Pk/km/Bm', 'VPJ/BC/BB', 'VL/DPS/QCB', 'VP/DDC/CB/LZ', 'MLQ/JV/PDC', 'LV/DVS/LCQ', 'QV/PSC/CJC', 'VJP/DSC', 'DCL', 'Pk/kmk', 'mCm/mm'])

PLANS['resort-metropolis'] = dict(who='more than 2,000 founders', W=512, river=(22, [(0, 358), (63, 328), (127, 287), (190, 282), (254, 317), (317, 358)]), trunk=9, centre=(198, 171), bridges=[1, 5, 7, 11, 13, 17], westAve=[(93, 3, 1, 19), (184, 3, 1, 19)],
    idea="""The idea: a holiday town on a broad water. The promenade follows both banks: restaurants, lounges and spas, cinemas and bowling,
food courts and parks look onto the river from north to south, with the malls by the middle bridge. Behind them stand the condos
and the villas on the eastern hills with the golf club; the people who work here live in terraces, flats and kampungs in the west,
near the station.""",
    westH=[14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13], eastH=[13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14],
    west=['WW/IWW/fW/IfW/WI/WIW/WI/WIW', 'IW/WFW|WF/WF/FF|kDQ/Ck/Pk/LV', 'ffF/ff|IQ/ULU|EE/LCC/LC/VP', 'FI/jjL|UFU/LF|FJ/SCJ/CDY', 'jF/JFE|FE/FE/FF|SQD/PP/SP', 'FFT/FQF|EL/EFS|FD/LSD/VY', 'QT/LRF|FTT/FFS|SD/PQJ', 'FR/FT/RT|QT/LOO|SYM/DYV', 'FTF/TFT|FT/JHS|DP/PSY', 'TF/FRT|FOF/FSD|PS/DVY', 'JT/QFT|FT/OgH|QOL/DY', 'LGT/TL|LT/OOS|JS/MYD', 'TL/TTT|QTT/HS|DO/PPY', 'TT/JTF|TT/HTO|HPS/DY', 'TTK/QT|LT/TOT|HS/LS/MP', 'KK/AKT|TTL/TT|SQ/MDY/DV', 'KK/AKT|LT/JQ|DSP/VV/PL', 'mKK/TK|KK/TTT|LJ/PDL/YQ', 'Am/AK|KKT/KT|SQ/PkV/LJ', 'mK/KK|KA/KK|Lkk/Vk/kP'],
    east=['km', 'Pk/mm/mm', 'kk/Ck/mm', 'QLP/QC/JL', 'JV/PVS/DCC', 'LQ/VVD/LP/CCC', 'VVP/DD/PSC/LZ', 'LV/VQJ/CD/SC/CC', 'LL/VVS/LP/CD/QJ', 'PJM/VP/DPD/CS/CL', 'ML/QVV/SV/CCL/CCQ', 'ML/VLP/VD/QDC/BZ', 'QVP/DP/SJC/CBL', 'JV/LPC/DC/CB/LB', 'VV/DSQ/CB/ZBB', 'VLV/PD/JC/BB', 'PL/BBm/BBm', 'kQ/Pkk/Bm', 'kkB/Bm/Bm', 'ff/mf/ff'])

PLANS['farming-kampung'] = dict(who='up to 60 founders', W=168, river=(4, [(0, 72), (15, 80), (31, 87), (47, 83), (64, 77), (85, 90)]), trunk=1, centre=(77, 42), bridges=[3],
    idea="""The idea: a market town among its fields. Padi and kampung houses lie all around, up and down the small river, with woods
and hills at the edges and lakes for the water. The town itself is close together where the station road meets the bridge: the
padang, two or three streets of shophouses, the food courts and the school, with a few terraces and flats behind. The rice mills
and works stand beside the railway in the west.""",
    westH=[14, 13, 14, 13, 14], eastH=[13, 14, 13, 14, 13],
    west=['mAK', 'fTk', 'GM/gF', 'IP/RS', 'WQj'],
    east=['BK/Zm', 'HO/EC', 'PQJ', 'SY/DV', 'kU'])

PLANS['farming-pekan'] = dict(who='60 to 250 founders', W=198, river=(4, [(0, 85), (21, 94), (42, 103), (64, 98), (87, 91), (116, 106)]), trunk=3, centre=(91, 58), bridges=[1, 5],
    idea="""The idea: a market town among its fields. Padi and kampung houses lie all around, up and down the small river, with woods
and hills at the edges and lakes for the water. The town itself is close together where the station road meets the bridge: the
padang, two or three streets of shophouses, the food courts and the school, with a few terraces and flats behind. The rice mills
and works stand beside the railway in the west.""",
    westH=[14, 13, 14, 13, 14, 13, 14], eastH=[13, 14, 13, 14, 13, 14, 13],
    west=['mAP', 'fK/Tk', 'GWT/SH', 'PF/Mg', 'WI/TS', 'JF/jD', 'QL/KRF'],
    east=['LQ/Am', 'PB/KZ', 'OE/QT', 'DL/JK', 'SY/TVC', 'VC/FUf', 'kL/KA'])

PLANS['farming-bandar'] = dict(who='250 to 700 founders', W=268, river=(4, [(0, 150), (37, 115), (66, 131), (94, 142), (121, 123), (147, 102)]), trunk=3, centre=(122, 74), bridges=[1, 5, 7],
    idea="""The idea: a market town among its fields. Padi and kampung houses lie all around, up and down the small river, with woods
and hills at the edges and lakes for the water. The town itself is close together where the station road meets the bridge: the
padang, two or three streets of shophouses, the food courts and the school, with a few terraces and flats behind. The rice mills
and works stand beside the railway in the west.""",
    westH=[14, 13, 14, 13, 14, 13, 14, 13, 14], eastH=[13, 14, 13, 14, 13, 14, 13, 14, 13],
    west=['AK/LP/DL', 'KI/WF/jR', 'IWI/DT/FF', 'QW/WLF', 'GT/STO/Tg', 'PTD/SM/HSO', 'fK/QLT/SH', 'KJ/PLk', 'mAK/Ak'],
    east=['JA/KA', 'Qk/FkK/Qf', 'SS/VFC/TUL', 'FSD/FM/CV/CC', 'VT/LQ/JK', 'PY/DVE/FT', 'ETC/TK/BL', 'PL/QBK/ZA', 'AK/Jmm'])

PLANS['farming-bandaraya'] = dict(who='700 to 2,000 founders', W=364, river=(6, [(0, 138), (38, 167), (75, 193), (115, 178), (157, 157), (209, 204)]), trunk=5, centre=(166, 104), bridges=[1, 3, 7, 9],
    idea="""The idea: a market town among its fields. Padi and kampung houses lie all around, up and down the small river, with woods
and hills at the edges and lakes for the water. The town itself is close together where the station road meets the bridge: the
padang, two or three streets of shophouses, the food courts and the school, with a few terraces and flats behind. The rice mills
and works stand beside the railway in the west.""",
    westH=[14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14], eastH=[13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13],
    west=['mm/Am/mJ', 'fK/AKK/QkT', 'AKK/kP/Lkk', 'ff/LTK/Pk/Dk', 'QT/STS/OY/SD/PH', 'JTL/FT/Pg/SO', 'Lf/PTD/FS/MT/FH', 'WG/WII/TF/STS', 'IIW/WQ/FL/DS', 'WW/IIL/TD/FP', 'QW/WFj/FJ/TF', 'KAj/KK/RR/LD', 'AK/ALK/JQk'],
    east=['LPA/KA/mmm/mmm', 'PQ/MLK/QK/TK/Am', 'LJ/PTA/BJ/KK', 'SHE/TL/BQ/BZ', 'FD/TCE/TB/TBL', 'SE/VOS/VP/CFC', 'YQJ/CF/TEC/TK', 'MD/MFP/ST/LV/CT', 'VS/VCD/TF/CL/Kf', 'FSD/FV/UCF/UK/QJ', 'VF/kLk/QC/Fk/Af', 'kK/kKK/LK/Af', 'LQA/JAf'])

PLANS['farming-metropolis'] = dict(who='more than 2,000 founders', W=500, river=(7, [(0, 280), (79, 215), (143, 245), (203, 265), (260, 230), (317, 190)]), trunk=9, centre=(229, 158), bridges=[1, 5, 7, 11, 13, 17], westAve=[(92, 3, 1, 19)], eastAve=[(395, 3, 1, 19)],
    idea="""The idea: a market town among its fields. Padi and kampung houses lie all around, up and down the small river, with woods
and hills at the edges and lakes for the water. The town itself is close together where the station road meets the bridge: the
padang, two or three streets of shophouses, the food courts and the school, with a few terraces and flats behind. The rice mills
and works stand beside the railway in the west.""",
    westH=[14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13], eastH=[13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14],
    west=['KA/KQA/LK/KLA/JQ/LA', 'AA/KA|Kj/KLR/KF/QL', 'KK/LA|jF/RDJ/FDS', 'WW/JK|RFR/TF/LSD', 'IW/jQF|KF/LTF/PS', 'QII/WI|TF/PDF/ST', 'IW/IIW|TFS/TS/DS', 'WL/WW|DQ/TPF/SFF', 'WWI/WF|PL/STM/TSO', 'LI/WW|JTO/gP/FYS', 'GI/IWI|FT/FDS/FS/DHV', 'WWT/TT|TS/HSO/TM/SOD', 'ff/QLF|PTS/LD/SSV/YE', 'LT/TQT|LT/DJQ/HS/HP', 'fJ/JP|TT/PTS/TL/DY', 'fK/KL|KPT/kk/TkM', 'fK/QA|PK/kk/Lk', 'Af/KA|KL/KA/QP', 'mm/Am|KJK/kL', 'mm/Am|KA/KA'],
    east=['LkA/Qk/JLK/AA', 'kk/Qk/kK|KKA/Af', 'Fk/LkK/kL|AK/JKA', 'JDV/FD/VF/FC|KQ/LKf', 'VL/QFV/VC/FCQ|KAK/ff', 'FD/SSD/FT/CV/TC|FF/UL/KK', 'FFP/SP/FDL/FV|JT/CF/CK', 'DS/VSV/VT/CT|UCU/UCf', 'HF/TCV/CV/FT|FT/CT/TJ', 'SLF/MS/FC/CC|CL/CQ/KL', 'MP/QJD/CF|FTT/LBK', 'VT/MET/EC|BT/CT/ZQ', 'SOV/FP/TT|JB/BKL', 'DT/ECL/TQ|BTB/BKB', 'DM/LEQ/ET|TB/LKZ', 'TPE/JT/PT|BQ/KKZ', 'HP/LPT/LBK|KJA/KA', 'QL/PQL/KKL|KA/mmm', 'kPJ/Pk/KQ/AA|KA/mmm', 'LQ/ALA/JK|Amm/mm'])

