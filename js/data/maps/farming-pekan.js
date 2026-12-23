// Hand-designed map: Farming town, pekan size (60 to 250 founders). Drawn as rows of neighbourhoods in tools/map-plans.py and
// measured by tools/draw-maps.py: change the plan there and run it again, not this file. How to read it: js/data/town-maps.js.
//
// The idea: a market town among its fields. Padi and kampung houses lie all around, up and down the small river, with woods
// and hills at the edges and lakes for the water. The town itself is close together where the station road meets the bridge: the
// padang, two or three streets of shophouses, the food courts and the school, with a few terraces and flats behind. The rice mills
// and works stand beside the railway in the west.
LES.TownMaps.add('farming', 'pekan', `
size 198 116
river 4  0:85 21:94 42:103 64:98 87:91 116:106
centre 91 58

# streets: kind, h (east-west) or v (north-south), x, y, length, width
trunk h 0 62 198 4
street h 3 16 79 2
street h 3 31 192 2
street h 3 47 79 2
street h 3 80 79 2
street h 3 95 192 2
street h 3 111 79 2
street h 112 15 83 2
street h 112 46 83 2
street h 112 79 83 2
street h 112 110 83 2
street v 41 16 17 2
street v 3 16 33 2
street v 16 47 19 2
street v 44 47 19 2
street v 42 80 17 2
main v 79 16 97 3
street v 3 62 51 2
street v 153 15 18 2
street v 147 46 35 2
street v 112 15 97 2
street v 193 15 97 2
street v 150 95 17 2

# neighbourhoods: name | district letter | x y w h, then what stands in it
place Station Road | N | 0 54 14 8
rail 0 54 s 14x2
station 3 56 s
place Hill | m | 13 4 14 11
hill 13 4 s
place Padi Fields | A | 35 3 14 11
padi 35 3 s 14x6
kampung 35 11 s
kampung 40 10 s
kampung 46 11 s
place Park | P | 57 4 14 11
park 57 4 s
gym 66 6 s
place Wood | f | 8 19 14 11
forest 8 19 s
place Kampung | K | 25 19 14 10
kampung 25 20 s
kampung 30 19 s
kampung 36 20 s
kampung 26 26 s
kampung 31 25 s
kampung 36 26 s
place Taman | T | 46 19 13 10
terrace 46 19 s
terrace 47 23 s
terrace 46 27 s
place Lake | k | 62 19 14 11
lake 62 19 s
place Gateway Square | G | 7 38 13 8
depot 7 40 s
memorial 14 38 s
place Works | W | 22 37 14 9
construction 22 42 s
workshop 22 37 s
warehouse 30 37 s
place Taman 2 | T | 38 35 12 11
terrace 38 35 s
terrace 38 40 s
terrace 38 44 s
place Shophouses | S | 52 34 12 10
shoplot 52 34 s
shoplot 56 34 s
shoplot 60 34 s
shoplot 52 41 s
shoplot 56 41 s
shoplot 60 41 s
place Tech Corner | H | 65 36 13 10
techhub 65 36 s
shoplot 70 36 s
shoplot 74 36 s
shoplot 70 43 s
shoplot 74 43 s
place Park 2 | P | 19 50 14 11
gym 19 54 s
park 25 50 s
place Flats | F | 34 50 9 11
flat 34 50 s*
flat 34 56 s*
place Mall | M | 48 50 9 10
mall 48 50 s*
shoplot 48 57 s
shoplot 52 57 s
place Padang | g | 58 52 20 9
townhall 58 52 s
padang 67 52 s 11x9
place Works 2 | W | 8 70 14 9
construction 8 70 s
workshop 16 75 s
warehouse 8 75 s
place Factory | I | 25 71 12 8
factory 25 71 s
place Taman 3 | T | 40 67 17 12
terrace 40 67 e
terrace 45 68 s
terrace 45 74 s
place Shophouses 2 | S | 60 67 16 10
shoplot 60 74 s
shoplot 64 74 s
shoplot 68 74 s
shoplot 72 74 s
shoplot 62 68 s
shoplot 69 68 s
place Worship Row | J | 7 84 19 10
masjid 7 84 s
tokong 15 84 s
kuil 15 90 s
gereja 21 87 s
place Flats 2 | F | 28 83 12 10
flat 28 84 s
flat 35 83 s
place Justice Quarter | j | 47 83 15 11
police 47 83 s
jail 52 83 s
court 56 83 s
prison 47 88 s
rehab 58 88 s
place Food Court | D | 64 84 13 10
mamak 64 84 s
hawker 70 84 s
mamak 66 90 s
place School and Clinic | Q | 7 102 13 8
hospital 7 102 s
school 15 102 s
place Kampung 2 | K | 38 99 13 11
kampung 38 99 s
kampung 43 99 s
kampung 48 100 s
kampung 38 106 e
kampung 43 107 s
kampung 48 106 s
place Welfare Home | R | 53 101 13 9
welfare 53 102 s
flat 61 101 s
place Flats 3 | F | 68 99 9 11
flat 68 99 s*
flat 68 105 s*
place School and Clinic 2 | Q | 134 3 16 9
school 134 4 s*
hospital 143 3 s
place Padi Fields 2 | A | 158 3 15 11
padi 158 8 s 15x6
kampung 158 3 s
kampung 164 4 s
kampung 170 3 s
place Hill 2 | m | 176 3 14 11
hill 176 3 s
place Park 3 | P | 118 19 14 11
park 118 19 s
gym 127 21 s
place Bungalow Hill | B | 136 18 13 10
bungalow 136 18 s
bungalow 143 19 s
bungalow 137 24 s
bungalow 144 24 s
place Kampung 3 | K | 159 18 13 11
kampung 159 18 s
kampung 164 18 s
kampung 169 19 s
kampung 159 25 e
kampung 164 26 s
kampung 169 25 s
place Golf Club | Z | 176 19 14 11
golf 176 19 s
place Offices | O | 117 34 13 11
office 117 34 s
bank 123 34 s
bursa 123 40 s
place College and Library | E | 133 34 13 10
kolej 133 34 s
library 140 34 s
hall 136 40 s
place School and Clinic 3 | Q | 149 36 13 9
school 149 37 s
hospital 155 36 s
place Taman 4 | T | 165 39 25 6
terrace 165 39 s
terrace 178 39 s
terrace 171 43 s
place Food Court 2 | D | 116 52 14 9
hawker 116 56 s
mamak 124 52 s
mamak 125 57 s
place Worship Row 2 | J | 151 52 19 9
tokong 151 52 s
gereja 151 58 s
masjid 157 52 s
kuil 165 55 s
place Kampung 4 | K | 172 54 19 7
kampung 172 54 s
kampung 177 55 s
kampung 182 54 s
kampung 187 55 s
kampung 174 58 s
kampung 184 58 s
place Shophouses 3 | S | 116 67 15 11
shoplot 128 67 e
shoplot 128 71 e
shoplot 116 75 s
shoplot 120 75 s
shoplot 124 75 s
shoplot 120 68 s
place Dining Corner | Y | 133 67 12 10
finedine 133 67 s
spa 133 73 s
lounge 141 67 s
place Taman 5 | T | 151 67 13 10
terrace 151 67 s
terrace 152 71 s
terrace 151 75 s
place Night Out | V | 165 67 13 11
cinema 165 67 s
karaoke 172 67 s
bowling 165 74 s
futsal 172 73 s
place Condos | C | 179 67 13 10
condo 179 67 s
condo 184 68 s
condo 189 67 s
place Night Out 2 | V | 116 83 13 11
futsal 116 83 s
bowling 123 84 s
cinema 123 89 s
karaoke 116 90 s
place Condos 2 | C | 131 82 9 11
condo 131 82 s*
condo 131 86 s*
condo 131 90 s*
place Flats 4 | F | 142 88 20 6
flat 142 88 s*
flat 153 89 s*
place Campus | U | 164 85 13 9
university 164 85 s
place Wood 2 | f | 178 83 14 11
forest 178 83 s
place Lake 2 | k | 117 98 14 11
lake 117 98 s
place Kampung 5 | K | 155 98 14 10
kampung 155 99 s
kampung 160 98 s
kampung 166 99 s
kampung 156 105 s
kampung 161 104 s
kampung 166 105 s
place Padi Fields 3 | A | 172 99 18 10
padi 177 99 s 13x6
kampung 172 99 s
kampung 172 104 s
kampung 181 106 s

# plots the town grows on, in the order they are built
grow 132 49 palm
grow 117 3 scrub
grow 134 98 forest
grow 22 98 palm

# trees
palm 93.4 5.4
bush 83.4 6.4
bush 95.4 9.4
palm 86.4 11.4
palm 97.4 14.4
bush 88.4 15.4
bush 99.4 18.4
palm 90.4 20.4
palm 101.4 23.4
bush 92.4 24.4
bush 103.4 27.4
palm 95.4 29.4
bush 108.4 36.4
palm 99.4 38.4
palm 109.4 41.4
bush 100.4 42.4
palm 99.4 47.4
palm 109.4 50.4
bush 99.4 51.4
bush 108.4 54.4
palm 97.4 56.4
palm 106.4 59.4
bush 96.4 60.4
palm 103.4 68.4
bush 93.4 69.4
bush 101.4 72.4
palm 90.4 74.4
palm 99.4 77.4
bush 89.4 78.4
bush 98.4 81.4
palm 87.4 83.4
palm 97.4 86.4
bush 88.4 87.4
bush 98.4 90.4
palm 89.4 92.4
bush 103.4 99.4
palm 94.4 101.4
palm 106.4 104.4
bush 97.4 105.4
bush 109.4 108.4
palm 100.4 110.4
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
palm 185.4 1.4
rain 189.5 1.6
rain 3.5 4.5
palm 11.4 4.5
palm 31.4 4.5
palm 51.4 4.5
palm 71.4 4.5
rain 79.3 4.3
rain 99.3 4.3
rain 103.5 4.5
palm 111.4 4.5
palm 132.4 4.5
palm 151.4 4.5
palm 191.4 4.5
rain 1.5 7.5
rain 5.3 7.3
palm 33.4 7.5
palm 53.4 7.5
palm 73.4 7.5
rain 101.5 7.5
rain 105.3 7.3
palm 113.4 7.5
palm 153.4 7.5
palm 174.4 7.5
palm 193.4 7.5
rain 3.3 10.4
rain 44.3 10.4
rain 55.5 10.6
rain 75.5 10.6
palm 79.4 10.5
rain 83.3 10.4
palm 99.4 10.5
rain 103.3 10.4
rain 115.5 10.6
rain 135.5 10.6
palm 140.4 10.5
rain 155.5 10.6
rain 195.5 10.6
palm 196.4 16.4
palm 1.4 19.4
rain 34.5 19.6
palm 102.4 19.4
rain 109.3 19.4
rain 129.3 19.4
rain 133.5 19.6
rain 149.3 19.4
rain 173.5 19.6
palm 23.4 22.4
palm 44.4 22.4
palm 83.4 22.4
palm 104.4 22.4
rain 115.3 22.4
rain 135.3 23.4
rain 151.5 22.6
rain 156.3 22.4
palm 163.4 23.4
rain 172.5 23.6
rain 191.5 22.6
rain 196.3 22.4
rain 6.5 25.6
rain 45.5 25.6
rain 85.5 25.6
palm 89.4 25.4
rain 106.5 25.6
palm 109.4 25.4
rain 133.3 26.4
palm 150.4 25.4
rain 173.3 26.4
rain 1.3 31.4
palm 11.4 34.4
rain 19.3 34.3
rain 23.5 34.5
palm 31.4 34.4
palm 71.4 34.4
rain 83.5 34.5
palm 91.4 34.4
palm 131.4 34.4
palm 151.4 34.4
rain 159.3 34.3
rain 163.5 34.5
palm 171.4 34.4
rain 179.3 34.3
rain 183.5 34.5
palm 191.4 34.4
rain 1.5 37.5
rain 6.3 37.3
rain 41.5 38.5
rain 46.3 38.3
rain 85.3 37.3
palm 93.4 37.4
rain 165.3 37.3
palm 173.4 37.4
rain 181.5 37.5
rain 185.3 37.3
rain 75.5 41.5
rain 83.3 40.3
rain 95.5 40.5
rain 115.5 40.5
rain 143.3 41.3
rain 163.3 40.3
rain 196.5 40.5
rain 91.3 46.3
palm 95.4 46.4
palm 196.4 46.4
palm 1.4 49.4
rain 9.3 50.3
rain 13.5 50.5
palm 21.4 50.4
palm 61.4 50.4
rain 69.3 50.3
rain 73.5 50.5
rain 89.3 49.3
rain 93.5 49.5
palm 121.4 49.4
rain 129.3 49.3
rain 150.3 49.3
rain 153.5 49.5
palm 161.4 49.4
rain 169.3 49.3
rain 173.5 49.5
palm 181.4 49.4
rain 189.3 49.3
palm 3.4 52.4
palm 83.4 52.4
rain 91.5 52.5
rain 95.3 52.3
rain 115.3 52.3
rain 171.5 52.5
rain 175.3 52.3
palm 183.4 52.4
rain 191.5 52.5
rain 196.3 52.3
rain 85.5 55.5
palm 89.4 55.4
rain 93.3 55.3
palm 130.4 55.4
rain 1.5 67.5
rain 6.3 67.3
palm 13.4 67.5
rain 21.5 67.5
rain 25.3 67.3
palm 33.4 67.5
palm 74.4 67.5
rain 85.3 67.3
rain 106.3 67.3
rain 125.3 67.3
rain 23.3 70.3
rain 43.3 70.3
rain 55.5 71.5
palm 59.4 70.5
rain 75.5 70.5
rain 83.3 70.3
rain 104.3 71.3
rain 115.5 70.5
rain 196.5 70.5
palm 55.4 77.5
rain 131.3 76.3
palm 196.4 76.5
palm 1.4 79.5
palm 102.4 79.5
rain 109.3 79.3
palm 23.4 83.5
palm 83.4 82.5
palm 103.4 82.5
palm 123.4 82.5
palm 143.4 82.5
rain 151.5 82.5
rain 155.3 82.3
palm 163.4 82.5
rain 171.5 82.5
rain 175.3 82.3
rain 196.3 82.3
rain 26.5 85.5
rain 45.5 85.5
rain 85.5 86.5
rain 105.5 85.5
palm 109.4 85.5
rain 145.5 85.5
palm 149.4 85.5
rain 153.3 85.3
rain 1.3 91.3
rain 21.3 92.3
palm 25.4 91.5
palm 45.4 91.5
palm 85.4 91.5
rain 101.3 91.3
palm 105.4 91.5
rain 109.5 91.5
rain 1.5 97.5
rain 6.3 98.3
palm 13.4 98.5
palm 53.4 98.5
rain 61.5 98.5
rain 65.3 98.3
rain 85.3 98.3
rain 106.3 98.3
palm 153.4 98.5
rain 16.5 100.5
palm 19.4 100.5
rain 56.5 100.5
rain 83.3 101.3
rain 115.5 100.5
rain 164.3 100.3
rain 196.5 100.5
rain 52.3 106.3
palm 55.4 107.5
rain 59.5 106.5
rain 91.3 106.3
palm 115.4 106.5
rain 132.3 106.3
palm 176.4 106.5
rain 179.5 106.5
rain 191.3 106.3
palm 196.4 106.5
palm 1.4 109.5
rain 89.3 109.3
rain 93.5 109.5
palm 83.4 112.5
rain 91.5 112.5
rain 95.3 112.3
rain 112.5 113.5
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
palm 183.4 113.5
rain 191.5 113.5
rain 196.3 112.3
`);
