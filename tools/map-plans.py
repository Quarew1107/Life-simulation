# The towns, drawn as rows of neighbourhoods from north to south (read by tools/draw-maps.py, which explains the letters).
# westH / eastH: how deep each row is. trunk: the row above the main road (the station stands at its west end).
PLANS['kampung'] = dict(
    who='up to 60 founders', W=158, river=(4, [(0, 83), (14, 81), (30, 76), (46, 76), (62, 82), (78, 81), (92, 74)]), trunk=2, centre=(56, 44), bridges=[4],
    idea="""The idea: one village on both sides of a small river. The station road passes the padang and the bank; the old shops and
the food court lie just south of it. Farms and kampung houses are up-river in the west, the golf hill in the north-east,
and two lakes close the valley in the south.""",
    westH=[14, 13, 13, 14, 13], eastH=[13, 14, 13, 14, 13],
    west=['fKAQ', 'EP/J', 'gO', 'SS/DR', 'kk/WG'],
    east=['mmZP', 'BC/TL', 'YM/HV', 'U/FQ', 'j/I'])

PLANS['bandar'] = dict(
    who='250 to 700 founders', W=258, river=(6, [(0, 110), (22, 112), (48, 118), (74, 120), (92, 119), (112, 114), (134, 111), (156, 115)]), trunk=4, centre=(104, 70), bridges=[2, 6, 8],
    idea="""The idea: a market town that grew across its river. The old town on the west bank has the station, the padang, the shophouse
streets and the food courts, with terraces and flats behind them and kampung houses and farms up-river. The new town on the
east bank has offices and malls by the bridge, condos and bungalows on the hills in the north-east, and the campus. Factories
and two pairs of lakes lie in the south.""",
    westH=[14, 14, 13, 15, 13, 14, 13, 14, 13], eastH=[13, 14, 14, 14, 14, 13, 14, 14, 13],
    west=['ffAKKL', 'KT/KQ/TJ', 'TF/PDF/TS', 'FT/EQ/SV', 'gO/DS', 'GQS/JDT', 'TF/FRv/VS', 'IW/^PL/IF', 'WI/kkLL'],
    east=['mmZk/BBmL', 'BCT/P/BCL', 'CYC/TQTL', 'OM/HY/TCF', 'MHO/VU/CF', 'SSC/DQTT', 'DEPJ/FCL', 'QTv/FL/JW', '^Kk/VP/jIW'])

PLANS['bandaraya'] = dict(
    who='700 to 2,000 founders', W=397, river=(8, [(0, 190), (26, 188), (56, 182), (84, 181), (106, 186), (132, 192), (162, 193), (190, 187), (214, 183)]), trunk=6, centre=(150, 114), bridges=[2, 4, 8, 10],
    westAve=[(70, 3, 1, 12)], eastAve=[(293, 3, 1, 12)],
    idea="""The idea: a river city with an old and a new heart. The west bank is the old city: the station, the padang, the first bank and
the shophouse quarter by the bridge, with villages, farms and woods in the north-west and flats, markets and works to the
south. The east bank is the new city: malls, offices and night life by the bridge, condos behind them, the bungalow hills in
the north-east, a campus on the avenue and a chain of lakes and factories in the south.""",
    westH=[14, 14, 13, 14, 13, 14, 13, 14, 13, 14, 14, 13, 13], eastH=[13, 14, 14, 13, 14, 14, 13, 13, 14, 14, 13, 14, 13],
    west=['mffAKAKkkP', 'fKmv|TKD/TJ', '^KAL|TKQ/TS', 'KT/P|TFT/VS', 'FL/F|QT/EJT', 'FT/P|FQ/TS/M', 'gE|OVS/SOS', 'GD/Q|FS/JF/DS', 'FF/T|RL/PF/V', 'LF/K|TFQ/FJ/TD', 'WI/FK|LK/Q/PK', 'IW/W|IL/fK/L', 'kkIW|jW/mm/f'],
    east=['mmmmZBBPBfkf', 'mB/BC|BC/YQ/L', 'BCm/PB|CB/CJ/L', 'CQL/CYC|CD/TP/TL', 'OHS/MDV|CJ/VTC/E', 'OSJ/OU|CT/QF/L', 'HMP/YL|VS/CD/T', 'SS/HL|CQ/CT/DT', 'MCP/DL|CJ/TL/F', 'SU/ET|CF/FQ/DT', 'VT/FIW|PL/FR/JI', 'kk/TI|FL/QF/W', 'kk/kkm|fj/k/WI'])

PLANS['metropolis'] = dict(
    who='more than 2,000 founders', W=496, river=(10, [(0, 243), (30, 240), (64, 238), (100, 241), (140, 246), (180, 248), (220, 245), (260, 240), (320, 243)]), trunk=9, centre=(200, 150), bridges=[1, 4, 7, 11, 14, 17],
    westAve=[(90, 3, 1, 19), (161, 3, 1, 19)], eastAve=[(333, 3, 1, 19), (404, 3, 1, 19)],
    idea="""The idea: a capital-sized city with quarters that differ. North-west: villages, farms and woods. West: terraces, flats and
temples of the old suburbs. By the station and the bridges: the padang, the shophouse city and the first offices. East of the
river: towers, malls and night life, then condo quarters; bungalows and golf on the north-eastern hills. South: factories and
works in the two corners, with a belt of lakes, woods and hills between them and the homes.""",
    westH=[14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13], eastH=[13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14],
    west=['ffAKKAkkQKKLK', 'fA/KKL|KK/KP|TF/JD', 'KKv/ALf|KQ/TL|DQ/VS', '^KA/PKL|TF/PK|FP/TS', 'TK/QT|LTF/J|SV/SD', 'FL/TDP|TQ/FT|RS/VT', 'TF/JT|PL/TS|QF/DS', 'FT/QV|TF/EL|PH/SJ', 'LT/FDT|QT/PF|VS/MS', 'gK/T|JF/SD|OS/SE', 'GF/QS|VS/TF|VS/DS', 'FT/PL|DT/FJ|SV/OQ', 'LF/TDF|FQ/RL|PS/VJ', 'IW/FK|FV/TLv|FM/QD', 'WI/LJ|PF/^TD|LF/SJ', 'IW/IFL|FT/QL|EF/PK', 'kkv/WIm|LW/jT|KJ/FL', '^kW/IW|IF/LQ|KK/TK', 'fkI/LI|WI/Wm|mk/KK', 'ff/kIW|Lk/mm|kk/KA'],
    east=['mmZkBBCmBZBmfBB', 'BB/PC|CB/QB|BL/CBm', 'CB/YC|BC/LB|JB/CBf', 'CQ/CY|CP/BB|TC/LBZ', 'OC/VC|CJ/CE|CT/QTL', 'OH/CU|DC/YQ|PC/TFL', 'MO/HY|CT/VCv|TL/JTF', 'OS/CQ|PC/^LT|CF/DTC', 'HM/OY|SC/FE|TU/QPL', 'OM/SV|HC/DT|JC/PTF', 'SM/YC|OV/CQ|TL/FSD', 'HO/DU|CT/PCv|FJ/TRQ', 'SC/MJ|CL/^TF|QT/LTF', 'CE/PT|DC/VS|CF/TJL', 'QC/FL|TU/FS|PT/FLD', 'TS/CD|JT/LC|QF/WIW', 'FT/PV|CT/EF|LT/WIL', 'kk/TF|QD/WL|jF/IWI', 'kk/JL|FT/PT|LW/Ijm', 'mm/Rf|fk/km|mm/WIL'])
