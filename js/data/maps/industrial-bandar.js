// Hand-designed map: Industrial town, bandar size (250 to 700 founders). Drawn as rows of neighbourhoods in tools/map-plans.py and
// measured by tools/draw-maps.py: change the plan there and run it again, not this file. How to read it: js/data/town-maps.js.
//
// The idea: a town that works. The railway and the main road serve one long belt of factories and works in the south, on both
// banks. A green belt of woods, lakes and playing fields keeps it away from the homes: rows of terraces and workers' flats in the
// north-west, each with its food courts and shops, the old centre by the bridge, and a small hill of bungalows upwind in the
// north-east.
LES.TownMaps.add('industrial', 'bandar', `
size 264 147
river 6  0:174 37:158 74:169 110:158 147:145
centre 113 79

# streets: kind, h (east-west) or v (north-south), x, y, length, width
trunk h 0 62 264 4
street h 3 16 149 2
street h 3 31 258 2
street h 3 47 149 2
street h 3 80 149 2
street h 3 95 258 2
street h 3 111 149 2
street h 3 126 258 2
street h 3 142 136 2
street h 183 15 78 2
street h 183 46 78 2
street h 183 79 78 2
street h 183 110 78 2
street h 161 141 100 2
street v 39 16 17 2
street v 3 16 33 2
street v 91 16 33 2
street v 52 31 35 2
street v 16 47 19 2
street v 104 47 19 2
street v 85 62 20 2
street v 40 80 17 2
street v 66 80 17 2
street v 107 80 17 2
main v 149 16 97 3
street v 82 95 18 2
street v 3 62 82 2
main v 136 111 33 3
street v 53 126 18 2
street v 89 126 18 2
street v 220 15 18 2
street v 221 46 20 2
street v 208 62 19 2
street v 225 95 17 2
street v 183 15 113 2
street v 259 15 128 2
street v 161 126 17 2
street v 200 126 17 2

# neighbourhoods: name | district letter | x y w h, then what stands in it
place Station Road | N | 0 54 14 8
rail 0 54 s 14x2
station 3 56 s
place Factory | I | 18 7 12 8
factory 18 7 s
place Factory 2 | I | 43 3 14 10
factory 44 4 s
place Factory 3 | I | 81 7 12 8
factory 81 7 s
place Factory 4 | I | 103 5 14 10
factory 104 6 s
place Factory 5 | I | 127 7 12 8
factory 127 7 s
place Factory 6 | I | 8 20 14 10
factory 9 21 s
place Factory 7 | I | 25 22 12 8
factory 25 22 s
place Factory 8 | I | 61 20 14 10
factory 62 21 s
place Factory 9 | I | 77 22 12 8
factory 77 22 s
place School and Clinic | Q | 96 22 13 8
hospital 96 22 s
school 104 22 s
place Worship Row | J | 112 19 19 10
masjid 112 19 s
tokong 120 19 s
kuil 120 25 s
gereja 126 22 s
place Works | W | 133 21 14 9
construction 133 26 s
workshop 133 21 s
warehouse 141 21 s
place Lake | k | 8 35 14 11
lake 8 35 s
place Flats | F | 25 34 9 11
flat 25 34 s*
flat 25 40 s*
place Factory 10 | I | 36 36 14 10
factory 37 37 s
place Lake 2 | k | 57 34 14 11
lake 57 34 s
place Wood | f | 74 35 14 11
forest 74 35 s
place Park | P | 115 34 14 11
park 115 34 s
gym 124 36 s
place Night Out | V | 133 35 13 11
cinema 133 35 s
karaoke 140 35 s
bowling 133 42 s
futsal 140 41 s
place Gateway Square | G | 20 53 13 8
depot 20 55 s
memorial 27 53 s
place School and Clinic 2 | Q | 35 50 16 9
school 35 51 s*
hospital 44 50 s
place Welfare Home | R | 57 50 13 9
welfare 57 51 s
flat 65 50 s
place Park 2 | P | 88 50 14 11
gym 88 54 s
park 94 50 s
place Shophouses | S | 108 51 12 10
shoplot 108 51 s
shoplot 112 51 s
shoplot 116 51 s
shoplot 108 58 s
shoplot 112 58 s
shoplot 116 58 s
place Food Court | D | 121 50 13 10
mamak 121 50 s
hawker 127 50 s
mamak 123 56 s
place Tech Corner | H | 135 51 13 10
techhub 135 51 s
shoplot 140 51 s
shoplot 144 51 s
shoplot 140 58 s
shoplot 144 58 s
place Flats 2 | F | 7 69 12 10
flat 7 70 s
flat 14 69 s
place Padang | g | 21 70 20 9
townhall 21 70 s
padang 30 70 s 11x9
place Night Out 2 | V | 43 68 13 11
futsal 43 68 s
bowling 50 69 s
cinema 50 74 s
karaoke 43 75 s
place Shophouses 2 | S | 57 67 12 10
shoplot 57 67 s
shoplot 61 67 s
shoplot 65 67 s
shoplot 57 74 s
shoplot 61 74 s
shoplot 65 74 s
place Tech Corner 2 | H | 70 69 14 10
techhub 80 69 s
shoplot 70 70 s
shoplot 75 70 s
shoplot 70 76 s
shoplot 74 76 s
place Night Out 3 | V | 105 68 13 11
cinema 105 68 s
karaoke 112 68 s
bowling 105 75 s
futsal 112 74 s
place School and Clinic 3 | Q | 120 70 13 9
school 120 71 s
hospital 126 70 s
place Night Out 4 | V | 135 68 13 11
cinema 135 68 s
karaoke 142 68 s
bowling 135 75 s
futsal 142 74 s
place Flats 3 | F | 6 83 9 11
flat 6 83 s*
flat 6 89 s*
place Taman | T | 16 83 13 10
terrace 16 83 s
terrace 17 87 s
terrace 16 91 s
place Flats 4 | F | 30 83 9 11
flat 30 83 s*
flat 30 89 s*
place Flats 5 | F | 43 83 9 11
flat 43 83 s*
flat 43 89 s*
place Shophouses 3 | S | 53 84 12 10
shoplot 53 84 s
shoplot 57 84 s
shoplot 61 84 s
shoplot 53 91 s
shoplot 57 91 s
shoplot 61 91 s
place Food Court 2 | D | 70 85 14 9
hawker 70 89 s
mamak 78 85 s
mamak 79 90 s
place Mall | M | 85 83 11 9
mall 85 83 s
shoplot 92 83 s
shoplot 92 89 s
place Mall 2 | M | 97 84 9 10
mall 97 84 s*
shoplot 97 91 s
shoplot 101 91 s
place Offices | O | 111 83 13 11
office 111 83 s
bank 117 83 s
bursa 117 89 s
place College and Library | E | 125 84 13 10
kolej 125 84 s
library 132 84 s
hall 128 90 s
place Condos | C | 139 83 9 11
condo 139 83 s*
condo 139 87 s*
condo 139 91 s*
place Taman 2 | T | 7 99 12 11
terrace 7 99 s
terrace 7 104 s
terrace 7 108 s
place Shophouses 4 | S | 21 98 12 10
shoplot 21 98 s
shoplot 25 98 s
shoplot 29 98 s
shoplot 21 105 s
shoplot 25 105 s
shoplot 29 105 s
place School and Clinic 4 | Q | 35 102 13 8
hospital 35 102 s
school 43 102 s
place Taman 3 | T | 64 98 17 12
terrace 64 98 e
terrace 69 99 s
terrace 69 105 s
place Offices 2 | O | 86 98 15 10
office 86 98 s*
office 86 104 s*
bank 97 101 s
place Park 3 | P | 103 99 14 11
park 103 99 s
gym 112 101 s
place Shophouses 5 | S | 119 98 12 10
shoplot 119 98 s
shoplot 123 98 s
shoplot 127 98 s
shoplot 119 105 s
shoplot 123 105 s
shoplot 127 105 s
place Offices 3 | O | 132 99 16 11
office 132 99 s
office 138 100 s
bank 144 104 s
place Taman 4 | T | 7 114 12 11
terrace 7 114 s
terrace 7 119 s
terrace 7 123 s
place Shophouses 6 | S | 21 114 16 10
shoplot 21 121 s
shoplot 25 121 s
shoplot 29 121 s
shoplot 33 121 s
shoplot 23 115 s
shoplot 30 115 s
place Park 4 | P | 39 114 14 11
gym 39 118 s
park 45 114 s
place Food Court 3 | D | 55 114 12 11
hawker 55 114 s
mamak 55 121 s
mamak 63 115 e
place Worship Row 2 | J | 69 116 19 9
tokong 69 116 s
gereja 69 122 s
masjid 75 116 s
kuil 83 119 s
place Taman 5 | T | 90 114 13 10
terrace 90 114 s
terrace 91 118 s
terrace 90 122 s
place Food Court 4 | D | 105 115 13 10
mamak 105 115 s
hawker 111 115 s
mamak 107 121 s
place Park 5 | P | 120 114 14 11
park 120 114 s
gym 129 116 s
place Kampung | K | 7 131 14 10
kampung 7 132 s
kampung 12 131 s
kampung 18 132 s
kampung 8 138 s
kampung 13 137 s
kampung 18 138 s
place Padi Fields | A | 22 129 14 11
padi 22 129 s 14x6
kampung 22 137 s
kampung 27 136 s
kampung 33 137 s
place Shophouses 7 | S | 37 130 15 11
shoplot 49 130 e
shoplot 49 134 e
shoplot 37 138 s
shoplot 41 138 s
shoplot 45 138 s
shoplot 41 131 s
place Kampung 2 | K | 57 132 17 9
kampung 57 132 e
kampung 57 137 s
kampung 63 133 s
kampung 64 138 s
kampung 70 132 s
kampung 70 137 e
place Kampung 3 | K | 75 130 13 11
kampung 75 130 s
kampung 80 130 s
kampung 85 131 s
kampung 75 137 e
kampung 80 138 s
kampung 85 137 s
place Taman 6 | T | 93 130 12 11
terrace 93 130 s
terrace 93 135 s
terrace 93 139 s
place Kampung 4 | K | 107 129 13 11
kampung 107 129 s
kampung 112 129 s
kampung 117 130 s
kampung 107 136 e
kampung 112 137 s
kampung 117 136 s
place Works 2 | W | 188 5 14 9
construction 188 5 s
workshop 196 10 s
warehouse 188 10 s
place Works 3 | W | 204 3 14 9
construction 204 8 s
workshop 204 3 s
warehouse 212 3 s
place School and Clinic 5 | Q | 225 3 16 9
school 225 4 s*
hospital 234 3 s
place Works 4 | W | 243 5 14 9
construction 243 5 s
workshop 251 10 s
warehouse 243 10 s
place Works 5 | W | 188 21 14 9
construction 188 26 s
workshop 188 21 s
warehouse 196 21 s
place Works 6 | W | 204 21 14 9
construction 204 21 s
workshop 212 26 s
warehouse 204 26 s
place Works 7 | W | 225 21 14 9
construction 225 26 s
workshop 225 21 s
warehouse 233 21 s
place Works 8 | W | 242 21 14 9
construction 242 21 s
workshop 250 26 s
warehouse 242 26 s
place Lake 3 | k | 187 34 14 11
lake 187 34 s
place Lake 4 | k | 219 34 14 11
lake 219 34 s
place Flats 6 | F | 234 34 9 11
flat 234 34 s*
flat 234 40 s*
place Wood 2 | f | 244 34 14 11
forest 244 34 s
place Worship Row 3 | J | 187 51 19 10
masjid 187 51 s
tokong 195 51 s
kuil 195 57 s
gereja 201 54 s
place Taman 7 | T | 208 49 12 11
terrace 208 49 s
terrace 208 54 s
terrace 208 58 s
place Flats 7 | F | 225 52 15 9
flat 225 52 e*
flat 231 55 s*
place Justice Quarter | j | 242 50 15 11
police 242 50 s
jail 247 50 s
court 251 50 s
prison 242 55 s
rehab 253 55 s
place Flats 8 | F | 187 67 9 11
flat 187 67 s*
flat 187 73 s*
place Condos 2 | C | 198 67 9 11
condo 198 67 s*
condo 198 71 s*
condo 198 75 s*
place College and Library 2 | E | 213 67 13 10
hall 213 67 s
library 213 72 s
kolej 220 70 s
place Condos 3 | C | 228 68 14 10
condo 228 68 e*
condo 233 69 e*
condo 238 68 e*
place Campus | U | 244 67 13 9
university 244 67 s
place Dining Corner | Y | 187 84 12 10
finedine 187 84 s
spa 187 90 s
lounge 195 84 s
place Condos 4 | C | 201 82 9 11
condo 201 82 s*
condo 201 86 s*
condo 201 90 s*
place Taman 8 | T | 212 83 12 11
terrace 212 83 s
terrace 212 88 s
terrace 212 92 s
place Taman 9 | T | 226 82 16 10
terrace 226 82 s
terrace 230 86 s
terrace 227 90 s
place Taman 10 | T | 187 98 12 11
terrace 187 98 s
terrace 187 103 s
terrace 187 107 s
place Condos 5 | C | 215 98 9 11
condo 215 98 s*
condo 215 102 s*
condo 215 106 s*
place School and Clinic 6 | Q | 229 98 13 9
school 229 99 s
hospital 235 98 s
place Golf Club | Z | 244 98 14 11
golf 244 98 s
place Condos 6 | C | 187 114 9 11
condo 187 114 s*
condo 187 118 s*
condo 187 122 s*
place Worship Row 4 | J | 198 113 19 10
masjid 198 113 s
tokong 206 113 s
kuil 206 119 s
gereja 212 116 s
place Condos 7 | C | 219 114 9 11
condo 219 114 s*
condo 219 118 s*
condo 219 122 s*
place Bungalow Hill | B | 230 113 13 10
bungalow 230 113 s
bungalow 237 114 s
bungalow 231 119 s
bungalow 238 119 s
place Bungalow Hill 2 | B | 245 114 12 11
bungalow 245 114 e
bungalow 251 114 s
bungalow 245 121 s
bungalow 252 120 e
place Food Court 5 | D | 166 131 14 9
hawker 166 135 s
mamak 174 131 s
mamak 175 136 s
place Hill | m | 183 129 14 11
hill 183 129 s
place Hill 2 | m | 205 129 14 11
hill 205 129 s
place Bungalow Hill 3 | B | 222 131 19 9
bungalow 222 131 s
bungalow 229 131 s
bungalow 236 132 s
bungalow 226 136 s
place Hill 3 | m | 243 129 14 11
hill 243 129 s

# plots the town grows on, in the order they are built
grow 89 67 palm
grow 97 35 scrub
grow 72 50 forest
grow 121 130 palm
grow 49 98 scrub
grow 44 19 forest
grow 200 98 palm
grow 203 34 scrub
grow 244 83 forest

# trees
palm 181.4 5.4
bush 169.4 6.4
bush 179.4 9.4
palm 166.4 11.4
palm 176.4 14.4
bush 164.4 15.4
bush 174.4 18.4
palm 161.4 20.4
palm 171.4 23.4
bush 159.4 24.4
bush 169.4 27.4
palm 156.4 29.4
bush 167.4 36.4
palm 154.4 38.4
palm 167.4 41.4
bush 155.4 42.4
bush 167.4 45.4
palm 156.4 47.4
palm 169.4 50.4
bush 158.4 51.4
bush 171.4 54.4
palm 160.4 56.4
palm 173.4 59.4
bush 162.4 60.4
palm 177.4 68.4
bush 165.4 69.4
bush 177.4 72.4
palm 166.4 74.4
palm 177.4 77.4
bush 165.4 78.4
bush 177.4 81.4
palm 164.4 83.4
palm 176.4 86.4
bush 163.4 87.4
bush 174.4 90.4
palm 162.4 92.4
bush 171.4 99.4
palm 158.4 101.4
palm 169.4 104.4
bush 156.4 105.4
bush 167.4 108.4
palm 155.4 110.4
palm 165.4 113.4
bush 153.4 114.4
bush 164.4 117.4
palm 151.4 119.4
palm 162.4 122.4
bush 150.4 123.4
palm 158.4 131.4
bush 146.4 132.4
bush 157.4 135.4
palm 144.4 137.4
palm 155.4 140.4
bush 143.4 141.4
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
rain 182.3 2.3
palm 185.4 1.4
rain 189.5 1.6
rain 201.3 1.4
palm 205.4 1.4
rain 209.5 1.6
rain 221.3 1.4
palm 225.4 1.4
rain 229.5 1.6
rain 241.3 1.4
palm 245.4 1.4
rain 249.5 1.6
rain 261.3 1.4
rain 3.5 4.5
palm 11.4 4.5
rain 19.3 4.3
rain 23.5 4.5
palm 31.4 4.5
rain 39.3 4.3
rain 59.3 4.3
rain 63.5 4.5
palm 71.4 4.5
rain 79.3 4.3
rain 83.5 4.5
palm 91.4 4.5
rain 99.3 4.3
rain 103.5 4.5
palm 111.4 4.5
rain 119.3 4.3
rain 123.5 4.5
palm 131.4 4.5
rain 139.3 4.3
rain 143.5 4.5
palm 151.4 4.5
rain 159.3 4.3
rain 163.5 4.5
rain 184.5 5.5
rain 219.3 4.3
rain 223.5 4.5
rain 259.3 4.3
rain 1.5 7.5
rain 5.3 7.3
palm 13.4 7.5
palm 33.4 7.5
rain 41.5 7.5
rain 61.5 7.5
rain 65.3 7.3
palm 73.4 7.5
palm 94.4 7.5
rain 101.5 7.5
rain 121.5 7.5
rain 125.3 7.3
rain 141.5 7.5
rain 145.3 7.3
palm 153.4 7.5
rain 161.5 7.5
rain 165.3 7.3
rain 182.5 8.6
rain 185.3 8.4
rain 221.5 7.5
rain 261.5 7.5
rain 3.3 10.4
rain 15.5 10.6
rain 35.5 10.6
palm 39.4 10.5
palm 59.4 10.5
rain 63.3 10.4
rain 75.5 10.6
palm 79.4 10.5
rain 95.5 10.6
palm 99.4 10.5
palm 119.4 10.5
rain 123.3 10.4
palm 140.4 10.5
rain 143.3 10.4
rain 155.5 10.6
palm 159.4 10.5
rain 163.3 10.4
rain 183.3 11.4
palm 219.4 10.5
rain 223.3 10.4
palm 259.4 10.5
palm 155.4 16.4
rain 159.5 16.6
rain 179.5 16.6
palm 1.4 19.4
rain 9.3 19.4
rain 13.5 19.6
palm 21.4 19.4
rain 29.3 19.4
rain 33.5 19.6
palm 42.4 19.4
palm 61.4 19.4
rain 69.3 19.4
rain 73.5 19.6
palm 81.4 19.4
rain 89.3 19.4
rain 94.5 19.6
palm 101.4 19.4
rain 109.3 19.4
rain 129.3 19.4
rain 133.5 19.6
palm 141.4 19.4
rain 153.5 19.6
palm 181.4 19.4
rain 189.3 19.4
rain 193.5 19.6
palm 201.4 19.4
rain 209.3 19.4
rain 213.5 19.6
rain 229.3 19.4
rain 233.5 19.6
palm 241.4 19.4
rain 249.3 19.4
rain 253.5 19.6
palm 262.4 19.4
palm 23.4 22.4
rain 75.3 22.4
rain 155.3 22.4
rain 175.3 22.4
palm 223.4 22.4
rain 6.5 25.6
rain 94.3 25.4
palm 110.4 25.4
palm 130.4 26.4
rain 153.3 25.4
rain 174.3 25.4
rain 186.5 25.6
rain 1.3 31.4
rain 262.3 31.4
rain 23.5 34.5
rain 39.3 34.3
rain 43.5 34.5
palm 72.4 34.4
palm 112.4 34.4
rain 124.5 34.5
palm 131.4 34.4
palm 171.4 34.4
rain 179.3 34.3
rain 1.5 37.5
rain 6.3 37.3
palm 94.4 37.4
palm 113.4 37.4
palm 173.4 37.4
rain 181.5 37.5
rain 262.5 37.5
rain 23.3 40.3
rain 35.5 40.5
rain 55.5 40.5
rain 95.5 40.5
rain 175.5 40.5
palm 179.4 40.4
rain 171.3 46.3
palm 175.4 46.4
rain 179.5 46.5
palm 1.4 49.4
rain 9.3 50.3
rain 13.5 50.5
palm 21.4 50.4
rain 29.3 50.3
rain 33.5 50.5
rain 89.3 50.3
rain 153.5 49.5
rain 173.5 49.5
palm 181.4 49.4
rain 189.3 49.3
rain 193.5 49.5
palm 201.4 49.4
rain 229.3 49.3
rain 233.5 49.5
palm 262.4 49.4
palm 3.4 52.4
palm 24.4 52.4
rain 55.3 52.3
rain 92.5 52.5
rain 155.3 52.3
rain 175.3 52.3
palm 203.4 52.4
rain 211.5 52.5
rain 216.3 52.3
rain 231.5 52.5
rain 235.3 52.3
palm 109.4 56.4
rain 113.3 56.3
rain 133.3 56.3
rain 145.5 56.5
rain 153.3 55.3
rain 174.3 55.3
rain 1.5 67.5
rain 6.3 67.3
palm 13.4 67.5
rain 21.5 67.5
rain 25.3 67.3
palm 33.4 67.5
rain 41.5 67.5
palm 53.4 67.5
palm 73.4 67.5
rain 81.5 67.5
rain 121.5 67.5
rain 125.3 67.3
palm 133.4 67.5
palm 153.4 67.5
rain 161.5 67.5
rain 181.5 67.5
rain 221.5 67.5
rain 225.3 67.3
palm 233.4 67.5
rain 242.5 67.5
rain 262.5 67.5
rain 155.5 70.5
palm 159.4 70.5
palm 180.4 70.5
palm 155.4 76.5
rain 159.5 76.5
rain 180.5 76.5
rain 211.3 76.3
rain 220.5 76.5
rain 252.3 77.3
palm 255.4 77.5
palm 1.4 79.5
rain 153.5 79.5
palm 161.4 79.5
palm 181.4 79.5
palm 262.4 79.5
rain 71.5 83.5
rain 75.3 83.3
palm 83.4 83.5
palm 123.4 83.5
rain 155.3 82.3
rain 191.5 82.5
rain 195.3 82.3
palm 69.4 86.5
rain 73.3 86.3
rain 153.3 85.3
rain 213.3 86.3
rain 225.5 85.5
rain 1.3 91.3
palm 125.4 91.5
rain 181.3 91.3
palm 225.4 91.5
rain 241.3 91.3
rain 262.3 91.3
rain 1.5 97.5
palm 34.4 98.5
rain 41.5 98.5
rain 45.3 98.3
rain 101.5 98.5
palm 113.4 98.5
rain 141.5 98.5
rain 145.3 98.3
palm 153.4 98.5
palm 174.4 98.5
rain 181.5 98.5
rain 262.5 97.5
rain 143.3 101.3
rain 155.5 101.5
rain 175.5 101.5
palm 179.4 101.5
rain 195.5 101.5
rain 99.5 107.5
rain 172.3 106.3
palm 175.4 106.5
rain 179.5 106.5
palm 235.4 107.5
rain 240.5 107.5
palm 1.4 109.5
rain 33.5 109.5
rain 69.3 109.3
rain 73.5 109.5
rain 93.5 109.5
rain 113.5 109.5
rain 170.3 109.3
rain 173.5 109.5
palm 181.4 109.5
palm 262.4 109.5
rain 171.5 112.5
rain 175.3 112.3
rain 212.5 113.5
rain 215.3 113.3
palm 243.4 113.5
rain 85.5 115.5
rain 145.5 115.5
palm 149.4 115.5
palm 169.4 115.5
rain 173.3 115.3
rain 1.3 121.3
rain 61.3 121.3
palm 65.4 121.5
palm 105.4 121.5
rain 141.3 121.3
palm 145.4 121.5
palm 165.4 121.5
rain 169.5 121.5
rain 181.3 121.3
rain 229.5 121.5
rain 262.3 121.3
rain 63.5 124.5
rain 103.5 124.5
palm 131.4 124.5
rain 140.3 124.3
rain 143.5 124.5
palm 171.4 124.5
rain 179.3 124.3
rain 199.3 124.3
rain 203.5 124.5
palm 211.4 124.5
rain 243.5 124.5
rain 1.5 127.5
rain 262.5 127.5
rain 16.5 130.6
palm 19.4 130.5
palm 39.4 130.5
rain 56.5 130.6
palm 59.4 130.5
rain 63.3 130.4
palm 140.4 130.5
rain 143.3 130.4
rain 164.3 130.4
palm 180.4 130.5
rain 203.3 130.4
palm 220.4 130.5
rain 235.5 130.6
palm 239.4 130.5
rain 11.3 136.4
rain 31.3 136.4
rain 39.5 136.6
rain 80.5 136.6
rain 140.5 136.6
rain 220.5 136.6
rain 232.3 137.4
palm 235.4 137.5
rain 240.5 137.6
palm 1.4 139.5
rain 30.3 140.4
rain 50.3 139.4
palm 61.4 139.5
rain 109.3 140.4
palm 181.4 139.5
palm 221.4 139.5
palm 262.4 139.5
rain 155.3 143.4
rain 5.5 145.6
palm 9.4 145.5
rain 13.3 145.4
rain 25.5 145.6
palm 29.4 145.5
rain 33.3 145.4
rain 45.5 145.6
palm 49.4 145.5
rain 53.3 145.4
rain 65.5 145.6
palm 69.4 145.5
rain 73.3 145.4
rain 85.5 145.6
palm 89.4 145.5
rain 93.3 145.4
rain 105.5 145.6
palm 109.4 145.5
rain 113.3 145.4
rain 125.5 145.6
palm 129.4 145.5
rain 133.3 145.4
rain 165.5 145.6
palm 169.4 145.5
rain 173.3 145.4
rain 185.5 145.6
palm 189.4 145.5
rain 193.3 145.4
rain 205.5 145.6
palm 209.4 145.5
rain 213.3 145.4
rain 225.5 145.6
palm 229.4 145.5
rain 233.3 145.4
rain 245.5 145.6
palm 249.4 145.5
rain 253.3 145.4
`);
