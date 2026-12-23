// Hand-designed map: University town, kampung size (up to 60 founders). Drawn as rows of neighbourhoods in tools/map-plans.py and
// measured by tools/draw-maps.py: change the plan there and run it again, not this file. How to read it: js/data/town-maps.js.
//
// The idea: a town round its campus. The lecture halls, colleges and libraries stand together on the east bank between lakes and
// parks, with a road of tech offices leading away from them. Students' flats, food courts, cheap shops and night life make a ring
// round the campus; the old town with the station keeps the west bank. Quiet terraces, condos and bungalows lie further out, farms
// and the few works at the far edges.
LES.TownMaps.add('university', 'kampung', `
size 172 85
river 4  0:65 19:62 38:56 58:53 72:58 85:64
centre 49 42

# streets: kind, h (east-west) or v (north-south), x, y, length, width
trunk h 0 31 172 4
street h 16 16 33 2
street h 3 49 46 2
street h 3 64 166 2
street h 3 80 46 2
street h 72 15 97 2
street h 72 48 97 2
street h 72 79 97 2
street v 16 16 19 2
main v 46 16 66 3
street v 3 31 51 2
street v 127 15 20 2
street v 124 48 18 2
street v 72 15 66 2
street v 167 15 66 2
street v 111 64 17 2

# neighbourhoods: name | district letter | x y w h, then what stands in it
place Station Road | N | 0 23 14 8
rail 0 23 s 14x2
station 3 25 s
place Padi Fields | A | 10 4 14 11
padi 10 4 s 14x6
kampung 10 12 s
kampung 15 11 s
kampung 21 12 s
place Kampung | K | 28 3 14 10
kampung 28 4 s
kampung 33 3 s
kampung 39 4 s
kampung 29 10 s
kampung 34 9 s
kampung 39 10 s
place Offices | O | 26 19 13 11
office 26 19 s
bank 32 19 s
bursa 32 25 s
place Welfare Home | R | 8 39 13 9
welfare 8 40 s
flat 16 39 s
place Padang | g | 24 39 20 9
townhall 24 39 s
padang 33 39 s 11x9
place Gateway Square | G | 10 55 13 8
depot 10 57 s
memorial 17 55 s
place School and Clinic | Q | 28 55 13 8
hospital 28 55 s
school 36 55 s
place Works | W | 10 70 14 9
construction 10 75 s
workshop 10 70 s
warehouse 18 70 s
place Factory | I | 29 71 12 8
factory 29 71 s
place Lake | k | 77 3 14 11
lake 77 3 s
place Hill | m | 94 3 14 11
hill 94 3 s
place Golf Club | Z | 111 3 14 11
golf 111 3 s
place Bungalow Hill | B | 133 3 13 10
bungalow 133 3 s
bungalow 140 4 s
bungalow 134 9 s
bungalow 141 9 s
place Hill 2 | m | 150 3 14 11
hill 150 3 s
place Dining Corner | Y | 76 20 12 10
finedine 76 20 s
spa 76 26 s
lounge 84 20 s
place Campus | U | 89 21 13 9
university 89 21 s
place College and Library | E | 103 20 13 10
kolej 103 20 s
library 110 20 s
hall 106 26 s
place Flats | F | 117 18 9 11
flat 117 18 s*
flat 117 24 s*
place Tech Corner | H | 133 18 13 10
techhub 133 18 s
shoplot 138 18 s
shoplot 142 18 s
shoplot 138 25 s
shoplot 142 25 s
place Taman | T | 150 20 13 10
terrace 150 20 s
terrace 151 24 s
terrace 150 28 s
place Campus 2 | U | 77 37 15 10
university 78 38 s
place Mall | M | 94 36 11 9
mall 94 36 s
shoplot 101 36 s
shoplot 101 42 s
place Tech Corner 2 | H | 107 37 14 10
techhub 117 37 s
shoplot 107 38 s
shoplot 112 38 s
shoplot 107 44 s
shoplot 111 44 s
place Shophouses | S | 123 36 12 10
shoplot 123 36 s
shoplot 127 36 s
shoplot 131 36 s
shoplot 123 43 s
shoplot 127 43 s
shoplot 131 43 s
place School and Clinic 2 | Q | 137 39 13 8
hospital 137 39 s
school 145 39 s
place Food Court | D | 152 36 13 10
mamak 152 36 s
hawker 158 36 s
mamak 154 42 s
place Park | P | 77 52 14 11
park 77 52 s
gym 86 54 s
place College and Library 2 | E | 93 51 13 10
hall 93 51 s
library 93 56 s
kolej 100 54 s
place Lake 2 | k | 108 52 14 11
lake 108 52 s
place Park 2 | P | 129 51 14 11
gym 129 55 s
park 135 51 s
place Worship Row | J | 146 53 19 10
masjid 146 53 s
tokong 154 53 s
kuil 154 59 s
gereja 160 56 s
place Shophouses 2 | S | 77 68 16 10
shoplot 77 75 s
shoplot 81 75 s
shoplot 85 75 s
shoplot 89 75 s
shoplot 79 69 s
shoplot 86 69 s
place Night Out | V | 96 67 13 11
cinema 96 67 s
karaoke 103 67 s
bowling 96 74 s
futsal 103 73 s
place Wood | f | 116 67 14 11
forest 116 67 s
place Condos | C | 133 68 13 10
condo 133 68 s
condo 138 69 s
condo 143 68 s
place Justice Quarter | j | 149 67 15 11
police 149 67 s
jail 154 67 s
court 158 67 s
prison 149 72 s
rehab 160 72 s

# plots the town grows on, in the order they are built


# trees
palm 71.4 5.4
bush 61.4 6.4
bush 70.4 9.4
palm 60.4 11.4
bush 59.4 15.4
bush 69.4 18.4
palm 58.4 20.4
palm 67.4 23.4
bush 57.4 24.4
bush 66.4 27.4
palm 55.4 29.4
bush 63.4 36.4
palm 53.4 38.4
palm 62.4 41.4
bush 52.4 42.4
bush 61.4 45.4
palm 51.4 47.4
palm 60.4 50.4
bush 60.4 54.4
palm 60.4 59.4
palm 63.4 68.4
bush 53.4 69.4
bush 65.4 72.4
palm 55.4 74.4
palm 67.4 77.4
bush 58.4 78.4
bush 69.4 81.4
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
rain 81.3 1.4
palm 85.4 1.4
rain 89.5 1.6
rain 101.3 1.4
palm 105.4 1.4
rain 109.5 1.6
rain 121.3 1.4
palm 125.4 1.4
rain 129.5 1.6
rain 141.3 1.4
palm 145.4 1.4
rain 149.5 1.6
rain 161.3 1.4
palm 165.4 1.4
rain 169.5 1.6
rain 3.5 4.5
rain 43.5 4.5
palm 51.4 4.5
palm 92.4 4.5
palm 131.4 4.5
rain 1.5 7.5
rain 5.3 7.3
rain 25.3 7.3
rain 42.5 8.6
rain 45.3 7.3
palm 53.4 7.5
palm 74.4 7.5
rain 126.3 7.3
rain 146.3 7.3
rain 165.3 7.3
rain 3.3 10.4
palm 19.4 11.5
rain 43.3 11.4
rain 55.5 10.6
rain 75.5 10.6
rain 11.3 17.4
rain 51.3 16.4
palm 55.4 16.4
palm 1.4 19.4
rain 9.3 20.4
rain 14.5 19.6
palm 21.4 19.4
palm 41.4 19.4
rain 50.3 19.4
rain 53.5 19.6
rain 89.3 19.4
rain 93.5 19.6
palm 101.4 19.4
rain 130.3 19.4
rain 170.3 19.4
palm 23.4 22.4
palm 43.4 22.4
rain 51.5 22.6
rain 131.5 22.6
palm 143.4 23.4
palm 163.4 22.4
rain 13.3 26.4
palm 50.4 25.4
rain 53.3 25.4
palm 70.4 25.4
palm 130.4 25.4
palm 149.4 25.4
rain 165.5 25.6
palm 170.4 25.4
rain 1.5 37.5
rain 6.3 37.3
palm 13.4 37.4
rain 21.5 37.5
rain 25.3 37.3
palm 33.4 37.4
rain 41.5 37.5
rain 66.3 37.3
rain 141.5 37.5
rain 145.3 37.3
rain 75.5 40.5
rain 123.3 41.3
rain 135.5 40.5
rain 11.3 46.3
palm 75.4 46.4
rain 92.3 46.3
rain 99.5 46.5
rain 151.3 46.3
rain 160.5 46.5
palm 1.4 49.4
rain 50.3 50.3
rain 69.3 49.3
rain 170.3 49.3
rain 11.5 52.5
rain 15.3 52.3
palm 23.4 52.4
rain 31.5 52.5
rain 35.3 52.3
palm 43.4 52.4
palm 63.4 52.4
rain 75.3 52.3
rain 91.5 52.5
palm 103.4 52.4
rain 131.5 52.5
palm 144.4 52.4
palm 163.4 52.4
rain 6.5 55.5
palm 9.4 55.4
rain 13.3 55.3
rain 25.5 55.5
rain 65.5 55.5
palm 69.4 55.4
palm 170.4 55.4
rain 1.3 61.3
palm 6.4 61.4
rain 9.5 62.5
palm 25.4 61.4
rain 42.3 61.3
rain 50.5 61.5
rain 61.3 62.3
palm 65.4 61.4
rain 69.5 61.5
palm 86.4 62.4
rain 90.5 61.5
rain 101.3 61.3
palm 105.4 61.4
rain 161.3 61.3
palm 165.4 61.4
rain 170.5 61.5
rain 1.5 67.5
rain 6.3 67.3
palm 13.4 67.5
rain 21.5 67.5
rain 25.3 67.3
palm 33.4 67.5
rain 41.5 67.5
rain 66.3 67.3
rain 81.5 67.5
rain 85.3 67.3
palm 93.4 67.5
palm 114.4 67.5
rain 141.5 67.5
rain 165.3 67.3
rain 43.3 70.3
rain 75.5 70.5
rain 84.3 70.3
rain 51.3 76.3
palm 55.4 77.5
palm 75.4 76.5
rain 131.3 76.3
palm 1.4 79.5
rain 50.3 79.3
rain 53.5 80.5
rain 170.3 79.3
palm 3.4 83.5
rain 11.5 83.5
rain 15.3 83.3
palm 23.4 83.5
rain 31.5 83.5
rain 35.3 83.3
palm 43.4 83.5
rain 51.5 83.5
rain 56.3 82.3
rain 72.5 82.5
rain 75.3 82.3
palm 83.4 82.5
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
palm 163.4 82.5
`);
