// Hand-designed map: University town, pekan size (60 to 250 founders). Drawn as rows of neighbourhoods in tools/map-plans.py and
// measured by tools/draw-maps.py: change the plan there and run it again, not this file. How to read it: js/data/town-maps.js.
//
// The idea: a town round its campus. The lecture halls, colleges and libraries stand together on the east bank between lakes and
// parks, with a road of tech offices leading away from them. Students' flats, food courts, cheap shops and night life make a ring
// round the campus; the old town with the station keeps the west bank. Quiet terraces, condos and bungalows lie further out, farms
// and the few works at the far edges.
LES.TownMaps.add('university', 'pekan', `
size 186 116
river 5  0:70 26:67 52:61 79:58 99:63 116:69
centre 53 58

# streets: kind, h (east-west) or v (north-south), x, y, length, width
trunk h 0 62 186 4
street h 3 16 51 2
street h 3 31 180 2
street h 3 47 51 2
street h 3 80 51 2
street h 3 95 180 2
street h 3 111 51 2
street h 78 15 105 2
street h 78 46 105 2
street h 78 79 105 2
street h 78 110 105 2
street v 3 16 33 2
street v 16 47 19 2
main v 51 16 97 3
street v 3 62 51 2
street v 113 15 18 2
street v 150 15 33 2
street v 127 46 20 2
street v 108 62 19 2
street v 153 62 19 2
street v 78 15 97 2
street v 181 15 97 2
street v 128 95 17 2

# neighbourhoods: name | district letter | x y w h, then what stands in it
place Station Road | N | 0 54 14 8
rail 0 54 s 14x2
station 3 56 s
place Padi Fields | A | 7 4 14 11
padi 7 4 s 14x6
kampung 7 12 s
kampung 12 11 s
kampung 18 12 s
place Kampung | K | 22 3 14 10
kampung 22 4 s
kampung 27 3 s
kampung 33 4 s
kampung 23 10 s
kampung 28 9 s
kampung 33 10 s
place Kampung 2 | K | 37 4 13 11
kampung 37 4 s
kampung 42 4 s
kampung 47 5 s
kampung 37 11 e
kampung 42 12 s
kampung 47 11 s
place Wood | f | 7 19 14 11
forest 7 19 s
place Taman | T | 23 19 13 10
terrace 23 19 s
terrace 24 23 s
terrace 23 27 s
place Offices | O | 37 19 13 11
office 37 19 s
bank 43 19 s
bursa 43 25 s
place Park | P | 9 35 14 11
park 9 35 s
gym 18 37 s
place Padang | g | 27 37 20 9
townhall 27 37 s
padang 36 37 s 11x9
place Offices 2 | O | 27 51 15 10
office 27 51 s*
office 27 57 s*
bank 38 54 s
place Gateway Square | G | 12 71 13 8
depot 12 73 s
memorial 19 71 s
place Park 2 | P | 31 67 14 11
gym 31 71 s
park 37 67 s
place Factory | I | 7 86 12 8
factory 7 86 s
place Factory 2 | I | 21 83 14 10
factory 22 84 s
place Welfare Home | R | 37 85 13 9
welfare 37 86 s
flat 45 85 s
place Works | W | 11 101 14 9
construction 11 106 s
workshop 11 101 s
warehouse 19 101 s
place Works 2 | W | 31 101 14 9
construction 31 101 s
workshop 39 106 s
warehouse 31 106 s
place School and Clinic | Q | 102 6 13 8
hospital 102 6 s
school 110 6 s
place Hill | m | 119 3 14 11
hill 119 3 s
place Bungalow Hill | B | 144 3 13 10
bungalow 144 3 s
bungalow 151 4 s
bungalow 145 9 s
bungalow 152 9 s
place Hill 2 | m | 162 3 14 11
hill 162 3 s
place Dining Corner | Y | 83 20 12 10
finedine 83 20 s
spa 83 26 s
lounge 91 20 s
place Food Court | D | 98 18 13 10
mamak 98 18 s
hawker 104 18 s
mamak 100 24 s
place Shophouses | S | 118 18 12 10
shoplot 118 18 s
shoplot 122 18 s
shoplot 126 18 s
shoplot 118 25 s
shoplot 122 25 s
shoplot 126 25 s
place Lake | k | 133 19 14 11
lake 133 19 s
place Taman 2 | T | 153 19 12 11
terrace 153 19 s
terrace 153 24 s
terrace 153 28 s
place Golf Club | Z | 166 18 14 11
golf 166 18 s
place Flats | F | 82 34 9 11
flat 82 34 s*
flat 82 40 s*
place Campus | U | 93 34 13 9
university 93 34 s
place College and Library | E | 108 35 13 10
kolej 108 35 s
library 115 35 s
hall 111 41 s
place Flats 2 | F | 123 34 12 10
flat 123 35 s
flat 130 34 s
place Taman 3 | T | 137 34 12 11
terrace 137 34 s
terrace 137 39 s
terrace 137 43 s
place Tech Corner | H | 153 34 13 10
techhub 153 34 s
shoplot 158 34 s
shoplot 162 34 s
shoplot 158 41 s
shoplot 162 41 s
place Condos | C | 167 35 13 10
condo 167 35 s
condo 172 36 s
condo 177 35 s
place Campus 2 | U | 81 51 15 10
university 82 52 s
place Tech Corner 2 | H | 97 49 14 10
techhub 107 49 s
shoplot 97 50 s
shoplot 102 50 s
shoplot 97 56 s
shoplot 101 56 s
place Food Court 2 | D | 112 52 14 9
hawker 112 56 s
mamak 120 52 s
mamak 121 57 s
place School and Clinic 2 | Q | 131 52 16 9
school 131 53 s*
hospital 140 52 s
place Shophouses 2 | S | 148 51 12 10
shoplot 148 51 s
shoplot 152 51 s
shoplot 156 51 s
shoplot 148 58 s
shoplot 152 58 s
shoplot 156 58 s
place Worship Row | J | 161 49 19 10
masjid 161 49 s
tokong 169 49 s
kuil 169 55 s
gereja 175 52 s
place Food Court 3 | D | 81 67 12 11
hawker 81 67 s
mamak 81 74 s
mamak 89 68 e
place College and Library 2 | E | 94 67 13 10
hall 94 67 s
library 94 72 s
kolej 101 70 s
place Mall | M | 111 67 11 9
mall 111 67 s
shoplot 118 67 s
shoplot 118 73 s
place Lake 2 | k | 123 67 14 11
lake 123 67 s
place Park 3 | P | 156 67 14 11
park 156 67 s
gym 165 69 s
place Condos 2 | C | 171 67 9 11
condo 171 67 s*
condo 171 71 s*
condo 171 75 s*
place Worship Row 2 | J | 82 85 19 9
tokong 82 85 s
gereja 82 91 s
masjid 88 85 s
kuil 96 88 s
place School and Clinic 3 | Q | 103 85 13 9
school 103 86 s
hospital 109 85 s
place Night Out | V | 134 82 13 11
cinema 134 82 s
karaoke 141 82 s
bowling 134 89 s
futsal 141 88 s
place Shophouses 3 | S | 149 83 15 11
shoplot 161 83 e
shoplot 161 87 e
shoplot 149 91 s
shoplot 153 91 s
shoplot 157 91 s
shoplot 153 84 s
place Night Out 2 | V | 166 82 13 11
futsal 166 82 s
bowling 173 83 s
cinema 173 88 s
karaoke 166 89 s
place Taman 4 | T | 82 98 12 11
terrace 82 98 s
terrace 82 103 s
terrace 82 107 s
place Flats 3 | F | 96 98 15 9
flat 96 98 e*
flat 102 101 s*
place Condos 3 | C | 132 98 14 10
condo 132 98 e*
condo 137 99 e*
condo 142 98 e*
place Wood 2 | f | 148 98 14 11
forest 148 98 s
place Justice Quarter | j | 164 98 15 11
police 164 98 s
jail 169 98 s
court 173 98 s
prison 164 103 s
rehab 175 103 s

# plots the town grows on, in the order they are built
grow 84 3 palm
grow 118 83 scrub
grow 138 67 forest
grow 113 98 palm

# trees
palm 77.4 5.4
bush 66.4 6.4
bush 77.4 9.4
palm 66.4 11.4
bush 65.4 15.4
palm 64.4 20.4
palm 75.4 23.4
bush 64.4 24.4
bush 74.4 27.4
palm 63.4 29.4
bush 72.4 36.4
palm 61.4 38.4
palm 71.4 41.4
bush 60.4 42.4
bush 70.4 45.4
palm 59.4 47.4
palm 69.4 50.4
bush 58.4 51.4
bush 68.4 54.4
palm 57.4 56.4
palm 67.4 59.4
bush 56.4 60.4
palm 66.4 68.4
bush 66.4 72.4
palm 65.4 77.4
bush 66.4 81.4
palm 67.4 86.4
bush 56.4 87.4
bush 68.4 90.4
palm 57.4 92.4
bush 71.4 99.4
palm 60.4 101.4
palm 72.4 104.4
bush 62.4 105.4
bush 74.4 108.4
palm 64.4 110.4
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
rain 181.3 1.4
rain 3.5 4.5
palm 31.4 4.5
palm 51.4 4.5
rain 59.3 4.3
rain 63.5 4.5
rain 80.3 4.3
rain 99.3 4.3
rain 103.5 4.5
palm 111.4 4.5
rain 139.3 4.3
rain 159.3 4.3
rain 179.3 4.3
rain 183.5 4.5
rain 1.5 7.5
rain 5.3 7.3
rain 25.3 8.4
rain 45.3 8.4
palm 53.4 7.5
rain 61.5 7.5
rain 81.5 7.5
palm 134.4 7.5
rain 141.5 7.5
rain 181.5 7.5
rain 3.3 10.4
rain 16.5 11.6
rain 55.5 10.6
palm 59.4 10.5
rain 63.3 10.4
palm 80.4 10.5
palm 99.4 10.5
rain 116.5 10.6
rain 135.5 10.6
palm 139.4 10.5
rain 143.3 10.4
palm 159.4 10.5
palm 179.4 10.5
rain 183.3 10.4
palm 55.4 16.4
rain 59.5 16.6
palm 76.4 16.4
palm 1.4 19.4
rain 49.3 19.4
palm 61.4 19.4
palm 81.4 19.4
rain 55.3 22.4
rain 96.3 22.4
rain 116.3 22.4
palm 123.4 23.4
rain 131.5 22.6
rain 155.3 22.4
palm 163.4 22.4
palm 184.4 22.4
rain 106.5 25.6
palm 109.4 25.4
rain 1.3 31.4
rain 19.3 34.3
rain 23.5 34.5
palm 31.4 34.4
rain 39.3 34.3
rain 43.5 34.5
rain 59.3 34.3
palm 171.4 34.4
rain 184.5 34.5
rain 1.5 37.5
rain 6.3 37.3
rain 25.3 37.3
rain 145.3 37.3
rain 24.3 40.3
rain 55.5 40.5
rain 75.5 40.5
palm 120.4 41.4
rain 184.3 40.3
palm 55.4 46.4
palm 75.4 46.4
palm 1.4 49.4
rain 9.3 50.3
rain 13.5 50.5
palm 21.4 50.4
palm 41.4 50.4
rain 49.3 50.3
rain 73.5 49.5
palm 81.4 49.4
rain 89.3 49.3
rain 93.5 49.5
rain 113.5 49.5
palm 121.4 49.4
rain 130.3 49.3
rain 133.5 49.5
palm 141.4 49.4
rain 149.3 49.3
rain 153.5 49.5
palm 3.4 52.4
palm 24.4 52.4
palm 44.4 52.4
rain 55.3 52.3
rain 72.5 52.5
rain 75.3 52.3
rain 112.5 52.5
rain 115.3 52.3
palm 184.4 52.4
rain 25.5 55.5
rain 45.5 55.5
palm 49.4 55.4
rain 73.3 55.3
palm 149.4 56.4
rain 153.3 56.3
rain 1.5 67.5
rain 6.3 67.3
palm 13.4 67.5
rain 21.5 67.5
rain 25.3 67.3
palm 33.4 67.5
rain 46.3 67.3
palm 73.4 67.5
rain 101.5 67.5
rain 105.3 67.3
rain 165.3 67.3
rain 15.5 70.5
rain 55.5 70.5
rain 75.5 70.5
rain 184.3 70.3
rain 71.3 76.3
palm 75.4 76.5
rain 91.3 76.3
rain 111.3 77.3
palm 116.4 77.5
palm 1.4 79.5
rain 69.3 79.3
rain 73.5 79.5
rain 11.5 83.5
rain 15.3 83.3
rain 35.3 83.3
palm 43.4 83.5
rain 55.3 82.3
rain 71.5 82.5
rain 75.3 82.3
palm 83.4 82.5
rain 91.5 82.5
rain 95.3 82.3
palm 103.4 82.5
rain 111.5 82.5
rain 115.3 82.3
rain 151.5 82.5
rain 155.3 82.3
palm 184.4 82.5
palm 70.4 85.5
rain 73.3 85.3
palm 149.4 85.5
rain 1.3 91.3
rain 41.3 91.3
rain 162.3 92.3
rain 184.5 94.5
rain 1.5 97.5
rain 6.3 98.3
palm 13.4 98.5
rain 21.5 98.5
rain 25.3 98.3
palm 33.4 98.5
rain 41.5 98.5
rain 45.3 98.3
palm 74.4 98.5
rain 102.5 98.5
rain 105.3 98.3
rain 146.3 98.3
rain 55.5 100.5
rain 75.5 101.5
rain 83.3 101.3
rain 184.3 100.3
palm 55.4 106.5
rain 59.5 106.5
rain 111.3 107.3
palm 1.4 109.5
rain 9.3 109.3
rain 29.3 109.3
rain 49.3 109.3
palm 61.4 109.5
rain 55.3 112.3
palm 63.4 113.5
rain 76.3 112.3
palm 83.4 113.5
rain 91.5 113.5
rain 95.3 113.3
palm 103.4 113.5
rain 111.5 113.5
rain 115.3 113.3
palm 123.4 113.5
rain 131.5 113.5
rain 135.3 113.3
palm 143.4 113.5
rain 151.5 113.5
rain 155.3 113.3
palm 163.4 113.5
rain 171.5 113.5
rain 175.3 113.3
palm 184.4 112.5
`);
