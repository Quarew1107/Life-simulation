// Hand-designed map: University town, bandaraya size (700 to 2,000 founders). Drawn as rows of neighbourhoods in tools/map-plans.py and
// measured by tools/draw-maps.py: change the plan there and run it again, not this file. How to read it: js/data/town-maps.js.
//
// The idea: a town round its campus. The lecture halls, colleges and libraries stand together on the east bank between lakes and
// parks, with a road of tech offices leading away from them. Students' flats, food courts, cheap shops and night life make a ring
// round the campus; the old town with the station keeps the west bank. Quiet terraces, condos and bungalows lie further out, farms
// and the few works at the far edges.
LES.TownMaps.add('university', 'bandaraya', `
size 368 209
river 8  0:147 46:136 94:118 142:107 178:125 209:144
centre 106 104

# streets: kind, h (east-west) or v (north-south), x, y, length, width
trunk h 0 93 368 4
street h 3 16 128 2
street h 3 31 362 2
street h 3 47 128 2
street h 3 62 362 2
street h 3 78 110 2
street h 3 111 97 2
street h 3 126 362 2
street h 3 142 97 2
street h 3 157 362 2
street h 3 173 114 2
street h 3 188 114 2
street h 3 204 114 2
street h 158 15 207 2
street h 158 46 207 2
street h 142 77 223 2
street h 129 110 236 2
street h 129 141 236 2
street h 146 172 219 2
street h 146 188 219 2
street h 159 203 206 2
main v 128 16 33 3
street v 52 31 18 2
street v 83 31 18 2
street v 3 16 64 2
street v 34 62 18 2
street v 77 62 18 2
main v 110 47 50 3
street v 16 78 19 2
street v 39 93 35 2
street v 52 126 18 2
street v 65 142 17 2
main v 97 93 82 3
street v 37 142 33 2
street v 58 173 17 2
street v 3 93 113 2
main v 114 173 33 3
street v 34 188 18 2
street v 80 188 18 2
street v 315 15 18 2
street v 194 15 33 2
street v 158 15 49 2
street v 207 46 18 2
street v 293 46 18 2
street v 331 46 18 2
street v 179 62 17 2
street v 230 62 17 2
street v 311 62 17 2
street v 142 62 35 2
street v 214 77 35 2
street v 179 93 19 2
street v 292 93 19 2
street v 334 93 35 2
street v 307 110 33 2
street v 160 126 17 2
street v 201 126 17 2
street v 235 126 17 2
street v 129 93 66 2
street v 181 141 18 2
street v 323 141 18 2
street v 214 141 33 2
street v 310 157 17 2
street v 146 157 33 2
street v 181 172 18 2
main v 263 15 194 3
street v 363 15 190 2
street v 227 172 33 2
street v 159 188 17 2

# neighbourhoods: name | district letter | x y w h, then what stands in it
place Station Road | N | 0 85 14 8
rail 0 85 s 14x2
station 3 87 s
place Kampung | K | 6 5 14 10
kampung 6 6 s
kampung 11 5 s
kampung 17 6 s
kampung 7 12 s
kampung 12 11 s
kampung 17 12 s
place Kampung 2 | K | 21 6 17 9
kampung 21 6 e
kampung 21 11 s
kampung 27 7 s
kampung 28 12 s
kampung 34 6 s
kampung 34 11 e
place Taman | T | 43 3 13 10
terrace 43 3 s
terrace 44 7 s
terrace 43 11 s
place Kampung 3 | K | 57 4 13 11
kampung 57 4 s
kampung 62 4 s
kampung 67 5 s
kampung 57 11 e
kampung 62 12 s
kampung 67 11 s
place Kampung 4 | K | 71 8 19 7
kampung 71 8 s
kampung 76 9 s
kampung 81 8 s
kampung 86 9 s
kampung 73 12 s
kampung 83 12 s
place Kampung 5 | K | 95 5 14 10
kampung 95 6 s
kampung 100 5 s
kampung 106 6 s
kampung 96 12 s
kampung 101 11 s
kampung 106 12 s
place Kampung 6 | K | 110 6 17 9
kampung 110 6 e
kampung 110 11 s
kampung 116 7 s
kampung 117 12 s
kampung 123 6 s
kampung 123 11 e
place Kampung 7 | K | 7 19 13 11
kampung 7 19 s
kampung 12 19 s
kampung 17 20 s
kampung 7 26 e
kampung 12 27 s
kampung 17 26 s
place Wood | f | 22 19 14 11
forest 22 19 s
place Padi Fields | A | 38 19 14 11
padi 38 19 s 14x6
kampung 38 27 s
kampung 43 26 s
kampung 49 27 s
place Kampung 8 | K | 54 23 19 7
kampung 54 23 s
kampung 59 24 s
kampung 64 23 s
kampung 69 24 s
kampung 56 27 s
kampung 66 27 s
place Padi Fields 2 | A | 75 19 15 11
padi 75 24 s 15x6
kampung 75 19 s
kampung 81 20 s
kampung 87 19 s
place Kampung 9 | K | 92 19 14 10
kampung 92 20 s
kampung 97 19 s
kampung 103 20 s
kampung 93 26 s
kampung 98 25 s
kampung 103 26 s
place Worship Row | J | 108 20 19 10
masjid 108 20 s
tokong 116 20 s
kuil 116 26 s
gereja 122 23 s
place Wood 2 | f | 6 35 14 11
forest 6 35 s
place Kampung 10 | K | 21 37 17 9
kampung 21 37 e
kampung 21 42 s
kampung 27 38 s
kampung 28 43 s
kampung 34 37 s
kampung 34 42 e
place Taman 2 | T | 39 35 12 11
terrace 39 35 s
terrace 39 40 s
terrace 39 44 s
place Taman 3 | T | 55 34 17 12
terrace 55 34 e
terrace 60 35 s
terrace 60 41 s
place Flats | F | 73 35 9 11
flat 73 35 s*
flat 73 41 s*
place School and Clinic | Q | 86 38 13 8
hospital 86 38 s
school 94 38 s
place Flats 2 | F | 115 36 12 10
flat 115 37 s
flat 122 36 s
place Wood 3 | f | 7 50 14 11
forest 7 50 s
place Taman 4 | T | 23 50 12 11
terrace 23 50 s
terrace 23 55 s
terrace 23 59 s
place Taman 5 | T | 37 50 12 11
terrace 37 50 s
terrace 37 55 s
terrace 37 59 s
place Park | P | 51 50 14 11
park 51 50 s
gym 60 52 s
place Dining Corner | Y | 67 51 12 10
finedine 67 51 s
spa 67 57 s
lounge 75 51 s
place Park 2 | P | 81 50 14 11
gym 81 54 s
park 87 50 s
place Food Court | D | 96 51 13 10
mamak 96 51 s
hawker 102 51 s
mamak 98 57 s
place Taman 6 | T | 6 66 12 11
terrace 6 66 s
terrace 6 71 s
terrace 6 75 s
place Taman 7 | T | 38 65 12 11
terrace 38 65 s
terrace 38 70 s
terrace 38 74 s
place Offices | O | 51 66 13 11
office 51 66 s
bank 57 66 s
bursa 57 72 s
place Dining Corner 2 | Y | 65 65 11 10
lounge 65 65 s
finedine 70 65 s
spa 70 71 s
place Offices 2 | O | 81 67 15 10
office 81 67 s*
office 81 73 s*
bank 92 70 s
place Dining Corner 3 | Y | 97 65 12 10
finedine 97 65 s
spa 97 71 s
lounge 105 65 s
place Park 3 | P | 21 81 14 11
park 21 81 s
gym 30 83 s
place Worship Row 2 | J | 37 81 19 9
tokong 37 81 s
gereja 37 87 s
masjid 43 81 s
kuil 51 84 s
place School and Clinic 2 | Q | 58 83 16 9
school 58 84 s*
hospital 67 83 s
place Offices 3 | O | 92 81 16 11
office 92 81 s
office 98 82 s
bank 104 86 s
place Taman 8 | T | 7 100 16 10
terrace 7 100 s
terrace 11 104 s
terrace 8 108 s
place Park 4 | P | 24 98 14 11
gym 24 102 s
park 30 98 s
place Offices 4 | O | 43 98 15 10
office 43 98 s*
office 43 104 s*
bank 54 101 s
place Padang | g | 59 101 20 9
townhall 59 101 s
padang 68 101 s 11x9
place Offices 5 | O | 80 98 16 11
office 80 98 s
office 86 99 s
bank 92 103 s
place Gateway Square | G | 24 117 13 8
depot 24 119 s
memorial 31 117 s
place Shophouses | S | 45 114 12 10
shoplot 45 114 s
shoplot 49 114 s
shoplot 53 114 s
shoplot 45 121 s
shoplot 49 121 s
shoplot 53 121 s
place Shophouses 2 | S | 61 115 16 10
shoplot 61 122 s
shoplot 65 122 s
shoplot 69 122 s
shoplot 73 122 s
shoplot 63 116 s
shoplot 70 116 s
place Night Out | V | 81 114 13 11
cinema 81 114 s
karaoke 88 114 s
bowling 81 121 s
futsal 88 120 s
place School and Clinic 3 | Q | 7 132 13 9
school 7 133 s
hospital 13 132 s
place Park 5 | P | 22 129 14 11
park 22 129 s
gym 31 131 s
place Taman 9 | T | 56 129 12 11
terrace 56 129 s
terrace 56 134 s
terrace 56 138 s
place Mall | M | 70 132 11 9
mall 70 132 s
shoplot 77 132 s
shoplot 77 138 s
place Taman 10 | T | 83 129 13 10
terrace 83 129 s
terrace 84 133 s
terrace 83 137 s
place Taman 11 | T | 6 146 16 10
terrace 6 146 s
terrace 10 150 s
terrace 7 154 s
place Welfare Home | R | 23 145 13 9
welfare 23 146 s
flat 31 145 s
place Taman 12 | T | 41 145 12 11
terrace 41 145 s
terrace 41 150 s
terrace 41 154 s
place Welfare Home 2 | R | 54 147 10 9
flat 54 151 s*
welfare 56 147 s
place Taman 13 | T | 68 146 13 10
terrace 68 146 s
terrace 69 150 s
terrace 68 154 s
place Park 6 | P | 82 145 14 11
gym 82 149 s
park 88 145 s
place Works | W | 7 163 14 9
construction 7 168 s
workshop 7 163 s
warehouse 15 163 s
place Works 2 | W | 22 163 14 9
construction 22 163 s
workshop 30 168 s
warehouse 22 168 s
place Factory | I | 41 164 12 8
factory 41 164 s
place Factory 2 | I | 55 164 12 8
factory 55 164 s
place Taman 14 | T | 84 161 12 11
terrace 84 161 s
terrace 84 166 s
terrace 84 170 s
place Factory 3 | I | 9 179 12 8
factory 9 179 s
place Factory 4 | I | 24 176 14 10
factory 25 177 s
place Works 3 | W | 41 178 14 9
construction 41 183 s
workshop 41 178 s
warehouse 49 178 s
place Factory 5 | I | 64 179 12 8
factory 64 179 s
place Park 7 | P | 80 176 14 11
park 80 176 s
gym 89 178 s
place Works 4 | W | 97 176 14 9
construction 97 176 s
workshop 105 181 s
warehouse 97 181 s
place Works 5 | W | 6 194 14 9
construction 6 199 s
workshop 6 194 s
warehouse 14 194 s
place Factory 6 | I | 21 195 12 8
factory 21 195 s
place Works 6 | W | 37 194 14 9
construction 37 194 s
workshop 45 199 s
warehouse 37 199 s
place Factory 7 | I | 52 195 12 8
factory 52 195 s
place Works 7 | W | 65 194 14 9
construction 65 199 s
workshop 65 194 s
warehouse 73 194 s
place Works 8 | W | 84 194 14 9
construction 84 194 s
workshop 92 199 s
warehouse 84 199 s
place Factory 8 | I | 99 191 14 10
factory 100 192 s
place Hill | m | 162 3 14 11
hill 162 3 s
place Hill 2 | m | 178 3 14 11
hill 178 3 s
place School and Clinic 4 | Q | 193 6 13 8
hospital 193 6 s
school 201 6 s
place Hill 3 | m | 211 3 14 11
hill 211 3 s
place Hill 4 | m | 227 3 14 11
hill 227 3 s
place Taman 15 | T | 246 4 16 10
terrace 246 4 s
terrace 250 8 s
terrace 247 12 s
place Hill 5 | m | 264 3 14 11
hill 264 3 s
place Hill 6 | m | 279 3 14 11
hill 279 3 s
place Bungalow Hill | B | 298 3 13 10
bungalow 298 3 s
bungalow 305 4 s
bungalow 299 9 s
bungalow 306 9 s
place Hill 7 | m | 313 3 14 11
hill 313 3 s
place Hill 8 | m | 332 3 14 11
hill 332 3 s
place Hill 9 | m | 348 3 14 11
hill 348 3 s
place Flats 3 | F | 178 21 15 9
flat 178 21 e*
flat 184 24 s*
place Food Court 2 | D | 198 21 14 9
hawker 198 25 s
mamak 206 21 s
mamak 207 26 s
place Flats 4 | F | 214 24 20 6
flat 214 24 s*
flat 225 25 s*
place Food Court 3 | D | 250 19 12 11
hawker 250 19 s
mamak 250 26 s
mamak 258 20 e
place Bungalow Hill 2 | B | 268 19 12 11
bungalow 268 19 e
bungalow 274 19 s
bungalow 268 26 s
bungalow 275 25 e
place Taman 16 | T | 281 18 13 10
terrace 281 18 s
terrace 282 22 s
terrace 281 26 s
place Bungalow Hill 3 | B | 295 21 19 9
bungalow 295 21 s
bungalow 302 21 s
bungalow 309 22 s
bungalow 299 26 s
place Hill 10 | m | 319 18 14 11
hill 319 18 s
place Bungalow Hill 4 | B | 334 20 13 10
bungalow 334 20 s
bungalow 341 21 s
bungalow 335 26 s
bungalow 342 26 s
place Hill 11 | m | 348 18 14 11
hill 348 18 s
place College and Library | E | 162 35 13 10
kolej 162 35 s
library 169 35 s
hall 165 41 s
place Shophouses 3 | S | 177 34 15 11
shoplot 189 34 e
shoplot 189 38 e
shoplot 177 42 s
shoplot 181 42 s
shoplot 185 42 s
shoplot 181 35 s
place School and Clinic 5 | Q | 198 34 16 9
school 198 35 s*
hospital 207 34 s
place Worship Row 3 | J | 215 35 19 10
masjid 215 35 s
tokong 223 35 s
kuil 223 41 s
gereja 229 38 s
place Lake | k | 235 34 14 11
lake 235 34 s
place Shophouses 4 | S | 250 35 12 10
shoplot 250 35 s
shoplot 254 35 s
shoplot 258 35 s
shoplot 250 42 s
shoplot 254 42 s
shoplot 258 42 s
place Flats 5 | F | 269 34 9 11
flat 269 34 s*
flat 269 40 s*
place Taman 17 | T | 281 34 12 11
terrace 281 34 s
terrace 281 39 s
terrace 281 43 s
place Bungalow Hill 5 | B | 295 34 12 11
bungalow 295 34 e
bungalow 301 34 s
bungalow 295 41 s
bungalow 302 40 e
place Taman 18 | T | 309 34 16 10
terrace 309 34 s
terrace 313 38 s
terrace 310 42 s
place Bungalow Hill 6 | B | 327 36 19 9
bungalow 327 36 s
bungalow 334 36 s
bungalow 341 37 s
bungalow 331 41 s
place Bungalow Hill 7 | B | 348 34 13 10
bungalow 348 34 s
bungalow 355 35 s
bungalow 349 40 s
bungalow 356 40 s
place Flats 6 | F | 162 51 12 10
flat 162 52 s
flat 169 51 s
place Lake 2 | k | 176 49 14 11
lake 176 49 s
place Campus | U | 210 52 13 9
university 210 52 s
place Food Court 4 | D | 224 51 13 10
mamak 224 51 s
hawker 230 51 s
mamak 226 57 s
place Flats 7 | F | 238 49 9 11
flat 238 49 s*
flat 238 55 s*
place Lake 3 | k | 248 50 14 11
lake 248 50 s
place Flats 8 | F | 268 50 9 11
flat 268 50 s*
flat 268 56 s*
place School and Clinic 6 | Q | 279 52 13 9
school 279 53 s
hospital 285 52 s
place Taman 19 | T | 297 49 12 11
terrace 297 49 s
terrace 297 54 s
terrace 297 58 s
place Worship Row 4 | J | 311 51 19 10
masjid 311 51 s
tokong 319 51 s
kuil 319 57 s
gereja 325 54 s
place Taman 20 | T | 335 51 13 10
terrace 335 51 s
terrace 336 55 s
terrace 335 59 s
place Bungalow Hill 8 | B | 350 49 12 11
bungalow 350 49 e
bungalow 356 49 s
bungalow 350 56 s
bungalow 357 55 e
place Lake 4 | k | 147 65 14 11
lake 147 65 s
place College and Library 2 | E | 164 65 13 10
hall 164 65 s
library 164 70 s
kolej 171 68 s
place Park 8 | P | 184 65 14 11
gym 184 69 s
park 190 65 s
place Shophouses 5 | S | 200 66 12 10
shoplot 200 66 s
shoplot 204 66 s
shoplot 208 66 s
shoplot 200 73 s
shoplot 204 73 s
shoplot 208 73 s
place Lake 5 | k | 214 65 14 11
lake 214 65 s
place Flats 9 | F | 235 65 9 11
flat 235 65 s*
flat 235 71 s*
place Lake 6 | k | 247 65 14 11
lake 247 65 s
place College and Library 3 | E | 268 65 13 10
kolej 268 65 s
library 275 65 s
hall 271 71 s
place Taman 21 | T | 283 65 12 11
terrace 283 65 s
terrace 283 70 s
terrace 283 74 s
place Food Court 5 | D | 296 65 14 9
hawker 296 69 s
mamak 304 65 s
mamak 305 70 s
place Taman 22 | T | 331 65 16 10
terrace 331 65 s
terrace 335 69 s
terrace 332 73 s
place Golf Club | Z | 348 65 14 11
golf 348 65 s
place Food Court 6 | D | 146 81 12 11
hawker 146 81 s
mamak 146 88 s
mamak 154 82 e
place Mall 2 | M | 160 80 9 10
mall 160 80 s*
shoplot 160 87 s
shoplot 164 87 s
place College and Library 4 | E | 171 82 13 10
hall 171 82 s
library 171 87 s
kolej 178 85 s
place Flats 10 | F | 185 80 12 10
flat 185 81 s
flat 192 80 s
place Campus 2 | U | 198 82 15 10
university 199 83 s
place Campus 3 | U | 218 83 13 9
university 218 83 s
place College and Library 5 | E | 233 82 13 10
kolej 233 82 s
library 240 82 s
hall 236 88 s
place Tech Corner | H | 248 80 13 10
techhub 248 80 s
shoplot 253 80 s
shoplot 257 80 s
shoplot 253 87 s
shoplot 257 87 s
place Shophouses 6 | S | 268 82 16 10
shoplot 268 89 s
shoplot 272 89 s
shoplot 276 89 s
shoplot 280 89 s
shoplot 270 83 s
shoplot 277 83 s
place Tech Corner 2 | H | 286 80 14 10
techhub 296 80 s
shoplot 286 81 s
shoplot 291 81 s
shoplot 286 87 s
shoplot 290 87 s
place Condos | C | 302 82 13 10
condo 302 82 s
condo 307 83 s
condo 312 82 s
place Taman 23 | T | 317 80 17 12
terrace 317 80 e
terrace 322 81 s
terrace 322 87 s
place Condos 2 | C | 336 81 9 11
condo 336 81 s*
condo 336 85 s*
condo 336 89 s*
place Shophouses 7 | S | 133 98 15 11
shoplot 145 98 e
shoplot 145 102 e
shoplot 133 106 s
shoplot 137 106 s
shoplot 141 106 s
shoplot 137 99 s
place College and Library 6 | E | 150 98 13 10
hall 150 98 s
library 150 103 s
kolej 157 101 s
place Campus 4 | U | 183 98 15 10
university 184 99 s
place School and Clinic 7 | Q | 200 101 13 8
hospital 200 101 s
school 208 101 s
place Food Court 7 | D | 221 99 13 10
mamak 221 99 s
hawker 227 99 s
mamak 223 105 s
place Worship Row 5 | J | 239 98 19 9
tokong 239 98 s
gereja 239 104 s
masjid 245 98 s
kuil 253 101 s
place Tech Corner 3 | H | 268 98 13 10
techhub 268 98 s
shoplot 273 98 s
shoplot 277 98 s
shoplot 273 105 s
shoplot 277 105 s
place Condos 3 | C | 282 98 9 11
condo 282 98 s*
condo 282 102 s*
condo 282 106 s*
place Taman 24 | T | 296 98 12 11
terrace 296 98 s
terrace 296 103 s
terrace 296 107 s
place Tech Corner 4 | H | 309 98 14 10
techhub 319 98 s
shoplot 309 99 s
shoplot 314 99 s
shoplot 309 105 s
shoplot 313 105 s
place Condos 4 | C | 324 98 9 11
condo 324 98 s*
condo 324 102 s*
condo 324 106 s*
place Condos 5 | C | 338 98 13 10
condo 338 98 s
condo 343 99 s
condo 348 98 s
place Condos 6 | C | 353 98 9 11
condo 353 98 s*
condo 353 102 s*
condo 353 106 s*
place Night Out 2 | V | 134 114 13 11
futsal 134 114 s
bowling 141 115 s
cinema 141 120 s
karaoke 134 121 s
place Mall 3 | M | 149 116 11 9
mall 149 116 s
shoplot 156 116 s
shoplot 156 122 s
place Food Court 8 | D | 162 116 14 9
hawker 162 120 s
mamak 170 116 s
mamak 171 121 s
place Lake 7 | k | 178 113 14 11
lake 178 113 s
place Lake 8 | k | 194 114 14 11
lake 194 114 s
place Night Out 3 | V | 210 113 20 10
cinema 210 118 s
karaoke 217 119 s
bowling 224 118 s
futsal 218 113 s
place Park 9 | P | 232 114 14 11
park 232 114 s
gym 241 116 s
place College and Library 7 | E | 248 113 13 10
kolej 248 113 s
library 255 113 s
hall 251 119 s
place Shophouses 8 | S | 267 113 12 10
shoplot 267 113 s
shoplot 271 113 s
shoplot 275 113 s
shoplot 267 120 s
shoplot 271 120 s
shoplot 275 120 s
place Food Court 9 | D | 280 114 12 11
hawker 280 114 s
mamak 280 121 s
mamak 288 115 e
place Tech Corner 5 | H | 293 113 13 10
techhub 293 113 s
shoplot 298 113 s
shoplot 302 113 s
shoplot 298 120 s
shoplot 302 120 s
place Condos 7 | C | 311 114 9 11
condo 311 114 s*
condo 311 118 s*
condo 311 122 s*
place Shophouses 9 | S | 321 113 12 10
shoplot 321 113 s
shoplot 325 113 s
shoplot 329 113 s
shoplot 321 120 s
shoplot 325 120 s
shoplot 329 120 s
place Condos 8 | C | 338 113 9 11
condo 338 113 s*
condo 338 117 s*
condo 338 121 s*
place Condos 9 | C | 349 115 13 10
condo 349 115 s
condo 354 116 s
condo 359 115 s
place Food Court 10 | D | 132 130 13 10
mamak 132 130 s
hawker 138 130 s
mamak 134 136 s
place School and Clinic 8 | Q | 146 132 13 8
hospital 146 132 s
school 154 132 s
place Shophouses 10 | S | 163 129 12 10
shoplot 163 129 s
shoplot 167 129 s
shoplot 171 129 s
shoplot 163 136 s
shoplot 167 136 s
shoplot 171 136 s
place Flats 11 | F | 191 129 9 11
flat 191 129 s*
flat 191 135 s*
place Lake 9 | k | 204 129 14 11
lake 204 129 s
place Shophouses 11 | S | 219 129 15 11
shoplot 231 129 e
shoplot 231 133 e
shoplot 219 137 s
shoplot 223 137 s
shoplot 227 137 s
shoplot 223 130 s
place Lake 10 | k | 238 129 14 11
lake 238 129 s
place Flats 12 | F | 253 129 9 11
flat 253 129 s*
flat 253 135 s*
place Food Court 11 | D | 269 131 14 9
hawker 269 135 s
mamak 277 131 s
mamak 278 136 s
place Shophouses 12 | S | 285 132 20 8
shoplot 285 137 s
shoplot 289 137 s
shoplot 293 137 s
shoplot 297 137 s
shoplot 301 137 s
shoplot 293 132 s
place Flats 13 | F | 311 129 9 11
flat 311 129 s*
flat 311 135 s*
place Condos 10 | C | 338 129 9 11
condo 338 129 s*
condo 338 133 s*
condo 338 137 s*
place School and Clinic 9 | Q | 349 131 13 9
school 349 132 s
hospital 355 131 s
place Worship Row 6 | J | 133 146 19 10
masjid 133 146 s
tokong 141 146 s
kuil 141 152 s
gereja 147 149 s
place Flats 14 | F | 153 144 12 10
flat 153 145 s
flat 160 144 s
place Lake 11 | k | 166 145 14 11
lake 166 145 s
place Park 10 | P | 185 144 14 11
gym 185 148 s
park 191 144 s
place Night Out 4 | V | 200 145 13 11
cinema 200 145 s
karaoke 207 145 s
bowling 200 152 s
futsal 207 151 s
place College and Library 8 | E | 218 146 13 10
hall 218 146 s
library 218 151 s
kolej 225 149 s
place Lake 12 | k | 232 144 14 11
lake 232 144 s
place Flats 15 | F | 247 147 15 9
flat 247 147 e*
flat 253 150 s*
place School and Clinic 10 | Q | 268 148 13 8
hospital 268 148 s
school 276 148 s
place Worship Row 7 | J | 283 146 19 10
masjid 283 146 s
tokong 291 146 s
kuil 291 152 s
gereja 297 149 s
place Condos 11 | C | 303 144 9 11
condo 303 144 s*
condo 303 148 s*
condo 303 152 s*
place Condos 12 | C | 313 145 9 11
condo 313 145 s*
condo 313 149 s*
condo 313 153 s*
place Worship Row 8 | J | 327 147 19 9
tokong 327 147 s
gereja 327 153 s
masjid 333 147 s
kuil 341 150 s
place Condos 13 | C | 348 144 13 10
condo 348 144 s
condo 353 145 s
condo 358 144 s
place Night Out 5 | V | 150 160 13 11
futsal 150 160 s
bowling 157 161 s
cinema 157 166 s
karaoke 150 167 s
place Food Court 12 | D | 165 160 12 11
hawker 165 160 s
mamak 165 167 s
mamak 173 161 e
place Flats 16 | F | 179 160 9 11
flat 179 160 s*
flat 179 166 s*
place Mall 4 | M | 190 160 9 10
mall 190 160 s*
shoplot 190 167 s
shoplot 194 167 s
place Night Out 6 | V | 200 160 13 11
cinema 200 160 s
karaoke 207 160 s
bowling 200 167 s
futsal 207 166 s
place Shophouses 13 | S | 218 160 12 10
shoplot 218 160 s
shoplot 222 160 s
shoplot 226 160 s
shoplot 218 167 s
shoplot 222 167 s
shoplot 226 167 s
place Park 11 | P | 248 160 14 11
park 248 160 s
gym 257 162 s
place Condos 14 | C | 269 160 9 11
condo 269 160 s*
condo 269 164 s*
condo 269 168 s*
place Flats 17 | F | 281 160 9 11
flat 281 160 s*
flat 281 166 s*
place Condos 15 | C | 293 161 14 10
condo 293 161 e*
condo 298 162 e*
condo 303 161 e*
place Condos 16 | C | 342 162 14 9
condo 342 162 s
condo 347 162 s*
condo 347 167 s*
place School and Clinic 11 | Q | 150 178 16 9
school 150 179 s*
hospital 159 178 s
place Night Out 7 | V | 167 175 13 11
cinema 167 175 s
karaoke 174 175 s
bowling 167 182 s
futsal 174 181 s
place Flats 18 | F | 200 177 12 10
flat 200 178 s
flat 207 177 s
place Food Court 13 | D | 213 175 13 10
mamak 213 175 s
hawker 219 175 s
mamak 215 181 s
place Shophouses 14 | S | 230 177 16 10
shoplot 230 184 s
shoplot 234 184 s
shoplot 238 184 s
shoplot 242 184 s
shoplot 232 178 s
shoplot 239 178 s
place Flats 19 | F | 247 178 15 9
flat 247 178 e*
flat 253 181 s*
place Justice Quarter | j | 289 175 15 11
police 289 175 s
jail 294 175 s
court 298 175 s
prison 289 180 s
rehab 300 180 s
place Justice Quarter 2 | j | 326 176 15 11
prison 332 176 s
rehab 326 176 s
police 326 183 s
jail 331 183 s
court 335 183 s
place Worship Row 9 | J | 165 193 25 9
tokong 165 198 s
masjid 171 193 s
kuil 179 198 s
gereja 185 199 s
place Wood 4 | f | 193 191 14 11
forest 193 191 s
place School and Clinic 12 | Q | 232 191 13 9
school 232 192 s
hospital 238 191 s
place Wood 5 | f | 247 191 14 11
forest 247 191 s
place Wood 6 | f | 280 191 14 11
forest 280 191 s
place Wood 7 | f | 308 191 14 11
forest 308 191 s
place Wood 8 | f | 336 191 14 11
forest 336 191 s

# plots the town grows on, in the order they are built
grow 76 81 palm
grow 100 34 scrub
grow 164 98 forest
grow 69 160 palm
grow 37 130 scrub
grow 8 114 forest
grow 176 129 palm
grow 19 65 scrub
grow 192 50 forest
grow 162 19 palm
grow 185 175 scrub
grow 232 160 forest
grow 210 191 palm
grow 235 18 scrub
grow 315 65 forest
grow 322 129 palm
grow 347 80 scrub
grow 320 160 forest

# trees
palm 157.4 5.4
bush 143.4 6.4
bush 156.4 9.4
palm 142.4 11.4
palm 155.4 14.4
bush 141.4 15.4
bush 154.4 18.4
palm 140.4 20.4
palm 153.4 23.4
bush 139.4 24.4
bush 152.4 27.4
palm 138.4 29.4
bush 150.4 36.4
palm 135.4 38.4
palm 148.4 41.4
bush 134.4 42.4
bush 147.4 45.4
palm 145.4 50.4
bush 131.4 51.4
bush 144.4 54.4
palm 129.4 56.4
palm 142.4 59.4
bush 128.4 60.4
palm 126.4 65.4
palm 138.4 68.4
bush 124.4 69.4
bush 137.4 72.4
palm 122.4 74.4
palm 135.4 77.4
bush 120.4 78.4
bush 133.4 81.4
palm 118.4 83.4
palm 131.4 86.4
bush 117.4 87.4
bush 130.4 90.4
palm 112.4 101.4
palm 125.4 104.4
bush 111.4 105.4
bush 124.4 108.4
palm 109.4 110.4
palm 122.4 113.4
bush 108.4 114.4
bush 121.4 117.4
palm 106.4 119.4
palm 120.4 122.4
bush 105.4 123.4
palm 118.4 131.4
bush 104.4 132.4
bush 117.4 135.4
palm 103.4 137.4
palm 117.4 140.4
bush 103.4 141.4
bush 118.4 144.4
palm 104.4 146.4
palm 119.4 149.4
bush 106.4 150.4
bush 121.4 153.4
palm 108.4 155.4
bush 126.4 162.4
palm 113.4 164.4
palm 129.4 167.4
bush 116.4 168.4
bush 131.4 171.4
palm 119.4 173.4
palm 134.4 176.4
bush 121.4 177.4
bush 137.4 180.4
palm 124.4 182.4
palm 140.4 185.4
bush 127.4 186.4
bush 143.4 189.4
palm 130.4 191.4
palm 146.4 194.4
bush 133.4 195.4
bush 149.4 198.4
palm 136.4 200.4
palm 152.4 203.4
bush 139.4 204.4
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
rain 281.3 1.4
palm 285.4 1.4
rain 289.5 1.6
rain 301.3 1.4
palm 305.4 1.4
rain 309.5 1.6
rain 321.3 1.4
palm 325.4 1.4
rain 329.5 1.6
rain 341.3 1.4
palm 345.4 1.4
rain 349.5 1.6
rain 361.3 1.4
palm 365.4 1.4
rain 3.5 4.5
rain 19.3 4.3
rain 23.5 4.5
palm 31.4 4.5
rain 39.3 4.3
palm 71.4 4.5
rain 79.3 4.3
rain 83.5 4.5
palm 91.4 4.5
rain 104.5 4.5
palm 111.4 4.5
rain 119.3 4.3
rain 123.5 4.5
palm 131.4 4.5
rain 139.3 4.3
rain 160.3 4.3
rain 199.3 4.3
rain 203.5 4.5
rain 243.5 4.5
rain 259.3 4.3
palm 311.4 4.5
rain 363.5 4.5
rain 1.5 7.5
rain 41.5 7.5
rain 65.3 8.4
rain 85.3 7.3
palm 93.4 7.5
rain 121.5 7.5
palm 133.4 7.5
rain 242.5 7.5
rain 245.3 7.3
palm 294.4 7.5
rain 365.3 7.3
rain 3.3 10.4
palm 39.4 10.5
palm 99.4 10.5
palm 120.4 10.5
rain 135.5 10.6
palm 139.4 10.5
palm 159.4 10.5
rain 243.3 10.4
palm 260.4 11.5
rain 295.5 10.6
rain 363.3 10.4
rain 132.3 16.4
palm 135.4 16.4
palm 1.4 19.4
rain 53.5 19.6
palm 61.4 19.4
rain 69.3 19.4
rain 73.5 19.6
palm 101.4 19.4
palm 122.4 19.4
rain 133.5 19.6
palm 181.4 19.4
rain 189.3 19.4
palm 201.4 19.4
rain 209.3 19.4
rain 213.5 19.6
palm 221.4 19.4
rain 229.3 19.4
rain 233.5 19.6
rain 294.5 19.6
palm 301.4 19.4
rain 309.3 19.4
rain 313.5 19.6
palm 341.4 19.4
rain 15.3 23.4
rain 71.5 22.6
rain 132.5 22.6
rain 135.3 22.4
rain 156.3 22.4
palm 184.4 22.4
rain 191.5 22.6
palm 203.4 22.4
rain 212.5 22.6
rain 215.3 22.4
palm 223.4 22.4
rain 231.5 22.6
rain 73.3 25.4
rain 133.3 25.4
rain 294.3 26.4
rain 306.5 26.6
rain 366.5 25.6
rain 1.3 31.4
palm 366.4 31.4
rain 23.5 34.5
palm 31.4 34.4
palm 91.4 34.4
rain 119.3 34.3
rain 123.5 34.5
palm 132.4 34.4
rain 179.3 34.3
palm 231.4 34.4
rain 279.3 34.3
rain 323.5 34.5
palm 331.4 34.4
rain 339.3 34.3
rain 343.5 34.5
rain 1.5 37.5
rain 41.5 38.5
rain 61.5 38.5
palm 153.4 37.4
rain 186.3 37.3
rain 281.5 37.5
palm 293.4 37.4
rain 361.5 37.5
rain 366.3 37.3
rain 155.5 40.5
rain 176.5 40.5
palm 179.4 40.4
rain 183.3 40.3
palm 199.4 41.4
rain 204.3 41.3
rain 255.5 40.5
palm 259.4 40.4
palm 279.4 40.4
rain 323.3 41.3
palm 339.4 41.4
rain 132.3 46.3
rain 151.3 46.3
palm 155.4 46.4
palm 1.4 49.4
palm 61.4 50.4
palm 81.4 50.4
rain 114.5 50.5
palm 121.4 50.4
rain 149.3 49.3
rain 153.5 49.5
palm 161.4 49.4
rain 169.3 49.3
rain 173.5 49.5
rain 210.3 49.3
rain 213.5 49.5
palm 221.4 49.4
rain 229.3 49.3
rain 233.5 49.5
palm 281.4 49.4
rain 289.3 49.3
rain 310.3 49.3
rain 313.5 49.5
palm 321.4 49.4
rain 329.3 49.3
rain 334.5 49.5
palm 341.4 49.4
palm 23.4 53.4
rain 31.5 53.5
rain 35.3 53.3
palm 84.4 52.4
rain 115.3 53.3
palm 124.4 52.4
rain 151.5 52.5
rain 155.3 52.3
rain 296.3 52.3
rain 114.3 56.3
rain 125.5 55.5
palm 149.4 55.4
rain 153.3 55.3
rain 334.3 55.3
rain 366.5 55.5
rain 1.3 61.3
palm 366.4 61.4
rain 63.5 65.5
rain 80.3 65.3
rain 83.5 65.5
palm 91.4 65.5
rain 119.3 65.3
rain 123.5 65.5
rain 140.3 65.3
palm 171.4 65.5
rain 183.5 65.5
rain 299.3 65.3
rain 344.5 65.5
rain 1.5 67.5
rain 41.5 68.5
rain 46.3 68.3
rain 62.5 68.5
palm 94.4 67.5
palm 114.4 67.5
rain 121.5 68.5
rain 145.3 67.3
rain 162.5 67.5
rain 182.5 68.5
rain 186.3 67.3
palm 233.4 67.5
rain 245.3 67.3
rain 282.5 68.5
rain 285.3 68.3
palm 293.4 68.5
rain 302.5 67.5
palm 333.4 68.5
rain 366.3 67.3
rain 115.5 70.5
palm 119.4 71.5
palm 140.4 71.5
palm 199.4 70.5
rain 203.3 71.3
palm 280.4 71.5
palm 75.4 76.5
rain 92.3 76.3
palm 95.4 76.5
palm 115.4 76.5
rain 139.5 76.5
palm 1.4 79.5
rain 114.5 79.5
rain 154.5 80.5
rain 170.3 80.3
rain 173.5 80.5
palm 181.4 80.5
palm 201.4 80.5
rain 209.3 80.3
palm 221.4 80.5
rain 229.3 80.3
rain 233.5 80.5
palm 241.4 80.5
rain 269.3 80.3
rain 273.5 80.5
palm 281.4 80.5
palm 301.4 80.5
rain 309.3 80.3
rain 313.5 80.5
palm 3.4 82.5
rain 11.5 82.5
rain 51.5 82.5
rain 55.3 82.3
palm 63.4 82.5
palm 103.4 82.5
rain 115.3 82.3
rain 136.3 82.3
palm 183.4 83.5
rain 275.3 83.3
palm 284.4 82.5
rain 114.3 85.3
rain 134.3 85.3
rain 253.3 85.3
rain 285.5 85.5
palm 290.4 85.5
rain 325.5 85.5
palm 329.4 85.5
rain 333.3 85.3
rain 366.5 85.5
rain 1.3 91.3
rain 30.5 91.5
rain 41.3 91.3
rain 49.5 91.5
rain 61.3 91.3
palm 65.4 91.5
rain 169.5 91.5
rain 189.5 91.5
palm 245.4 91.5
rain 261.3 91.3
palm 285.4 91.5
rain 321.3 91.3
palm 325.4 91.5
rain 329.5 91.5
palm 366.4 91.5
rain 1.5 98.5
rain 6.3 98.3
palm 13.4 98.5
rain 21.5 98.5
rain 25.3 98.3
palm 54.4 98.5
rain 61.5 98.5
rain 65.3 98.3
palm 73.4 98.5
palm 93.4 98.5
rain 101.5 98.5
rain 105.3 98.3
palm 113.4 98.5
palm 133.4 98.5
rain 142.5 98.5
rain 161.5 98.5
rain 182.5 98.5
rain 201.5 98.5
rain 205.3 98.3
palm 253.4 98.5
rain 261.5 98.5
rain 366.3 98.3
palm 20.4 101.5
rain 95.5 101.5
rain 103.3 101.3
rain 135.5 101.5
rain 143.3 101.3
palm 219.4 100.5
rain 235.5 100.5
palm 259.4 101.5
rain 295.5 101.5
palm 299.4 101.5
rain 304.3 101.3
palm 55.4 107.5
rain 219.5 106.5
rain 231.3 106.3
palm 235.4 106.5
palm 255.4 107.5
rain 259.5 106.5
palm 1.4 109.5
palm 21.4 109.5
palm 42.4 109.5
rain 50.3 109.3
rain 93.5 109.5
palm 101.4 109.5
palm 103.4 112.5
rain 132.5 113.5
palm 143.4 113.5
rain 151.5 113.5
rain 155.3 113.3
palm 163.4 113.5
rain 171.5 113.5
rain 175.3 113.3
rain 211.5 113.5
rain 215.3 113.3
palm 243.4 113.5
rain 291.5 113.5
rain 351.5 113.5
rain 355.3 113.3
rain 6.5 115.5
rain 25.5 115.5
palm 29.4 115.5
rain 33.3 115.3
rain 105.5 115.5
rain 125.5 115.5
rain 166.5 115.5
palm 209.4 116.5
rain 213.3 116.3
rain 225.5 115.5
palm 229.4 115.5
rain 366.5 115.5
rain 1.3 121.3
palm 6.4 121.5
rain 42.3 121.3
rain 101.3 121.3
palm 125.4 121.5
rain 249.5 121.5
rain 261.3 121.3
palm 286.4 121.5
rain 289.5 121.5
palm 366.4 121.5
rain 23.5 124.5
rain 43.5 124.5
rain 59.3 124.3
rain 79.3 124.3
rain 123.5 124.5
palm 132.4 124.5
rain 223.5 124.5
rain 243.5 124.5
palm 251.4 124.5
rain 259.3 124.3
palm 291.4 124.5
rain 1.5 127.5
rain 366.3 127.3
rain 15.5 130.6
palm 19.4 130.5
rain 75.5 130.6
palm 79.4 130.5
rain 123.3 130.4
rain 155.5 130.6
palm 219.4 130.5
rain 275.5 130.6
rain 283.3 130.4
rain 295.5 130.6
palm 299.4 130.5
rain 303.3 130.4
rain 120.5 136.6
rain 132.3 136.4
rain 140.5 137.6
palm 1.4 139.5
rain 33.5 139.6
palm 82.4 140.5
rain 93.5 140.6
palm 121.4 139.5
rain 233.5 139.6
palm 123.4 142.5
rain 54.3 145.4
rain 85.5 145.6
rain 125.5 145.6
palm 149.4 145.5
rain 185.5 145.6
palm 189.4 145.5
rain 225.5 145.6
palm 229.4 145.5
palm 249.4 145.5
rain 253.3 145.4
palm 269.4 145.5
rain 273.3 145.4
rain 326.5 145.6
palm 329.4 145.5
rain 333.3 145.4
rain 345.5 145.6
rain 366.5 145.6
rain 1.3 151.4
palm 6.4 151.5
palm 25.4 151.5
rain 29.5 151.6
rain 101.3 151.4
palm 125.4 151.5
palm 366.4 151.5
rain 20.3 154.4
rain 23.5 154.6
rain 103.5 154.6
rain 124.5 154.6
palm 151.4 154.5
rain 159.3 154.4
rain 164.5 154.6
rain 184.5 155.6
rain 299.3 154.4
palm 351.4 154.5
rain 359.3 155.4
rain 1.5 157.6
rain 366.3 157.4
rain 15.5 160.6
palm 19.4 160.5
rain 23.3 160.4
rain 35.5 160.6
palm 40.4 160.5
rain 43.3 160.4
rain 55.5 160.6
palm 59.4 160.5
rain 63.3 160.4
rain 103.3 160.4
rain 135.5 160.6
palm 139.4 160.5
rain 143.3 160.4
palm 259.4 160.5
palm 279.4 160.5
palm 299.4 160.5
rain 315.5 160.6
rain 335.5 160.6
palm 339.4 160.5
rain 343.3 160.4
rain 355.5 160.6
palm 359.4 160.5
rain 111.3 167.4
rain 132.3 166.4
palm 135.4 166.5
rain 139.5 166.6
rain 171.3 166.4
palm 175.4 167.5
rain 279.5 166.6
rain 291.3 166.4
palm 315.4 166.5
palm 335.4 166.5
rain 339.5 166.6
rain 359.5 166.6
palm 1.4 169.5
palm 101.4 169.5
rain 109.3 170.4
rain 113.5 170.6
rain 134.5 169.6
palm 141.4 169.5
rain 173.5 170.6
palm 261.4 169.5
rain 313.5 169.6
palm 361.4 169.5
rain 135.3 172.4
palm 143.4 172.5
rain 6.5 176.6
palm 9.4 176.5
rain 13.3 176.4
rain 45.5 176.6
palm 49.4 176.5
rain 53.3 176.4
rain 65.5 176.6
palm 69.4 176.5
rain 73.3 176.4
palm 89.4 176.5
rain 93.3 176.4
palm 149.4 175.5
rain 153.3 175.4
rain 165.5 175.6
rain 205.5 175.6
palm 209.4 175.5
palm 230.4 175.5
rain 233.3 175.4
rain 245.5 175.6
palm 249.4 175.5
rain 253.3 175.4
palm 269.4 175.5
rain 273.3 175.4
rain 285.5 175.6
rain 305.5 175.6
palm 309.4 175.5
rain 313.3 175.4
rain 345.5 175.6
palm 349.4 175.5
rain 353.3 175.4
rain 366.5 175.6
rain 1.3 181.4
palm 6.4 181.5
rain 22.3 181.4
rain 61.3 181.4
rain 121.3 181.4
rain 141.3 181.4
rain 221.3 182.4
palm 225.4 181.5
rain 230.5 181.6
palm 245.4 181.5
rain 269.5 181.6
rain 281.3 181.4
palm 285.4 181.5
palm 305.4 181.5
rain 309.5 181.6
rain 321.3 181.4
rain 342.3 181.4
palm 345.4 181.5
rain 349.5 181.6
rain 361.3 181.4
palm 366.4 181.5
rain 23.5 184.6
rain 39.3 184.4
palm 112.4 184.5
rain 119.3 184.4
rain 123.5 185.6
rain 143.5 184.6
palm 151.4 185.5
rain 224.5 184.6
palm 271.4 184.5
rain 279.3 184.4
rain 283.5 184.6
palm 311.4 184.5
rain 319.3 184.4
rain 323.5 184.6
rain 343.5 184.6
palm 351.4 184.5
rain 359.3 184.4
rain 1.5 187.6
rain 121.5 188.6
rain 366.3 187.4
rain 15.5 191.6
palm 19.4 191.5
rain 23.3 191.4
palm 39.4 191.5
rain 43.3 191.4
rain 55.5 191.6
palm 59.4 191.5
rain 63.3 191.4
rain 75.5 191.6
rain 83.3 191.4
rain 95.5 191.6
palm 119.4 191.5
rain 124.3 190.4
rain 155.5 191.6
rain 163.3 191.4
rain 175.5 191.6
palm 179.4 191.5
rain 183.3 191.4
rain 275.5 191.6
rain 295.5 191.6
palm 299.4 191.5
rain 303.3 191.4
rain 323.3 191.4
rain 355.5 191.6
palm 359.4 191.5
rain 119.5 196.6
rain 152.3 196.4
palm 155.4 196.5
rain 179.5 196.6
rain 191.3 196.4
rain 271.3 196.4
palm 275.4 196.5
palm 295.4 196.5
rain 299.5 196.6
rain 331.3 196.4
rain 351.3 196.4
palm 355.4 196.5
rain 359.5 196.6
palm 1.4 199.5
palm 121.4 199.5
rain 129.3 199.4
rain 133.5 199.6
rain 153.5 199.6
palm 162.4 199.5
rain 230.3 199.4
rain 269.3 199.4
rain 273.5 199.6
palm 301.4 199.5
rain 329.3 199.4
rain 333.5 199.6
rain 353.5 199.6
palm 361.4 199.5
palm 103.4 202.5
rain 111.5 202.6
palm 123.4 202.5
rain 131.5 202.6
rain 135.3 203.4
rain 155.3 202.4
rain 125.5 205.6
palm 129.4 205.5
rain 133.3 206.4
rain 154.3 206.4
rain 165.5 206.6
palm 169.4 206.5
rain 173.3 206.4
rain 185.5 206.6
palm 189.4 206.5
rain 193.3 206.4
rain 205.5 206.6
palm 209.4 206.5
rain 213.3 206.4
rain 225.5 206.6
palm 229.4 206.5
rain 233.3 206.4
rain 245.5 206.6
palm 249.4 206.5
rain 253.3 206.4
palm 269.4 206.5
rain 273.3 206.4
rain 285.5 206.6
palm 289.4 206.5
rain 293.3 206.4
rain 305.5 206.6
palm 309.4 206.5
rain 313.3 206.4
rain 325.5 206.6
palm 329.4 206.5
rain 333.3 206.4
rain 345.5 206.6
palm 349.4 206.5
rain 353.3 206.4
rain 366.5 205.6
`);
