// Hand-designed map: Industrial town, pekan size (60 to 250 founders). Drawn as rows of neighbourhoods in tools/map-plans.py and
// measured by tools/draw-maps.py: change the plan there and run it again, not this file. How to read it: js/data/town-maps.js.
//
// The idea: a town that works. The railway and the main road serve one long belt of factories and works in the south, on both
// banks. A green belt of woods, lakes and playing fields keeps it away from the homes: rows of terraces and workers' flats in the
// north-west, each with its food courts and shops, the old centre by the bridge, and a small hill of bungalows upwind in the
// north-east.
LES.TownMaps.add('industrial', 'pekan', `
size 194 116
river 5  0:111 29:116 58:121 87:116 116:123
centre 83 53

# streets: kind, h (east-west) or v (north-south), x, y, length, width
trunk h 0 62 194 4
street h 3 16 105 2
street h 3 31 188 2
street h 3 47 105 2
street h 3 80 105 2
street h 3 95 188 2
street h 3 111 105 2
street h 130 15 61 2
street h 130 46 61 2
street h 130 79 61 2
street h 130 110 61 2
street v 45 16 17 2
street v 3 16 33 2
street v 58 31 18 2
street v 16 47 19 2
street v 43 47 19 2
street v 71 47 50 2
main v 105 16 97 3
street v 3 62 51 2
street v 46 95 18 2
street v 130 15 97 2
street v 189 15 97 2

# neighbourhoods: name | district letter | x y w h, then what stands in it
place Station Road | N | 0 54 14 8
rail 0 54 s 14x2
station 3 56 s
place Padi Fields | A | 9 4 14 11
padi 9 4 s 14x6
kampung 9 12 s
kampung 14 11 s
kampung 20 12 s
place Kampung | K | 27 3 14 10
kampung 27 4 s
kampung 32 3 s
kampung 38 4 s
kampung 28 10 s
kampung 33 9 s
kampung 38 10 s
place Kampung 2 | K | 51 6 17 9
kampung 51 6 e
kampung 51 11 s
kampung 57 7 s
kampung 58 12 s
kampung 64 6 s
kampung 64 11 e
place Park | P | 72 4 14 11
park 72 4 s
gym 81 6 s
place School and Clinic | Q | 89 7 13 8
hospital 89 7 s
school 97 7 s
place Shophouses | S | 10 20 12 10
shoplot 10 20 s
shoplot 14 20 s
shoplot 18 20 s
shoplot 10 27 s
shoplot 14 27 s
shoplot 18 27 s
place Taman | T | 27 19 13 10
terrace 27 19 s
terrace 28 23 s
terrace 27 27 s
place Park 2 | P | 70 19 14 11
gym 70 23 s
park 76 19 s
place Food Court | D | 88 19 13 10
mamak 88 19 s
hawker 94 19 s
mamak 90 25 s
place Taman 2 | T | 7 35 12 11
terrace 7 35 s
terrace 7 40 s
terrace 7 44 s
place Park 3 | P | 21 34 14 11
park 21 34 s
gym 30 36 s
place Padang | g | 37 37 20 9
townhall 37 37 s
padang 46 37 s 11x9
place Tech Corner | H | 62 34 13 10
techhub 62 34 s
shoplot 67 34 s
shoplot 71 34 s
shoplot 67 41 s
shoplot 71 41 s
place Offices | O | 77 35 13 11
office 77 35 s
bank 83 35 s
bursa 83 41 s
place Dining Corner | Y | 92 34 12 10
finedine 92 34 s
spa 92 40 s
lounge 100 34 s
place Gateway Square | G | 19 53 13 8
depot 19 55 s
memorial 26 53 s
place Flats | F | 33 50 9 11
flat 33 50 s*
flat 33 56 s*
place Mall | M | 46 50 11 9
mall 46 50 s
shoplot 53 50 s
shoplot 53 56 s
place Shophouses 2 | S | 58 51 12 10
shoplot 58 51 s
shoplot 62 51 s
shoplot 66 51 s
shoplot 58 58 s
shoplot 62 58 s
shoplot 66 58 s
place Offices 2 | O | 74 51 15 10
office 74 51 s*
office 74 57 s*
bank 85 54 s
place Flats 2 | F | 8 69 12 10
flat 8 70 s
flat 15 69 s
place Welfare Home | R | 23 70 13 9
welfare 23 71 s
flat 31 70 s
place Shophouses 3 | S | 39 68 15 11
shoplot 51 68 e
shoplot 51 72 e
shoplot 39 76 s
shoplot 43 76 s
shoplot 47 76 s
shoplot 43 69 s
place Night Out | V | 56 67 13 11
cinema 56 67 s
karaoke 63 67 s
bowling 56 74 s
futsal 63 73 s
place Food Court 2 | D | 75 70 14 9
hawker 75 74 s
mamak 83 70 s
mamak 84 75 s
place Wood | f | 90 68 14 11
forest 90 68 s
place Worship Row | J | 10 84 19 10
masjid 10 84 s
tokong 18 84 s
kuil 18 90 s
gereja 24 87 s
place School and Clinic 2 | Q | 33 83 16 9
school 33 84 s*
hospital 42 83 s
place Factory | I | 75 86 12 8
factory 75 86 s
place Lake | k | 89 83 14 11
lake 89 83 s
place Factory 2 | I | 10 100 14 10
factory 11 101 s
place Factory 3 | I | 29 102 12 8
factory 29 102 s
place Works | W | 53 101 14 9
construction 53 106 s
workshop 53 101 s
warehouse 61 101 s
place Factory 4 | I | 71 100 14 10
factory 72 101 s
place Factory 5 | I | 89 102 12 8
factory 89 102 s
place Condos | C | 136 4 13 10
condo 136 4 s
condo 141 5 s
condo 146 4 s
place Hill | m | 153 3 14 11
hill 153 3 s
place Hill 2 | m | 171 3 14 11
hill 171 3 s
place Condos 2 | C | 138 19 9 11
condo 138 19 s*
condo 138 23 s*
condo 138 27 s*
place Golf Club | Z | 152 18 14 11
golf 152 18 s
place Bungalow Hill | B | 171 20 13 10
bungalow 171 20 s
bungalow 178 21 s
bungalow 172 26 s
bungalow 179 26 s
place College and Library | E | 136 35 13 10
kolej 136 35 s
library 143 35 s
hall 139 41 s
place Taman 3 | T | 153 34 16 10
terrace 153 34 s
terrace 157 38 s
terrace 154 42 s
place Campus | U | 173 36 13 9
university 173 36 s
place Condos 3 | C | 135 51 14 10
condo 135 51 e*
condo 140 52 e*
condo 145 51 e*
place School and Clinic 3 | Q | 152 52 13 9
school 152 53 s
hospital 158 52 s
place Worship Row 2 | J | 168 52 19 9
tokong 168 52 s
gereja 168 58 s
masjid 174 52 s
kuil 182 55 s
place Night Out 2 | V | 136 67 13 11
futsal 136 67 s
bowling 143 68 s
cinema 143 73 s
karaoke 136 74 s
place Wood 2 | f | 153 67 14 11
forest 153 67 s
place Justice Quarter | j | 171 67 15 11
police 171 67 s
jail 176 67 s
court 180 67 s
prison 171 72 s
rehab 182 72 s
place Works 2 | W | 154 85 14 9
construction 154 85 s
workshop 162 90 s
warehouse 154 90 s
place Lake 2 | k | 172 83 14 11
lake 172 83 s
place Works 3 | W | 136 100 14 9
construction 136 105 s
workshop 136 100 s
warehouse 144 100 s
place Works 4 | W | 154 98 14 9
construction 154 98 s
workshop 162 103 s
warehouse 154 103 s
place Flats 3 | F | 171 100 15 9
flat 171 100 e*
flat 177 103 s*

# plots the town grows on, in the order they are built
grow 90 50 palm
grow 52 19 scrub
grow 53 83 forest
grow 136 83 palm

# trees
palm 119.4 5.4
bush 108.4 6.4
bush 120.4 9.4
palm 109.4 11.4
palm 121.4 14.4
bush 110.4 15.4
bush 121.4 18.4
palm 111.4 20.4
palm 122.4 23.4
bush 112.4 24.4
bush 123.4 27.4
palm 113.4 29.4
bush 125.4 36.4
palm 114.4 38.4
palm 126.4 41.4
bush 115.4 42.4
bush 127.4 45.4
palm 116.4 47.4
bush 117.4 51.4
palm 117.4 56.4
bush 117.4 60.4
palm 127.4 68.4
bush 116.4 69.4
bush 126.4 72.4
palm 114.4 74.4
palm 125.4 77.4
bush 113.4 78.4
bush 124.4 81.4
palm 113.4 83.4
palm 123.4 86.4
bush 113.4 87.4
bush 124.4 90.4
palm 113.4 92.4
bush 126.4 99.4
palm 116.4 101.4
palm 127.4 104.4
bush 117.4 105.4
palm 118.4 110.4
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
rain 81.3 1.4
palm 85.4 1.4
rain 89.5 1.6
rain 101.3 1.4
palm 105.4 1.4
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
palm 185.4 1.4
rain 189.5 1.6
rain 3.5 4.5
rain 24.5 4.5
rain 43.5 4.5
palm 51.4 4.5
rain 59.3 4.3
rain 63.5 4.5
rain 83.5 4.5
palm 91.4 4.5
rain 99.3 4.3
rain 103.5 4.5
rain 123.5 4.5
palm 131.4 4.5
palm 151.4 4.5
palm 191.4 4.5
rain 1.5 7.5
rain 5.3 7.3
rain 25.3 7.3
rain 42.5 7.5
rain 45.3 7.3
rain 61.5 7.5
rain 105.3 7.3
rain 125.3 7.3
palm 133.4 7.5
rain 186.3 7.3
rain 3.3 10.4
rain 24.3 10.4
rain 43.3 10.4
rain 55.5 10.6
rain 103.3 10.4
rain 123.3 10.4
rain 192.3 16.4
palm 1.4 19.4
palm 41.4 19.4
rain 49.3 19.4
rain 69.3 19.4
rain 73.5 19.6
palm 102.4 19.4
rain 133.5 19.6
rain 149.3 19.4
rain 169.3 19.4
palm 181.4 19.4
palm 23.4 22.4
palm 43.4 22.4
palm 103.4 22.4
rain 135.3 22.4
palm 184.4 22.4
rain 192.5 22.6
rain 6.5 25.6
palm 9.4 25.4
rain 13.3 25.4
rain 25.5 25.6
palm 49.4 25.4
rain 85.5 25.6
palm 109.4 25.4
rain 126.5 25.6
rain 133.3 25.4
palm 149.4 25.4
palm 169.4 25.4
rain 185.5 25.6
rain 1.3 31.4
palm 31.4 34.4
rain 39.3 34.3
rain 43.5 34.5
palm 51.4 34.4
palm 111.4 34.4
palm 151.4 34.4
palm 171.4 34.4
rain 179.3 34.3
rain 183.5 34.5
palm 192.4 34.4
rain 1.5 37.5
rain 6.3 38.3
palm 133.4 37.4
palm 153.4 37.4
rain 135.5 41.5
rain 155.5 40.5
rain 111.3 46.3
rain 192.3 46.3
palm 1.4 49.4
rain 9.3 50.3
rain 13.5 50.5
palm 21.4 50.4
rain 29.3 50.3
rain 109.3 49.3
rain 113.5 49.5
rain 133.5 49.5
palm 141.4 49.4
rain 149.3 49.3
rain 153.5 49.5
palm 161.4 49.4
rain 169.3 49.3
rain 173.5 49.5
palm 181.4 49.4
palm 3.4 52.4
palm 24.4 52.4
rain 111.5 52.5
palm 183.4 52.4
rain 192.5 52.5
rain 65.5 56.5
palm 69.4 56.4
palm 109.4 55.4
rain 113.3 55.3
rain 133.3 55.3
palm 150.4 55.4
rain 166.5 55.5
rain 1.5 67.5
rain 6.3 67.3
palm 13.4 67.5
rain 21.5 67.5
rain 25.3 67.3
palm 33.4 67.5
rain 41.5 67.5
rain 45.3 67.3
palm 74.4 67.5
rain 81.5 67.5
rain 85.3 67.3
palm 113.4 67.5
palm 133.4 67.5
palm 39.4 70.5
rain 75.5 70.5
palm 79.4 70.5
rain 52.3 77.3
rain 151.3 76.3
rain 192.3 76.3
palm 1.4 79.5
rain 109.3 79.3
palm 24.4 83.5
rain 31.5 83.5
rain 51.5 83.5
rain 75.3 83.3
palm 83.4 83.5
rain 151.5 82.5
rain 155.3 82.3
palm 163.4 82.5
rain 192.5 82.5
rain 6.5 85.5
palm 30.4 86.5
palm 50.4 86.5
palm 69.4 85.5
palm 109.4 85.5
rain 126.5 85.5
rain 133.3 85.3
palm 169.4 85.5
rain 1.3 91.3
palm 6.4 91.5
palm 25.4 92.5
rain 29.5 91.5
rain 41.3 92.3
rain 50.5 91.5
rain 69.5 91.5
rain 109.5 91.5
rain 169.5 91.5
palm 192.4 94.5
rain 1.5 97.5
rain 6.3 98.3
palm 13.4 98.5
rain 21.5 98.5
rain 25.3 98.3
palm 33.4 98.5
rain 41.5 98.5
palm 53.4 98.5
rain 61.5 98.5
rain 65.3 98.3
palm 73.4 98.5
rain 81.5 98.5
rain 85.3 98.3
palm 93.4 98.5
rain 101.5 98.5
palm 113.4 98.5
palm 133.4 98.5
rain 141.5 98.5
rain 145.3 98.3
palm 173.4 98.5
rain 181.5 98.5
rain 185.3 98.3
rain 24.3 101.3
rain 36.5 100.5
rain 44.3 100.3
rain 96.5 100.5
rain 103.3 101.3
palm 179.4 101.5
rain 183.3 101.3
rain 51.3 106.3
rain 111.3 106.3
rain 151.3 106.3
rain 192.3 106.3
palm 1.4 109.5
rain 9.3 109.3
palm 42.4 109.5
rain 49.3 109.3
rain 69.3 109.3
palm 102.4 109.5
rain 109.3 109.3
rain 113.5 109.5
rain 111.5 112.5
rain 115.3 112.3
rain 131.5 113.5
rain 135.3 113.3
palm 143.4 113.5
rain 151.5 113.5
rain 155.3 113.3
palm 163.4 113.5
rain 171.5 113.5
rain 175.3 113.3
palm 183.4 113.5
rain 192.5 112.5
`);
