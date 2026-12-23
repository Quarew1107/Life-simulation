// Hand-designed map: University town, bandar size (250 to 700 founders). Drawn as rows of neighbourhoods in tools/map-plans.py and
// measured by tools/draw-maps.py: change the plan there and run it again, not this file. How to read it: js/data/town-maps.js.
//
// The idea: a town round its campus. The lecture halls, colleges and libraries stand together on the east bank between lakes and
// parks, with a road of tech offices leading away from them. Students' flats, food courts, cheap shops and night life make a ring
// round the campus; the old town with the station keeps the west bank. Quiet terraces, condos and bungalows lie further out, farms
// and the few works at the far edges.
LES.TownMaps.add('university', 'bandar', `
size 276 147
river 6  0:108 22:94 47:80 81:88 115:102 147:110
centre 79 74

# streets: kind, h (east-west) or v (north-south), x, y, length, width
trunk h 0 62 276 4
street h 3 16 78 2
street h 3 31 270 2
street h 3 47 65 2
street h 3 80 65 2
street h 3 95 270 2
street h 3 111 86 2
street h 3 126 270 2
street h 3 142 86 2
street h 117 15 156 2
street h 104 46 169 2
street h 104 79 169 2
street h 118 110 155 2
street h 118 141 155 2
street v 41 16 17 2
main v 78 16 17 3
street v 3 16 33 2
street v 16 47 19 2
main v 65 31 66 3
street v 33 80 17 2
street v 48 95 33 2
street v 3 62 82 2
main v 86 95 49 3
street v 117 15 18 2
street v 150 15 18 2
street v 228 15 18 2
street v 197 15 33 2
street v 137 31 17 2
street v 153 46 20 2
street v 184 46 20 2
street v 228 46 20 2
street v 140 62 19 2
street v 197 62 19 2
street v 104 31 66 2
street v 182 79 18 2
street v 220 79 18 2
street v 167 95 17 2
street v 236 95 17 2
street v 200 95 33 2
street v 271 15 128 2
street v 118 95 48 2
street v 163 126 17 2
street v 226 126 17 2

# neighbourhoods: name | district letter | x y w h, then what stands in it
place Station Road | N | 0 54 14 8
rail 0 54 s 14x2
station 3 56 s
place Works | W | 8 6 14 9
construction 8 11 s
workshop 8 6 s
warehouse 16 6 s
place Works 2 | W | 25 6 14 9
construction 25 6 s
workshop 33 11 s
warehouse 25 11 s
place Factory | I | 46 7 12 8
factory 46 7 s
place Works 3 | W | 61 6 14 9
construction 61 11 s
workshop 61 6 s
warehouse 69 6 s
place Factory 2 | I | 9 20 14 10
factory 10 21 s
place Factory 3 | I | 26 22 12 8
factory 26 22 s
place Taman | T | 46 19 13 10
terrace 46 19 s
terrace 47 23 s
terrace 46 27 s
place Factory 4 | I | 62 20 14 10
factory 63 21 s
place School and Clinic | Q | 11 38 13 8
hospital 11 38 s
school 19 38 s
place Taman 2 | T | 30 34 12 11
terrace 30 34 s
terrace 30 39 s
terrace 30 43 s
place Welfare Home | R | 47 37 13 9
welfare 47 38 s
flat 55 37 s
place Taman 3 | T | 24 51 16 10
terrace 24 51 s
terrace 28 55 s
terrace 25 59 s
place Gateway Square | G | 9 71 13 8
depot 9 73 s
memorial 16 71 s
place Park | P | 25 67 14 11
park 25 67 s
gym 34 69 s
place Padang | g | 42 70 20 9
townhall 42 70 s
padang 51 70 s 11x9
place Taman 4 | T | 6 83 12 11
terrace 6 83 s
terrace 6 88 s
terrace 6 92 s
place Offices | O | 19 83 13 11
office 19 83 s
bank 25 83 s
bursa 25 89 s
place Mall | M | 37 83 11 9
mall 37 83 s
shoplot 44 83 s
shoplot 44 89 s
place Offices 2 | O | 49 84 15 10
office 49 84 s*
office 49 90 s*
bank 60 87 s
place Park 2 | P | 9 99 14 11
gym 9 103 s
park 15 99 s
place Worship Row | J | 26 98 19 10
masjid 26 98 s
tokong 34 98 s
kuil 34 104 s
gereja 40 101 s
place Flats | F | 54 98 9 11
flat 54 98 s*
flat 54 104 s*
place School and Clinic 2 | Q | 67 101 16 9
school 67 102 s*
hospital 76 101 s
place Wood | f | 10 114 14 11
forest 10 114 s
place Kampung | K | 29 114 14 10
kampung 29 115 s
kampung 34 114 s
kampung 40 115 s
kampung 30 121 s
kampung 35 120 s
kampung 40 121 s
place Kampung 2 | K | 53 114 17 9
kampung 53 114 e
kampung 53 119 s
kampung 59 115 s
kampung 60 120 s
kampung 66 114 s
kampung 66 119 e
place Dining Corner | Y | 72 115 12 10
finedine 72 115 s
spa 72 121 s
lounge 80 115 s
place Kampung 3 | K | 8 130 13 11
kampung 8 130 s
kampung 13 130 s
kampung 18 131 s
kampung 8 137 e
kampung 13 138 s
kampung 18 137 s
place Padi Fields | A | 24 129 14 11
padi 24 129 s 14x6
kampung 24 137 s
kampung 29 136 s
kampung 35 137 s
place Taman 5 | T | 40 131 13 10
terrace 40 131 s
terrace 41 135 s
terrace 40 139 s
place Kampung 4 | K | 55 129 13 11
kampung 55 129 s
kampung 60 129 s
kampung 65 130 s
kampung 55 136 e
kampung 60 137 s
kampung 65 136 s
place Kampung 5 | K | 70 131 14 10
kampung 70 132 s
kampung 75 131 s
kampung 81 132 s
kampung 71 138 s
kampung 76 137 s
kampung 81 138 s
place Night Out | V | 122 3 13 11
cinema 122 3 s
karaoke 129 3 s
bowling 122 10 s
futsal 129 9 s
place School and Clinic 3 | Q | 155 5 13 9
school 155 6 s
hospital 161 5 s
place Worship Row 2 | J | 177 3 19 9
tokong 177 3 s
gereja 177 9 s
masjid 183 3 s
kuil 191 6 s
place Flats 2 | F | 200 4 12 10
flat 200 5 s
flat 207 4 s
place School and Clinic 4 | Q | 220 6 13 8
hospital 220 6 s
school 228 6 s
place Wood 2 | f | 236 3 14 11
forest 236 3 s
place Justice Quarter | j | 253 3 15 11
police 253 3 s
jail 258 3 s
court 262 3 s
prison 253 8 s
rehab 264 8 s
place Works 4 | W | 120 21 14 9
construction 120 21 s
workshop 128 26 s
warehouse 120 26 s
place Flats 3 | F | 154 21 15 9
flat 154 21 e*
flat 160 24 s*
place Food Court | D | 170 20 13 10
mamak 170 20 s
hawker 176 20 s
mamak 172 26 s
place Shophouses | S | 184 18 12 10
shoplot 184 18 s
shoplot 188 18 s
shoplot 192 18 s
shoplot 184 25 s
shoplot 188 25 s
shoplot 192 25 s
place Flats 4 | F | 201 19 9 11
flat 201 19 s*
flat 201 25 s*
place Shophouses 2 | S | 211 18 16 10
shoplot 211 25 s
shoplot 215 25 s
shoplot 219 25 s
shoplot 223 25 s
shoplot 213 19 s
shoplot 220 19 s
place Condos | C | 247 20 13 10
condo 247 20 s
condo 252 21 s
condo 257 20 s
place Condos 2 | C | 261 18 9 11
condo 261 18 s*
condo 261 22 s*
condo 261 26 s*
place Taman 6 | T | 108 34 12 11
terrace 108 34 s
terrace 108 39 s
terrace 108 43 s
place Park 3 | P | 122 34 14 11
park 122 34 s
gym 131 36 s
place Night Out 2 | V | 142 34 13 11
futsal 142 34 s
bowling 149 35 s
cinema 149 40 s
karaoke 142 41 s
place Night Out 3 | V | 158 35 20 10
cinema 158 40 s
karaoke 165 41 s
bowling 172 40 s
futsal 166 35 s
place Lake | k | 181 34 14 11
lake 181 34 s
place College and Library | E | 201 35 13 10
kolej 201 35 s
library 208 35 s
hall 204 41 s
place Flats 5 | F | 216 34 9 11
flat 216 34 s*
flat 216 40 s*
place Food Court 2 | D | 226 36 14 9
hawker 226 40 s
mamak 234 36 s
mamak 235 41 s
place Condos 3 | C | 241 34 14 10
condo 241 34 e*
condo 246 35 e*
condo 251 34 e*
place Condos 4 | C | 256 36 14 9
condo 256 36 s
condo 261 36 s*
condo 261 41 s*
place Offices 3 | O | 107 50 16 11
office 107 50 s
office 113 51 s
bank 119 55 s
place Shophouses 3 | S | 124 49 15 11
shoplot 136 49 e
shoplot 136 53 e
shoplot 124 57 s
shoplot 128 57 s
shoplot 132 57 s
shoplot 128 50 s
place Food Court 3 | D | 140 50 12 11
hawker 140 50 s
mamak 140 57 s
mamak 148 51 e
place Shophouses 4 | S | 156 49 12 10
shoplot 156 49 s
shoplot 160 49 s
shoplot 164 49 s
shoplot 156 56 s
shoplot 160 56 s
shoplot 164 56 s
place Lake 2 | k | 169 50 14 11
lake 169 50 s
place Mall 2 | M | 188 51 9 10
mall 188 51 s*
shoplot 188 58 s
shoplot 192 58 s
place Night Out 4 | V | 199 49 13 11
cinema 199 49 s
karaoke 206 49 s
bowling 199 56 s
futsal 206 55 s
place Park 4 | P | 213 50 14 11
gym 213 54 s
park 219 50 s
place Tech Corner | H | 232 49 13 10
techhub 232 49 s
shoplot 237 49 s
shoplot 241 49 s
shoplot 237 56 s
shoplot 241 56 s
place Condos 5 | C | 247 51 13 10
condo 247 51 s
condo 252 52 s
condo 257 51 s
place Condos 6 | C | 261 49 9 11
condo 261 49 s*
condo 261 53 s*
condo 261 57 s*
place College and Library 2 | E | 125 67 13 10
hall 125 67 s
library 125 72 s
kolej 132 70 s
place Food Court 4 | D | 145 67 13 10
mamak 145 67 s
hawker 151 67 s
mamak 147 73 s
place School and Clinic 5 | Q | 161 69 16 9
school 161 70 s*
hospital 170 69 s
place Tech Corner 2 | H | 180 67 14 10
techhub 190 67 s
shoplot 180 68 s
shoplot 185 68 s
shoplot 180 74 s
shoplot 184 74 s
place Worship Row 3 | J | 201 69 25 9
tokong 201 74 s
masjid 207 69 s
kuil 215 74 s
gereja 221 75 s
place Shophouses 5 | S | 227 67 12 10
shoplot 227 67 s
shoplot 231 67 s
shoplot 235 67 s
shoplot 227 74 s
shoplot 231 74 s
shoplot 235 74 s
place Tech Corner 3 | H | 240 68 13 10
techhub 240 68 s
shoplot 245 68 s
shoplot 249 68 s
shoplot 245 75 s
shoplot 249 75 s
place Taman 7 | T | 254 67 16 10
terrace 254 67 s
terrace 258 71 s
terrace 255 75 s
place Dining Corner 2 | Y | 108 84 11 10
lounge 108 84 s
finedine 113 84 s
spa 113 90 s
place Park 5 | P | 137 83 14 11
park 137 83 s
gym 146 85 s
place Food Court 5 | D | 153 85 14 9
hawker 153 89 s
mamak 161 85 s
mamak 162 90 s
place College and Library 3 | E | 168 84 13 10
kolej 168 84 s
library 175 84 s
hall 171 90 s
place Campus | U | 187 85 13 9
university 187 85 s
place Shophouses 6 | S | 202 84 16 10
shoplot 202 91 s
shoplot 206 91 s
shoplot 210 91 s
shoplot 214 91 s
shoplot 204 85 s
shoplot 211 85 s
place Flats 6 | F | 224 84 12 10
flat 224 85 s
flat 231 84 s
place Campus 2 | U | 238 82 15 10
university 239 83 s
place Condos 7 | C | 255 84 14 10
condo 255 84 e*
condo 260 85 e*
condo 265 84 e*
place Lake 3 | k | 122 98 14 11
lake 122 98 s
place Flats 7 | F | 137 98 15 9
flat 137 98 e*
flat 143 101 s*
place College and Library 4 | E | 153 99 13 10
hall 153 99 s
library 153 104 s
kolej 160 102 s
place Lake 4 | k | 171 98 14 11
lake 171 98 s
place Food Court 6 | D | 187 98 12 11
hawker 187 98 s
mamak 187 105 s
mamak 195 99 e
place Shophouses 7 | S | 220 98 15 11
shoplot 232 98 e
shoplot 232 102 e
shoplot 220 106 s
shoplot 224 106 s
shoplot 228 106 s
shoplot 224 99 s
place Golf Club | Z | 256 98 14 11
golf 256 98 s
place Flats 8 | F | 122 119 20 6
flat 122 119 s*
flat 133 120 s*
place Food Court 7 | D | 144 113 13 10
mamak 144 113 s
hawker 150 113 s
mamak 146 119 s
place Flats 9 | F | 158 114 9 11
flat 158 114 s*
flat 158 120 s*
place School and Clinic 6 | Q | 168 116 13 9
school 168 117 s
hospital 174 116 s
place Taman 8 | T | 182 113 17 12
terrace 182 113 e
terrace 187 114 s
terrace 187 120 s
place Worship Row 4 | J | 204 113 19 10
masjid 204 113 s
tokong 212 113 s
kuil 212 119 s
gereja 218 116 s
place Taman 9 | T | 225 115 16 10
terrace 225 115 s
terrace 229 119 s
terrace 226 123 s
place Bungalow Hill | B | 243 113 13 10
bungalow 243 113 s
bungalow 250 114 s
bungalow 244 119 s
bungalow 251 119 s
place Bungalow Hill 2 | B | 258 114 12 11
bungalow 258 114 e
bungalow 264 114 s
bungalow 258 121 s
bungalow 265 120 e
place Hill | m | 144 129 14 11
hill 144 129 s
place Hill 2 | m | 169 129 14 11
hill 169 129 s
place Bungalow Hill 3 | B | 187 131 19 9
bungalow 187 131 s
bungalow 194 131 s
bungalow 201 132 s
bungalow 191 136 s
place Taman 10 | T | 210 129 12 11
terrace 210 129 s
terrace 210 134 s
terrace 210 138 s
place Bungalow Hill 4 | B | 234 130 13 10
bungalow 234 130 s
bungalow 241 131 s
bungalow 235 136 s
bungalow 242 136 s
place Hill 3 | m | 252 129 14 11
hill 252 129 s

# plots the town grows on, in the order they are built
grow 109 67 palm
grow 46 50 scrub
grow 121 82 forest
grow 125 129 palm
grow 135 18 scrub
grow 138 3 forest
grow 204 98 palm
grow 240 98 scrub
grow 232 18 forest

# trees
palm 114.4 5.4
bush 102.4 6.4
bush 112.4 9.4
palm 98.4 11.4
palm 108.4 14.4
bush 95.4 15.4
bush 105.4 18.4
palm 92.4 20.4
palm 102.4 23.4
bush 89.4 24.4
bush 99.4 27.4
palm 86.4 29.4
bush 93.4 36.4
palm 80.4 38.4
palm 90.4 41.4
bush 78.4 42.4
bush 89.4 45.4
palm 77.4 47.4
palm 88.4 50.4
bush 76.4 51.4
bush 89.4 54.4
palm 77.4 56.4
palm 89.4 59.4
bush 78.4 60.4
palm 92.4 68.4
bush 80.4 69.4
bush 93.4 72.4
palm 82.4 74.4
palm 95.4 77.4
bush 83.4 78.4
bush 97.4 81.4
palm 85.4 83.4
palm 98.4 86.4
bush 87.4 87.4
bush 100.4 90.4
palm 89.4 92.4
bush 104.4 99.4
palm 93.4 101.4
palm 106.4 104.4
bush 95.4 105.4
bush 108.4 108.4
palm 97.4 110.4
palm 110.4 113.4
bush 98.4 114.4
bush 111.4 117.4
palm 100.4 119.4
palm 113.4 122.4
bush 101.4 123.4
palm 115.4 131.4
bush 104.4 132.4
palm 105.4 137.4
bush 106.4 141.4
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
palm 265.4 1.4
rain 269.5 1.6
rain 3.5 4.5
palm 11.4 4.5
rain 19.3 4.3
rain 23.5 4.5
palm 31.4 4.5
rain 39.3 4.3
rain 43.5 4.5
palm 51.4 4.5
rain 59.3 4.3
rain 63.5 4.5
palm 71.4 4.5
rain 79.3 4.3
rain 83.5 4.5
palm 91.4 4.5
rain 99.3 4.3
rain 119.3 4.3
rain 159.3 4.3
palm 171.4 4.5
palm 191.4 4.5
rain 219.3 4.3
rain 223.5 4.5
palm 231.4 4.5
palm 251.4 4.5
palm 271.4 4.5
rain 1.5 7.5
rain 5.3 7.3
rain 41.5 7.5
rain 81.5 7.5
rain 85.3 7.3
palm 93.4 7.5
palm 153.4 7.5
palm 173.4 7.5
palm 213.4 7.5
palm 234.4 7.5
palm 273.4 7.5
rain 3.3 10.4
rain 23.3 10.4
palm 40.4 10.5
rain 43.3 10.4
palm 59.4 10.5
rain 76.5 10.6
palm 79.4 10.5
rain 83.3 10.4
rain 95.5 10.6
rain 115.5 10.6
palm 119.4 10.5
rain 136.5 10.6
rain 175.5 10.6
rain 195.5 11.6
rain 215.5 10.6
rain 91.3 16.4
rain 111.3 16.4
palm 115.4 16.4
palm 1.4 19.4
rain 9.3 19.4
rain 13.5 19.6
palm 21.4 19.4
rain 29.3 19.4
rain 33.5 19.6
palm 61.4 19.4
rain 69.3 19.4
rain 73.5 19.6
palm 82.4 19.4
rain 89.3 19.4
rain 109.3 19.4
rain 113.5 19.6
palm 121.4 19.4
rain 129.3 19.4
rain 133.5 19.6
rain 153.5 19.6
palm 161.4 19.4
rain 253.5 19.6
rain 274.5 19.6
palm 23.4 22.4
palm 44.4 22.4
rain 76.3 22.4
palm 83.4 22.4
rain 111.5 22.6
rain 115.3 22.4
palm 163.4 22.4
palm 184.4 23.4
rain 191.5 23.6
rain 195.3 23.4
rain 211.5 22.6
palm 224.4 23.4
rain 6.5 25.6
rain 45.5 25.6
rain 85.5 25.6
rain 105.5 25.6
palm 109.4 25.4
rain 113.3 25.4
palm 170.4 26.4
rain 274.3 25.4
rain 1.3 31.4
palm 11.4 34.4
rain 19.3 34.3
rain 23.5 34.5
rain 43.5 34.5
palm 51.4 34.4
rain 59.3 34.3
rain 63.5 34.5
palm 71.4 34.4
rain 79.3 34.3
rain 99.3 34.3
palm 131.4 34.4
rain 140.3 34.3
rain 159.3 34.3
rain 163.5 34.5
rain 179.3 34.3
palm 231.4 34.4
rain 239.3 34.3
rain 259.3 34.3
rain 263.5 34.5
rain 1.5 37.5
rain 6.3 37.3
rain 25.3 37.3
palm 33.4 37.4
rain 41.5 37.5
rain 45.3 37.3
rain 61.5 37.5
palm 73.4 37.4
rain 101.5 37.5
rain 161.5 37.5
palm 173.4 37.4
rain 226.3 37.3
palm 274.4 37.4
rain 43.3 40.3
rain 63.3 40.3
rain 75.5 40.5
rain 95.5 40.5
palm 99.4 40.4
palm 140.4 40.4
rain 156.5 40.5
palm 179.4 40.4
palm 200.4 41.4
rain 71.3 46.3
rain 92.3 46.3
palm 95.4 46.4
rain 99.5 46.5
palm 1.4 49.4
rain 9.3 50.3
rain 13.5 50.5
palm 21.4 50.4
palm 41.4 50.4
palm 61.4 50.4
rain 69.3 49.3
rain 73.5 49.5
rain 93.5 49.5
palm 101.4 49.4
rain 113.5 49.5
palm 121.4 49.4
rain 133.5 49.5
rain 149.3 49.3
rain 189.3 49.3
rain 193.5 49.5
rain 213.5 49.5
rain 249.3 49.3
rain 253.5 49.5
rain 274.5 49.5
palm 3.4 52.4
palm 44.4 52.4
palm 63.4 53.4
rain 71.5 52.5
rain 92.5 52.5
rain 95.3 52.3
palm 123.4 52.4
rain 215.3 52.3
rain 25.5 55.5
palm 69.4 55.4
rain 73.3 55.3
rain 93.3 55.3
rain 125.5 55.5
palm 129.4 55.4
rain 133.3 55.3
rain 146.5 56.5
rain 274.3 55.3
rain 1.5 67.5
rain 6.3 67.3
palm 13.4 67.5
rain 21.5 67.5
palm 34.4 67.5
rain 41.5 67.5
rain 45.3 67.3
palm 53.4 67.5
rain 61.5 67.5
palm 73.4 67.5
rain 101.5 67.5
palm 133.4 67.5
rain 161.5 67.5
rain 165.3 67.3
palm 173.4 67.5
rain 201.5 67.5
rain 205.3 67.3
palm 213.4 67.5
rain 221.5 67.5
rain 225.3 67.3
palm 274.4 67.5
rain 23.3 70.3
palm 40.4 70.5
rain 63.3 70.3
rain 75.5 70.5
rain 96.5 70.5
palm 99.4 70.5
rain 143.3 70.3
palm 159.4 70.5
rain 195.5 70.5
palm 200.4 70.5
rain 203.3 70.3
rain 215.5 70.5
palm 219.4 70.5
rain 223.3 70.3
rain 255.5 70.5
palm 35.4 77.5
rain 39.5 76.5
rain 71.3 76.3
palm 75.4 76.5
rain 79.5 76.5
rain 99.5 76.5
rain 132.3 76.3
palm 135.4 77.5
palm 155.4 76.5
rain 159.5 76.5
palm 195.4 76.5
palm 1.4 79.5
rain 69.3 79.3
rain 73.5 79.5
palm 101.4 79.5
rain 274.5 79.5
rain 31.5 83.5
palm 63.4 83.5
rain 71.5 82.5
rain 75.3 82.3
rain 111.5 82.5
rain 115.3 82.3
rain 151.5 82.5
rain 155.3 82.3
palm 163.4 82.5
rain 171.5 82.5
rain 175.3 82.3
rain 191.5 82.5
rain 195.3 82.3
palm 203.4 82.5
rain 211.5 82.5
rain 215.3 82.3
palm 223.4 82.5
rain 231.5 82.5
rain 235.3 82.3
rain 255.3 82.3
palm 263.4 82.5
rain 6.5 86.5
palm 9.4 86.5
rain 14.3 86.3
palm 30.4 86.5
palm 69.4 85.5
rain 73.3 85.3
rain 153.3 85.3
rain 185.5 85.5
palm 209.4 85.5
rain 253.3 85.3
palm 269.4 85.5
rain 274.3 85.3
rain 1.3 91.3
rain 69.5 91.5
rain 81.3 91.3
palm 85.4 91.5
rain 150.5 92.5
rain 169.5 91.5
palm 185.4 91.5
rain 269.5 91.5
rain 1.5 97.5
rain 6.3 98.3
palm 13.4 98.5
rain 41.5 98.5
rain 45.3 98.3
rain 65.3 98.3
palm 73.4 98.5
rain 81.5 98.5
palm 113.4 98.5
rain 145.3 98.3
rain 161.5 98.5
rain 165.3 98.3
rain 221.5 98.5
palm 274.4 97.5
rain 24.3 100.3
rain 64.3 101.3
rain 84.3 100.3
rain 116.5 100.5
palm 219.4 101.5
rain 40.5 106.5
rain 51.3 106.3
rain 91.3 106.3
rain 111.3 106.3
palm 115.4 106.5
rain 151.3 107.3
palm 195.4 106.5
palm 1.4 109.5
rain 29.3 109.3
rain 33.5 109.5
palm 41.4 109.5
rain 69.3 109.3
rain 73.5 109.5
rain 90.3 109.3
rain 93.5 109.5
rain 113.5 109.5
rain 274.5 109.5
rain 91.5 112.5
rain 95.3 113.3
rain 115.3 112.3
palm 123.4 113.5
rain 131.5 113.5
rain 135.3 113.3
rain 171.5 113.5
rain 175.3 113.3
palm 223.4 113.5
rain 231.5 113.5
rain 235.3 113.3
rain 256.3 113.3
rain 6.5 115.5
rain 25.5 115.5
rain 45.5 115.5
palm 70.4 115.5
palm 90.4 115.5
rain 93.3 116.3
rain 114.3 115.3
rain 126.5 115.5
palm 129.4 116.5
rain 133.3 116.3
rain 185.5 115.5
rain 274.3 115.3
rain 1.3 121.3
palm 6.4 121.5
palm 25.4 121.5
palm 45.4 121.5
rain 70.5 122.5
rain 90.5 121.5
palm 185.4 121.5
rain 221.3 121.3
palm 225.4 121.5
rain 242.3 121.3
rain 44.5 124.5
palm 51.4 124.5
rain 63.5 124.5
palm 91.4 124.5
rain 143.5 124.5
palm 151.4 124.5
palm 191.4 124.5
rain 203.5 124.5
palm 211.4 124.5
rain 219.3 124.3
rain 223.5 124.5
rain 239.3 124.3
rain 243.5 124.5
rain 1.5 127.5
palm 274.4 127.5
palm 79.4 130.5
rain 83.3 130.4
rain 95.5 130.6
palm 99.4 130.5
rain 123.3 130.4
palm 140.4 130.5
palm 159.4 130.5
rain 184.3 130.4
palm 200.4 130.5
rain 203.3 130.4
rain 223.3 130.4
palm 15.4 136.5
rain 39.5 136.6
rain 91.3 136.4
palm 95.4 136.5
rain 99.5 136.6
rain 140.5 136.6
rain 159.5 136.6
rain 199.5 136.6
rain 231.3 136.4
palm 1.4 139.5
palm 22.4 139.5
rain 33.5 139.6
rain 53.5 139.6
rain 69.3 139.4
rain 90.3 139.4
rain 93.5 139.6
palm 101.4 139.5
palm 121.4 139.5
palm 141.4 139.5
palm 161.4 139.5
rain 189.3 139.4
palm 201.4 139.5
rain 229.3 139.4
rain 233.5 139.6
rain 249.3 139.4
rain 269.3 139.4
rain 274.5 139.6
rain 91.5 142.6
rain 95.3 142.4
palm 103.4 142.5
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
rain 125.5 145.6
palm 129.4 145.5
rain 133.3 145.4
rain 145.5 145.6
palm 149.4 145.5
rain 153.3 145.4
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
rain 265.5 145.6
palm 269.4 145.5
rain 273.3 145.4
`);
