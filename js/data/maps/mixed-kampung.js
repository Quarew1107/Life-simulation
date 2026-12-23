// Hand-designed map: Mixed town, kampung size (up to 60 founders). Drawn as rows of neighbourhoods in tools/map-plans.py and
// measured by tools/draw-maps.py: change the plan there and run it again, not this file. How to read it: js/data/town-maps.js.
//
// The idea: one village on both sides of a small river. The station road passes the padang and the bank; the old shops and
// the food court lie just south of it. Farms and kampung houses are up-river in the west, the golf hill in the north-east,
// and two lakes close the valley in the south.
LES.TownMaps.add('mixed', 'kampung', `
size 158 84
river 4  0:83 14:81 30:76 46:76 62:82 78:81 92:74
centre 56 44

# streets: kind, h (east-west) or v (north-south), x, y, length, width
trunk h 0 46 158 4
street h 3 16 69 2
street h 3 31 69 2
street h 3 64 69 2
street h 3 79 152 2
street h 90 15 65 2
street h 90 31 65 2
street h 90 64 65 2
street v 3 16 17 2
street v 40 16 17 2
street v 16 31 19 2
main v 69 16 65 3
street v 3 46 35 2
street v 37 46 35 2
street v 90 15 66 2
street v 121 15 66 2
street v 153 15 66 2

# neighbourhoods: name | district letter | x y w h, then what stands in it
place Station Road | N | 0 38 14 8
rail 0 38 s 14x2
station 3 40 s
place Wood | f | 7 4 14 11
forest 7 4 s
place Kampung | K | 23 3 14 10
kampung 23 4 s
kampung 28 3 s
kampung 34 4 s
kampung 24 10 s
kampung 29 9 s
kampung 34 10 s
place Padi Fields | A | 39 4 14 11
padi 39 4 s 14x6
kampung 39 12 s
kampung 44 11 s
kampung 50 12 s
place School and Clinic | Q | 55 7 13 8
hospital 55 7 s
school 63 7 s
place College and Library | E | 8 20 13 10
kolej 8 20 s
library 15 20 s
hall 11 26 s
place Park | P | 24 19 14 11
park 24 19 s
gym 33 21 s
place Worship Row | J | 46 19 19 10
masjid 46 19 s
tokong 54 19 s
kuil 54 25 s
gereja 60 22 s
place Padang | g | 24 36 20 9
townhall 24 36 s
padang 33 36 s 11x9
place Offices | O | 50 34 13 11
office 50 34 s
bank 56 34 s
bursa 56 40 s
place Shophouses | S | 7 53 12 10
shoplot 7 53 s
shoplot 11 53 s
shoplot 15 53 s
shoplot 7 60 s
shoplot 11 60 s
shoplot 15 60 s
place Shophouses 2 | S | 20 51 16 10
shoplot 20 58 s
shoplot 24 58 s
shoplot 28 58 s
shoplot 32 58 s
shoplot 22 52 s
shoplot 29 52 s
place Food Court | D | 41 51 13 10
mamak 41 51 s
hawker 47 51 s
mamak 43 57 s
place Welfare Home | R | 55 54 13 9
welfare 55 55 s
flat 63 54 s
place Lake | k | 7 67 14 11
lake 7 67 s
place Lake 2 | k | 22 67 14 11
lake 22 67 s
place Works | W | 40 67 14 9
construction 40 72 s
workshop 40 67 s
warehouse 48 67 s
place Gateway Square | G | 55 70 13 8
depot 55 72 s
memorial 62 70 s
place Hill | m | 93 3 14 11
hill 93 3 s
place Hill 2 | m | 108 3 14 11
hill 108 3 s
place Golf Club | Z | 123 3 14 11
golf 123 3 s
place Park 2 | P | 138 3 14 11
gym 138 7 s
park 144 3 s
place Bungalow Hill | B | 93 20 13 10
bungalow 93 20 s
bungalow 100 21 s
bungalow 94 26 s
bungalow 101 26 s
place Condos | C | 107 18 13 10
condo 107 18 s
condo 112 19 s
condo 117 18 s
place Taman | T | 124 18 13 10
terrace 124 18 s
terrace 125 22 s
terrace 124 26 s
place Dining Corner | Y | 94 35 12 10
finedine 94 35 s
spa 94 41 s
lounge 102 35 s
place Mall | M | 108 34 11 9
mall 108 34 s
shoplot 115 34 s
shoplot 115 40 s
place Tech Corner | H | 125 34 13 10
techhub 125 34 s
shoplot 130 34 s
shoplot 134 34 s
shoplot 130 41 s
shoplot 134 41 s
place Night Out | V | 139 34 13 11
cinema 139 34 s
karaoke 146 34 s
bowling 139 41 s
futsal 146 40 s
place Campus | U | 100 54 13 9
university 100 54 s
place Flats | F | 125 51 9 11
flat 125 51 s*
flat 125 57 s*
place School and Clinic 2 | Q | 136 54 16 9
school 136 55 s*
hospital 145 54 s
place Justice Quarter | j | 99 67 15 11
police 99 67 s
jail 104 67 s
court 108 67 s
prison 99 72 s
rehab 110 72 s
place Factory | I | 132 70 12 8
factory 132 70 s

# plots the town grows on, in the order they are built
grow 138 19 palm

# trees
palm 89.4 5.4
bush 79.4 6.4
bush 89.4 9.4
palm 78.4 11.4
bush 77.4 15.4
bush 86.4 18.4
palm 76.4 20.4
palm 85.4 23.4
bush 74.4 24.4
bush 83.4 27.4
palm 82.4 32.4
bush 82.4 36.4
palm 82.4 41.4
bush 74.4 51.4
bush 86.4 54.4
palm 76.4 56.4
bush 78.4 60.4
palm 79.4 65.4
bush 79.4 69.4
palm 78.4 74.4
rain 1.3 1.4
palm 5.4 1.4
rain 9.5 1.6
rain 21.3 1.4
palm 25.4 1.4
rain 29.5 1.6
rain 41.3 1.4
palm 45.4 1.4
rain 49.5 1.6
rain 61.3 1.4
palm 65.4 1.4
rain 69.5 1.6
rain 90.5 1.6
rain 101.3 1.4
palm 105.4 1.4
rain 109.5 1.6
rain 121.3 1.4
palm 125.4 1.4
rain 129.5 1.6
rain 141.3 1.4
palm 145.4 1.4
rain 149.5 1.6
rain 3.5 4.5
palm 32.4 4.5
rain 59.3 4.3
rain 63.5 4.5
palm 71.4 4.5
rain 139.3 4.3
rain 1.5 7.5
rain 5.3 7.3
rain 26.3 8.4
palm 73.4 7.5
palm 153.4 7.5
rain 3.3 10.4
rain 75.5 10.6
rain 155.5 10.6
palm 156.4 16.4
palm 1.4 19.4
palm 22.4 19.4
rain 33.5 19.6
palm 61.4 19.4
rain 73.5 19.6
palm 101.4 19.4
palm 43.4 22.4
rain 156.3 22.4
rain 6.5 25.6
rain 66.5 25.6
rain 86.5 26.6
rain 1.3 31.4
palm 85.4 31.4
rain 3.5 34.5
palm 11.4 34.4
rain 19.3 34.3
rain 23.5 34.5
palm 31.4 34.4
rain 39.3 34.3
rain 43.5 34.5
rain 63.5 34.5
rain 21.5 37.5
rain 45.3 37.3
rain 61.5 37.5
rain 65.3 37.3
rain 85.3 37.3
palm 19.4 40.4
rain 64.3 40.3
rain 156.5 40.5
rain 35.3 52.3
rain 55.3 52.3
palm 63.4 52.4
rain 95.3 52.3
palm 103.4 52.4
rain 111.5 52.5
rain 115.3 52.3
rain 135.3 52.3
palm 143.4 52.4
rain 151.5 52.5
rain 156.3 52.3
rain 26.5 56.5
rain 34.3 55.3
rain 73.3 55.3
rain 93.3 55.3
rain 114.3 55.3
rain 1.3 61.3
rain 41.3 61.3
rain 49.5 61.5
rain 61.3 61.3
rain 142.3 61.3
rain 1.5 67.5
rain 61.5 67.5
rain 65.3 67.3
palm 73.4 67.5
palm 93.4 67.5
rain 125.3 67.3
palm 133.4 67.5
rain 141.5 67.5
rain 145.3 67.3
rain 55.5 70.5
palm 59.4 70.5
rain 75.5 70.5
rain 95.5 70.5
rain 115.5 70.5
palm 119.4 70.5
rain 124.3 70.3
rain 156.5 70.5
rain 40.5 77.5
rain 51.3 77.3
palm 55.4 77.5
rain 60.5 77.5
palm 75.4 76.5
palm 95.4 76.5
palm 115.4 76.5
rain 119.5 76.5
rain 151.3 76.3
palm 156.4 76.5
palm 1.4 79.5
palm 3.4 82.5
rain 11.5 82.5
rain 15.3 82.3
palm 23.4 82.5
rain 31.5 82.5
rain 35.3 82.3
palm 43.4 82.5
rain 51.5 82.5
rain 55.3 82.3
palm 63.4 82.5
rain 71.5 82.5
rain 75.3 82.3
rain 91.5 82.5
rain 95.3 82.3
palm 103.4 82.5
rain 111.5 82.5
rain 115.3 82.3
palm 123.4 82.5
rain 131.5 82.5
rain 135.3 82.3
palm 143.4 82.5
rain 151.5 82.5
rain 155.3 82.3
`);
