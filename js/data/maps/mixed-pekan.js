// Hand-designed map: Mixed town, Pekan size (60-250 founders). Nothing here is random: every street, building and tree
// is placed by position. How to read it: js/data/town-maps.js. Positions are in tiles; x runs down-right on screen and
// y runs down-left, so a door on the south (s) or east (e) wall always faces the camera.
//
// The idea: a river town. The station road comes in from the west past the padang and the town hall, turns at the old
// town and crosses the river on the bridge. The shophouse high street runs along the west bank with its fronts to the
// water. Terraces lie behind it, kampung houses and padi down-river, and the newer town (offices, mall, condos, the
// bungalow hill, factories) is across the bridge.
LES.TownMaps.add('mixed', 'pekan', `
size 144 144
river 5  0:76 16:72 24:70 34:67 48:62.5 64:62 80:67 96:74 108:74.5 120:73 132:70 144:64
centre 60 56

# streets: kind, h (east-west) or v (north-south), x, y, length, width
trunk h 0 64 58 4
trunk v 46 53 15 4
street h 4 53 44 2
trunk h 46 52 98 4
main v 55 11 97 3
# west bank, north
street h 3 11 55 2
lane h 4 18 31 2
street h 3 24 54 2
lane h 4 31 31 2
street h 3 37 55 2
street v 33 11 28 2
# west bank, south
street h 4 82 54 2
street h 4 94 127 2
lane h 4 106 68 2
lane v 25 82 26 2
street h 4 122 54 2
street v 42 106 33 2
lane h 4 137 40 2
# across the river
street v 90 7 97 2
street v 90 114 16 2
street v 114 7 81 2
street v 114 102 28 2
street h 82 7 60 2
street h 82 16 60 2
lane h 78 25 38 2
street h 76 34 40 2
street h 114 36 28 2
street h 72 70 44 2
street h 114 73 28 2
lane h 75 76 31 2
street h 78 86 64 2
street h 80 102 62 2
street h 80 114 62 2
street h 80 128 62 2

# neighbourhoods: name | district letter | x y w h, then what stands in it: kind, x, y, door side (* = turned the other way)
place Station road | N | 0 56 14 8
rail 0 56 s 14x2
station 3 58 s
place Padang | g | 18 40 28 23
townhall 20 43 s
padang 18 56 s 15x7
library 29 46 s
court 37 47 s
depot 34 58 s
police 41 58 s
place High street, north | S | 51 14 4 22
shoplot 51 15 e
shoplot 51 19 e
shoplot 51 27 e
shoplot 51 31 e
place High street, bridge end | S | 50 40 5 23
shoplot 51 41 e
bank 50 46 e
shoplot 51 58 e
place High street, market | S | 50 69 5 24
shoplot 51 69 e
shoplot 51 73 e
shoplot 51 77 e
shoplot 51 85 e
shoplot 51 89 e
place High street, south | S | 50 97 5 8
shoplot 51 97 e
shoplot 51 101 e
place North flats | F | 3 3 48 7
flat 4 4 s*
flat 15 4 s*
flat 26 4 s*
welfare 38 6 s
gym 46 3 s
place Taman Utara | T | 3 14 29 9
terrace 4 15 s
terrace 18 15 s
terrace 4 21 s
terrace 18 21 s
place Taman Seri | T | 3 27 29 9
terrace 4 28 s
terrace 18 28 s
terrace 4 34 s
terrace 18 34 s
place School and church | Q | 36 14 15 9
school 37 17 s*
gereja 46 19 s
place Mosque garden | J | 36 27 14 9
masjid 39 27 s
place Riverside park | P | 60 11 9 14
park 61 13 s
place Riverside food court | D | 59 27 7 8
hawker 59 28 s
place Clinic and works | Q | 4 69 24 12
hospital 5 72 s
workshop 14 77 s
construction 14 70 s
place Temple row | J | 28 69 14 12
tokong 29 76 s
kuil 36 76 s
mamak 36 70 s
place Market | D | 42 69 8 12
hawker 43 76 s
mamak 43 70 s
place Kampung Hulu | K | 4 86 20 7
kampung 5 89 s
kampung 10 88 s
kampung 15 89 s
kampung 20 88 s
place Kampung Tengah | K | 4 97 36 8
kampung 5 101 s
kampung 10 100 s
kampung 16 101 s
kampung 21 100 s
kampung 28 101 s
kampung 33 100 s
place Pictures and bowling | V | 28 86 22 7
karaoke 28 88 s
bowling 35 88 s
cinema 43 87 s
place Futsal green | V | 41 97 9 8
futsal 42 100 s
place Kampung Sungai | K | 59 86 14 18
kampung 60 89 s
kampung 65 88 s
kampung 60 98 s
kampung 65 99 s
kampung 70 98 s
place Riverbank stalls | D | 59 75 6 11
mamak 59 77 s
kuil 60 82 s
place Padi fields | A | 4 109 15 12
padi 4 110 s 14x9
place Temple and hall | J | 19 109 14 12
tokong 20 117 s
hall 27 117 s
place South park | P | 34 109 15 12
park 34 110 s
gym 44 115 s
place Memorial garden | G | 50 109 7 12
memorial 50 110 s
place River pond | k | 58 110 14 11
lake 58 110 s

place Condos, top row | C | 82 1 32 5
condo 82 2 s*
condo 93 2 s*
condo 104 2 s*
place Condos, second row | C | 80 10 33 6
condo 81 11 s*
condo 93 11 s*
condo 104 11 s*
place Condos by the river | C | 78 19 36 14
condo 80 20 s*
condo 93 20 s*
condo 103 20 s*
condo 78 29 s*
condo 93 29 s*
condo 104 29 s*
place Bungalow hill | B | 116 1 26 14
bungalow 117 2 s
bungalow 124 2 s
bungalow 131 2 s
bungalow 117 11 s
bungalow 124 11 s
bungalow 131 11 s
place Hill park | P | 116 18 10 12
park 117 18 s
place Golf club | Z | 127 18 14 11
golf 127 18 s
place Golf view | B | 116 30 26 5
bungalow 117 31 s
bungalow 124 31 s
place Mall | M | 69 36 20 15
mall 70 44 s*
bursa 81 46 s
lounge 78 38 s*
place Offices | O | 91 37 23 14
office 92 40 s
office 98 40 s
office 104 40 s
bank 109 38 s
place Tech corner | H | 116 38 26 13
techhub 117 40 s
shoplot 123 47 s
shoplot 127 47 s
shoplot 131 47 s
construction 123 40 s
bowling 136 46 s
place Dining corner | Y | 72 57 17 8
finedine 73 58 s
spa 79 58 s
shoplot 86 58 e
place Bridge shops | S | 72 65 17 4
shoplot 72 66 s
shoplot 76 66 s
shoplot 80 66 s
shoplot 84 66 s
place Hospital | Q | 91 57 23 12
hospital 93 60 s
school 103 63 s*
place Factories | I | 116 57 26 15
factory 117 62 s
warehouse 131 67 s
gym 131 58 s
place Works | I | 116 75 26 10
factory 117 76 s
warehouse 131 76 s
workshop 131 81 s
place Taman Seberang | F | 74 73 40 12
terrace 76 73 s
terrace 93 73 s
flat 78 79 s*
flat 93 79 s*
flat 103 79 s*
cinema 107 73 s
place Taman Jaya | T | 80 88 34 13
karaoke 82 89 s
terrace 93 91 s
terrace 93 99 s
shoplot 81 98 s
shoplot 85 98 s
school 106 88 s*
place Taman Timur | T | 116 88 14 13
terrace 117 91 s
terrace 117 99 s
place East hospital | Q | 131 88 11 13
hospital 132 92 s
place South flats | F | 92 105 48 8
terrace 93 110 s
flat 105 106 s*
flat 117 107 s*
flat 128 107 s*
place Riverside church | J | 80 105 11 8
gereja 80 110 s
shoplot 87 110 s
place Campus | U | 80 117 34 10
masjid 81 117 s
university 93 117 s
kolej 107 122 s
mamak 108 117 s
place Prison road | j | 116 117 26 10
rehab 117 120 s
futsal 122 121 s
prison 129 120 s
jail 139 122 s
place Lower lake | k | 79 131 14 11
lake 79 131 s
place South wood | f | 94 131 14 11
forest 94 131 s
place East wood | f | 109 131 14 11
forest 109 131 s
place Low hill | m | 125 131 14 11
hill 125 131 s
place North hill | m | 58 0 14 11
hill 58 0 s

# plots the town grows on, in the order they are built (always 14 by 11 tiles)
grow 4 40 palm
grow 26 125 forest
grow 10 125 scrub
grow 44 125 forest

# trees: kind, x, y (or: row kind, x, y, step x, step y, how many)
row rain 19 55.6 3.3 0 5
rain 18.6 42
rain 35.5 42
rain 41 43.5
rain 44 41
palm 14.6 60.4
row palm 60 44 -0.1 3 3
row palm 59.8 58 0 3 3
row palm 60 66.5 0 3.2 3
row bush 59.4 45.5 0 3 2
row bush 59.4 59.5 0 3 4
row rain 37 14.4 4.2 0 3
row bush 4.5 13.7 4 0 7
rain 48.6 26.9
row palm 37.2 28 0 3.4 3
row palm 47.6 28 0 3.4 3
rain 31 44
rain 30 42
row palm 13 86.5 6 0 2
rain 8 86.3
rain 18 98.4
rain 24 98.2
palm 13.5 101.8
palm 24.8 103.5
palm 31.6 103
rain 37.8 101
palm 63.6 92
rain 69.5 90.6
palm 63.8 100.8
palm 69 103.2
rain 58.8 92.6
row palm 5 120.6 4 0 4
rain 30 111.5
rain 23 112.2
rain 26 114
rain 59 104.4
row rain 70.5 57 0 4 3
row palm 71.4 38 2.4 0 3
rain 74.5 41.5
rain 88 43
row bush 92.5 36.6 4 0 6
row palm 96.9 50.6 6 0 3
row palm 92 57.4 4 0 5
row rain 116.6 57.8 4.4 0 3
row bush 117 88.8 4 0 3
rain 130.5 93
rain 130.6 98
rain 139.8 108.5
rain 79.4 122
rain 89.2 119
rain 89 125
rain 106.4 118
rain 91 106
rain 88.6 106.4
row rain 134 119.2 4 0 2
rain 74.4 80
rain 74.6 83.4
rain 107.4 97.6
rain 111.6 98.6
palm 109.6 100
rain 112.6 104.6
rain 103 105
row palm 79 23.8 4 0 3
row palm 95 23.8 4 0 5
rain 122.8 9.6
rain 129.6 9.9
rain 137.6 12
rain 137.4 4
rain 122.6 4.5
rain 129.8 4.6
rain 130.6 33
rain 135 32
rain 139.6 34
rain 122.8 33
rain 140 41
row bush 118 51 4 0 5
rain 52 7
rain 54 2
rain 53.4 8.8
rain 36 8
rain 2 14
rain 1.6 21
rain 2 28
rain 1.5 35
rain 2.2 41
rain 1.4 70
rain 2 76
rain 2.4 90
rain 1.8 98
rain 2 105
rain 1.6 114
rain 2.2 126
rain 1.6 133
rain 60 125
rain 63.4 128
rain 61 133
rain 60 139
rain 64 137
rain 46.6 139.5
rain 52 140
rain 32 141
rain 24 140.6
rain 16 141.4
rain 8 140.4
rain 77.6 127
rain 76 137
rain 74 141
`);
