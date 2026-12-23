// Hand-designed map: Capital town, bandaraya size (700 to 2,000 founders). Drawn as rows of neighbourhoods in tools/map-plans.py and
// measured by tools/draw-maps.py: change the plan there and run it again, not this file. How to read it: js/data/town-maps.js.
//
// The idea: a seat of government laid out on the east bank. The station road crosses the river to the square with the town hall;
// offices, banks and malls stand round it, and a chain of lakes and parks makes a green axis through the middle. Condos and the
// bungalow hills lie behind the towers, the old shophouse town and the flats across the water in the west, and the few factories
// stay in one corner.
LES.TownMaps.add('capital', 'bandaraya', `
size 380 209
river 8  0:160 42:141 88:160 130:171 171:152 209:137
centre 193 104

# streets: kind, h (east-west) or v (north-south), x, y, length, width
trunk h 0 93 380 4
street h 3 16 135 2
street h 3 31 374 2
street h 3 47 135 2
street h 3 62 374 2
street h 3 78 148 2
street h 3 111 148 2
street h 3 126 374 2
street h 3 142 148 2
street h 3 157 374 2
street h 3 173 131 2
street h 3 188 131 2
street h 3 204 131 2
street h 171 15 206 2
street h 171 46 206 2
street h 184 77 193 2
street h 184 110 193 2
street h 184 141 193 2
street h 163 172 214 2
street h 163 188 214 2
street h 163 203 214 2
street v 36 16 17 2
street v 57 31 18 2
street v 98 16 48 2
street v 41 47 17 2
street v 3 16 64 2
main v 135 16 64 3
street v 85 62 18 2
street v 16 78 19 2
street v 68 78 19 2
street v 110 78 19 2
street v 31 111 17 2
street v 70 111 17 2
street v 98 111 17 2
street v 83 126 18 2
main v 148 78 81 3
street v 48 126 33 2
street v 105 142 17 2
street v 79 157 18 2
street v 54 173 17 2
street v 3 93 113 2
main v 131 157 49 3
street v 41 188 18 2
street v 92 188 18 2
street v 332 15 18 2
street v 209 15 33 2
street v 247 15 33 2
street v 311 31 17 2
street v 345 31 17 2
street v 171 15 49 2
street v 223 46 33 2
street v 250 62 17 2
street v 328 62 17 2
street v 312 77 20 2
street v 346 77 20 2
street v 234 93 19 2
street v 324 110 33 2
street v 225 126 17 2
street v 238 141 18 2
street v 184 62 112 2
street v 217 157 17 2
street v 251 157 17 2
street v 324 157 17 2
street v 200 172 18 2
street v 238 172 18 2
street v 311 172 18 2
street v 347 172 18 2
main v 281 15 194 3
street v 375 15 190 2
street v 163 172 33 2
street v 225 188 17 2
street v 325 188 17 2

# neighbourhoods: name | district letter | x y w h, then what stands in it
place Station Road | N | 0 85 14 8
rail 0 85 s 14x2
station 3 87 s
place Hill | m | 6 4 14 11
hill 6 4 s
place Wood | f | 21 3 14 11
forest 21 3 s
place Hill 2 | m | 40 3 14 11
hill 40 3 s
place Kampung | K | 55 5 14 10
kampung 55 6 s
kampung 60 5 s
kampung 66 6 s
kampung 56 12 s
kampung 61 11 s
kampung 66 12 s
place Wood 2 | f | 70 3 14 11
forest 70 3 s
place Taman | T | 89 5 13 10
terrace 89 5 s
terrace 90 9 s
terrace 89 13 s
place Kampung 2 | K | 103 6 17 9
kampung 103 6 e
kampung 103 11 s
kampung 109 7 s
kampung 110 12 s
kampung 116 6 s
kampung 116 11 e
place Kampung 3 | K | 121 4 13 11
kampung 121 4 s
kampung 126 4 s
kampung 131 5 s
kampung 121 11 e
kampung 126 12 s
kampung 131 11 s
place Wood 3 | f | 6 19 14 11
forest 6 19 s
place Hill 3 | m | 21 19 14 11
hill 21 19 s
place Kampung 4 | K | 42 23 19 7
kampung 42 23 s
kampung 47 24 s
kampung 52 23 s
kampung 57 24 s
kampung 44 27 s
kampung 54 27 s
place Hill 4 | m | 64 19 14 11
hill 64 19 s
place Hill 5 | m | 81 19 14 11
hill 81 19 s
place Kampung 5 | K | 103 20 14 10
kampung 103 21 s
kampung 108 20 s
kampung 114 21 s
kampung 104 27 s
kampung 109 26 s
kampung 114 27 s
place Taman 2 | T | 120 19 12 11
terrace 120 19 s
terrace 120 24 s
terrace 120 28 s
place Kampung 6 | K | 7 37 17 9
kampung 7 37 e
kampung 7 42 s
kampung 13 38 s
kampung 14 43 s
kampung 20 37 s
kampung 20 42 e
place Wood 4 | f | 26 34 14 11
forest 26 34 s
place Padi Fields | A | 42 35 14 11
padi 42 35 s 14x6
kampung 42 43 s
kampung 47 42 s
kampung 53 43 s
place Kampung 7 | K | 62 34 13 11
kampung 62 34 s
kampung 67 34 s
kampung 72 35 s
kampung 62 41 e
kampung 67 42 s
kampung 72 41 s
place Kampung 8 | K | 77 39 19 7
kampung 77 39 s
kampung 82 40 s
kampung 87 39 s
kampung 92 40 s
kampung 79 43 s
kampung 89 43 s
place Worship Row | J | 101 36 19 10
masjid 101 36 s
tokong 109 36 s
kuil 109 42 s
gereja 115 39 s
place Food Court | D | 121 34 13 10
mamak 121 34 s
hawker 127 34 s
mamak 123 40 s
place Wood 5 | f | 8 50 14 11
forest 8 50 s
place Wood 6 | f | 25 50 14 11
forest 25 50 s
place Kampung 9 | K | 46 50 14 10
kampung 46 51 s
kampung 51 50 s
kampung 57 51 s
kampung 47 57 s
kampung 52 56 s
kampung 57 57 s
place Kampung 10 | K | 62 52 17 9
kampung 62 52 e
kampung 62 57 s
kampung 68 53 s
kampung 69 58 s
kampung 75 52 s
kampung 75 57 e
place Padi Fields 2 | A | 81 50 15 11
padi 81 55 s 15x6
kampung 81 50 s
kampung 87 51 s
kampung 93 50 s
place Park | P | 103 50 14 11
park 103 50 s
gym 112 52 s
place School and Clinic | Q | 120 53 13 8
hospital 120 53 s
school 128 53 s
place Taman 3 | T | 7 65 17 12
terrace 7 65 e
terrace 12 66 s
terrace 12 72 s
place Taman 4 | T | 42 67 16 10
terrace 42 67 s
terrace 46 71 s
terrace 43 75 s
place Taman 5 | T | 59 65 12 11
terrace 59 65 s
terrace 59 70 s
terrace 59 74 s
place Shophouses | S | 72 67 12 10
shoplot 72 67 s
shoplot 76 67 s
shoplot 80 67 s
shoplot 72 74 s
shoplot 76 74 s
shoplot 80 74 s
place Taman 6 | T | 89 65 13 10
terrace 89 65 s
terrace 90 69 s
terrace 89 73 s
place Park 2 | P | 120 65 14 11
gym 120 69 s
park 126 65 s
place Taman 7 | T | 20 82 16 10
terrace 20 82 s
terrace 24 86 s
terrace 21 90 s
place Park 3 | P | 38 81 14 11
park 38 81 s
gym 47 83 s
place Taman 8 | T | 54 81 12 11
terrace 54 81 s
terrace 54 86 s
terrace 54 90 s
place Worship Row 2 | J | 73 81 19 9
tokong 73 81 s
gereja 73 87 s
masjid 79 81 s
kuil 87 84 s
place Food Court 2 | D | 94 83 14 9
hawker 94 87 s
mamak 102 83 s
mamak 103 88 s
place School and Clinic 2 | Q | 115 83 16 9
school 115 84 s*
hospital 124 83 s
place Taman 9 | T | 133 81 13 10
terrace 133 81 s
terrace 134 85 s
terrace 133 89 s
place Gateway Square | G | 7 102 13 8
depot 7 104 s
memorial 14 102 s
place Flats | F | 22 98 9 11
flat 22 98 s*
flat 22 104 s*
place Taman 10 | T | 33 99 12 11
terrace 33 99 s
terrace 33 104 s
terrace 33 108 s
place Flats 2 | F | 47 98 12 10
flat 47 99 s
flat 54 98 s
place Park 4 | P | 77 98 14 11
gym 77 102 s
park 83 98 s
place Shophouses 2 | S | 93 100 16 10
shoplot 93 107 s
shoplot 97 107 s
shoplot 101 107 s
shoplot 105 107 s
shoplot 95 101 s
shoplot 102 101 s
place Offices | O | 111 98 13 11
office 111 98 s
bank 117 98 s
bursa 117 104 s
place Padang | g | 126 101 20 9
townhall 126 101 s
padang 135 101 s 11x9
place Flats 3 | F | 21 114 9 11
flat 21 114 s*
flat 21 120 s*
place Taman 11 | T | 34 114 12 11
terrace 34 114 s
terrace 34 119 s
terrace 34 123 s
place Flats 4 | F | 47 114 9 11
flat 47 114 s*
flat 47 120 s*
place Shophouses 3 | S | 57 114 12 10
shoplot 57 114 s
shoplot 61 114 s
shoplot 65 114 s
shoplot 57 121 s
shoplot 61 121 s
shoplot 65 121 s
place Flats 5 | F | 73 114 9 11
flat 73 114 s*
flat 73 120 s*
place Offices 2 | O | 101 114 15 10
office 101 114 s*
office 101 120 s*
bank 112 117 s
place Offices 3 | O | 117 114 16 11
office 117 114 s
office 123 115 s
bank 129 119 s
place Night Out | V | 134 114 13 11
cinema 134 114 s
karaoke 141 114 s
bowling 134 121 s
futsal 141 120 s
place Food Court 3 | D | 7 130 12 11
hawker 7 130 s
mamak 7 137 s
mamak 15 131 e
place Flats 6 | F | 21 129 12 10
flat 21 130 s
flat 28 129 s
place School and Clinic 3 | Q | 34 132 13 9
school 34 133 s
hospital 40 132 s
place Park 5 | P | 68 130 14 11
park 68 130 s
gym 77 132 s
place Taman 12 | T | 87 130 12 11
terrace 87 130 s
terrace 87 135 s
terrace 87 139 s
place Worship Row 3 | J | 100 129 19 10
masjid 100 129 s
tokong 108 129 s
kuil 108 135 s
gereja 114 132 s
place Food Court 4 | D | 120 131 13 10
mamak 120 131 s
hawker 126 131 s
mamak 122 137 s
place School and Clinic 4 | Q | 134 133 13 8
hospital 134 133 s
school 142 133 s
place Flats 7 | F | 8 147 15 9
flat 8 147 e*
flat 14 150 s*
place Flats 8 | F | 26 150 20 6
flat 26 150 s*
flat 37 151 s*
place Park 6 | P | 53 145 14 11
gym 53 149 s
park 59 145 s
place Flats 9 | F | 70 145 9 11
flat 70 145 s*
flat 70 151 s*
place Shophouses 4 | S | 82 148 20 8
shoplot 82 153 s
shoplot 86 153 s
shoplot 90 153 s
shoplot 94 153 s
shoplot 98 153 s
shoplot 90 148 s
place School and Clinic 5 | Q | 111 147 16 9
school 111 148 s*
hospital 120 147 s
place Works | W | 7 163 14 9
construction 7 168 s
workshop 7 163 s
warehouse 15 163 s
place Works 2 | W | 23 163 14 9
construction 23 163 s
workshop 31 168 s
warehouse 23 168 s
place Welfare Home | R | 39 163 13 9
welfare 39 164 s
flat 47 163 s
place Factory | I | 53 164 12 8
factory 53 164 s
place Flats 10 | F | 66 162 12 10
flat 66 163 s
flat 73 162 s
place Welfare Home 2 | R | 83 163 10 9
flat 83 167 s*
welfare 85 163 s
place Flats 11 | F | 95 161 9 11
flat 95 161 s*
flat 95 167 s*
place Flats 12 | F | 121 161 9 11
flat 121 161 s*
flat 121 167 s*
place Factory 2 | I | 8 177 14 10
factory 9 178 s
place Factory 3 | I | 24 179 12 8
factory 24 179 s
place Works 3 | W | 38 178 14 9
construction 38 183 s
workshop 38 178 s
warehouse 46 178 s
place Factory 4 | I | 58 176 14 10
factory 59 177 s
place Factory 5 | I | 74 179 12 8
factory 74 179 s
place Park 7 | P | 88 176 14 11
park 88 176 s
gym 97 178 s
place Works 4 | W | 104 178 14 9
construction 104 178 s
workshop 112 183 s
warehouse 104 183 s
place Flats 13 | F | 120 176 9 11
flat 120 176 s*
flat 120 182 s*
place Works 5 | W | 8 194 14 9
construction 8 199 s
workshop 8 194 s
warehouse 16 194 s
place Factory 6 | I | 25 191 14 10
factory 26 192 s
place Factory 7 | I | 46 195 12 8
factory 46 195 s
place Works 6 | W | 60 194 14 9
construction 60 194 s
workshop 68 199 s
warehouse 60 199 s
place Factory 8 | I | 76 191 14 10
factory 77 192 s
place Works 7 | W | 97 194 14 9
construction 97 199 s
workshop 97 194 s
warehouse 105 194 s
place Works 8 | W | 114 194 14 9
construction 114 194 s
workshop 122 199 s
warehouse 114 199 s
place School and Clinic 6 | Q | 205 3 13 9
school 205 4 s
hospital 211 3 s
place Bungalow Hill | B | 226 4 13 10
bungalow 226 4 s
bungalow 233 5 s
bungalow 227 10 s
bungalow 234 10 s
place Hill 6 | m | 261 3 14 11
hill 261 3 s
place Hill 7 | m | 286 3 14 11
hill 286 3 s
place Hill 8 | m | 325 3 14 11
hill 325 3 s
place Hill 9 | m | 350 3 14 11
hill 350 3 s
place Lake | k | 176 19 14 11
lake 176 19 s
place Lake 2 | k | 193 18 14 11
lake 193 18 s
place Park 8 | P | 214 18 14 11
gym 214 22 s
park 220 18 s
place Lake 3 | k | 231 19 14 11
lake 231 19 s
place Lake 4 | k | 251 19 14 11
lake 251 19 s
place Condos | C | 287 18 13 10
condo 287 18 s
condo 292 19 s
condo 297 18 s
place Bungalow Hill 2 | B | 302 19 12 11
bungalow 302 19 e
bungalow 308 19 s
bungalow 302 26 s
bungalow 309 25 e
place Hill 10 | m | 316 18 14 11
hill 316 18 s
place Bungalow Hill 3 | B | 337 21 19 9
bungalow 337 21 s
bungalow 344 21 s
bungalow 351 22 s
bungalow 341 26 s
place Hill 11 | m | 359 18 14 11
hill 359 18 s
place School and Clinic 7 | Q | 193 37 13 8
hospital 193 37 s
school 201 37 s
place Food Court 5 | D | 212 34 14 9
hawker 212 38 s
mamak 220 34 s
mamak 221 39 s
place Worship Row 4 | J | 227 35 19 10
masjid 227 35 s
tokong 235 35 s
kuil 235 41 s
gereja 241 38 s
place Lake 5 | k | 251 34 14 11
lake 251 34 s
place Shophouses 5 | S | 267 34 12 10
shoplot 267 34 s
shoplot 271 34 s
shoplot 275 34 s
shoplot 267 41 s
shoplot 271 41 s
shoplot 275 41 s
place Condos 2 | C | 286 34 9 11
condo 286 34 s*
condo 286 38 s*
condo 286 42 s*
place Bungalow Hill 4 | B | 297 35 13 10
bungalow 297 35 s
bungalow 304 36 s
bungalow 298 41 s
bungalow 305 41 s
place Bungalow Hill 5 | B | 315 34 12 11
bungalow 315 34 e
bungalow 321 34 s
bungalow 315 41 s
bungalow 322 40 e
place Condos 3 | C | 329 34 14 10
condo 329 34 e*
condo 334 35 e*
condo 339 34 e*
place Bungalow Hill 6 | B | 348 34 12 11
bungalow 348 34 e
bungalow 354 34 s
bungalow 348 41 s
bungalow 355 40 e
place Bungalow Hill 7 | B | 361 35 13 10
bungalow 361 35 s
bungalow 368 36 s
bungalow 362 41 s
bungalow 369 41 s
place Park 9 | P | 175 50 14 11
park 175 50 s
gym 184 52 s
place Offices 4 | O | 191 49 15 10
office 191 49 s*
office 191 55 s*
bank 202 52 s
place Lake 6 | k | 208 50 14 11
lake 208 50 s
place Dining Corner | Y | 227 49 12 10
finedine 227 49 s
spa 227 55 s
lounge 235 49 s
place Mall | M | 241 52 11 9
mall 241 52 s
shoplot 248 52 s
shoplot 248 58 s
place Offices 5 | O | 254 49 16 11
office 254 49 s
office 260 50 s
bank 266 54 s
place Condos 4 | C | 271 50 9 11
condo 271 50 s*
condo 271 54 s*
condo 271 58 s*
place Dining Corner 2 | Y | 288 51 11 10
lounge 288 51 s
finedine 293 51 s
spa 293 57 s
place School and Clinic 8 | Q | 319 52 16 9
school 319 53 s*
hospital 328 52 s
place Food Court 6 | D | 338 49 12 11
hawker 338 49 s
mamak 338 56 s
mamak 346 50 e
place Worship Row 5 | J | 353 52 19 9
tokong 353 52 s
gereja 353 58 s
masjid 359 52 s
kuil 367 55 s
place Offices 6 | O | 189 66 15 10
office 189 66 s*
office 189 72 s*
bank 200 69 s
place Lake 7 | k | 207 65 14 11
lake 207 65 s
place Mall 2 | M | 226 65 9 10
mall 226 65 s*
shoplot 226 72 s
shoplot 230 72 s
place Tech Corner | H | 236 66 13 10
techhub 236 66 s
shoplot 241 66 s
shoplot 245 66 s
shoplot 241 73 s
shoplot 245 73 s
place Night Out 2 | V | 254 65 13 11
futsal 254 65 s
bowling 261 66 s
cinema 261 71 s
karaoke 254 72 s
place Dining Corner 3 | Y | 268 65 12 10
finedine 268 65 s
spa 268 71 s
lounge 276 65 s
place Dining Corner 4 | Y | 286 65 11 10
lounge 286 65 s
finedine 291 65 s
spa 291 71 s
place Condos 5 | C | 299 66 13 10
condo 299 66 s
condo 304 67 s
condo 309 66 s
place Bungalow Hill 8 | B | 314 65 12 11
bungalow 314 65 e
bungalow 320 65 s
bungalow 314 72 s
bungalow 321 71 e
place Taman 13 | T | 333 66 13 10
terrace 333 66 s
terrace 334 70 s
terrace 333 74 s
place Condos 6 | C | 348 65 9 11
condo 348 65 s*
condo 348 69 s*
condo 348 73 s*
place Golf Club | Z | 359 65 14 11
golf 359 65 s
place Mall 3 | M | 188 83 11 9
mall 188 83 s
shoplot 195 83 s
shoplot 195 89 s
place Food Court 7 | D | 217 82 13 10
mamak 217 82 s
hawker 223 82 s
mamak 219 88 s
place Tech Corner 2 | H | 232 80 14 10
techhub 242 80 s
shoplot 232 81 s
shoplot 237 81 s
shoplot 232 87 s
shoplot 236 87 s
place Mall 4 | M | 248 82 9 10
mall 248 82 s*
shoplot 248 89 s
shoplot 252 89 s
place Night Out 3 | V | 259 80 20 10
cinema 259 85 s
karaoke 266 86 s
bowling 273 85 s
futsal 267 80 s
place Shophouses 6 | S | 285 80 16 10
shoplot 285 87 s
shoplot 289 87 s
shoplot 293 87 s
shoplot 297 87 s
shoplot 287 81 s
shoplot 294 81 s
place Condos 7 | C | 302 81 9 11
condo 302 81 s*
condo 302 85 s*
condo 302 89 s*
place Taman 14 | T | 316 82 16 10
terrace 316 82 s
terrace 320 86 s
terrace 317 90 s
place Dining Corner 5 | Y | 333 80 12 10
finedine 333 80 s
spa 333 86 s
lounge 341 80 s
place Condos 8 | C | 365 81 9 11
condo 365 81 s*
condo 365 85 s*
condo 365 89 s*
place Mall 5 | M | 188 100 11 9
mall 188 100 s
shoplot 195 100 s
shoplot 195 106 s
place School and Clinic 9 | Q | 201 98 13 9
school 201 99 s
hospital 207 98 s
place Offices 7 | O | 216 98 16 11
office 216 98 s
office 222 99 s
bank 228 103 s
place Worship Row 6 | J | 239 98 25 9
tokong 239 103 s
masjid 245 98 s
kuil 253 103 s
gereja 259 104 s
place Tech Corner 3 | H | 266 99 13 10
techhub 266 99 s
shoplot 271 99 s
shoplot 275 99 s
shoplot 271 106 s
shoplot 275 106 s
place Mall 6 | M | 287 99 9 10
mall 287 99 s*
shoplot 287 106 s
shoplot 291 106 s
place College and Library | E | 299 98 13 10
kolej 299 98 s
library 306 98 s
hall 302 104 s
place Shophouses 7 | S | 314 98 15 11
shoplot 326 98 e
shoplot 326 102 e
shoplot 314 106 s
shoplot 318 106 s
shoplot 322 106 s
shoplot 318 99 s
place Taman 15 | T | 331 98 12 11
terrace 331 98 s
terrace 331 103 s
terrace 331 107 s
place Condos 9 | C | 345 99 13 10
condo 345 99 s
condo 350 100 s
condo 355 99 s
place Taman 16 | T | 360 98 13 10
terrace 360 98 s
terrace 361 102 s
terrace 360 106 s
place Offices 8 | O | 189 115 15 10
office 189 115 s*
office 189 121 s*
bank 200 118 s
place Shophouses 8 | S | 207 117 20 8
shoplot 207 122 s
shoplot 211 122 s
shoplot 215 122 s
shoplot 219 122 s
shoplot 223 122 s
shoplot 215 117 s
place Tech Corner 4 | H | 230 115 14 10
techhub 240 115 s
shoplot 230 116 s
shoplot 235 116 s
shoplot 230 122 s
shoplot 234 122 s
place Offices 9 | O | 247 113 16 11
office 247 113 s
office 253 114 s
bank 259 118 s
place Night Out 4 | V | 266 114 13 11
cinema 266 114 s
karaoke 273 114 s
bowling 266 121 s
futsal 273 120 s
place Taman 17 | T | 286 113 12 11
terrace 286 113 s
terrace 286 118 s
terrace 286 122 s
place Shophouses 9 | S | 300 115 12 10
shoplot 300 115 s
shoplot 304 115 s
shoplot 308 115 s
shoplot 300 122 s
shoplot 304 122 s
shoplot 308 122 s
place Condos 10 | C | 314 113 9 11
condo 314 113 s*
condo 314 117 s*
condo 314 121 s*
place Condos 11 | C | 344 113 14 10
condo 344 113 e*
condo 349 114 e*
condo 354 113 e*
place Condos 12 | C | 360 116 14 9
condo 360 116 s
condo 365 116 s*
condo 365 121 s*
place Tech Corner 5 | H | 190 130 13 10
techhub 190 130 s
shoplot 195 130 s
shoplot 199 130 s
shoplot 195 137 s
shoplot 199 137 s
place Justice Quarter | j | 207 129 15 11
police 207 129 s
jail 212 129 s
court 216 129 s
prison 207 134 s
rehab 218 134 s
place Offices 10 | O | 230 129 15 10
office 230 129 s*
office 230 135 s*
bank 241 132 s
place Condos 13 | C | 265 129 13 10
condo 265 129 s
condo 270 130 s
condo 275 129 s
place Worship Row 7 | J | 287 130 19 10
masjid 287 130 s
tokong 295 130 s
kuil 295 136 s
gereja 301 133 s
place College and Library 2 | E | 309 129 13 10
hall 309 129 s
library 309 134 s
kolej 316 132 s
place Taman 18 | T | 328 129 16 10
terrace 328 129 s
terrace 332 133 s
terrace 329 137 s
place School and Clinic 10 | Q | 346 132 13 8
hospital 346 132 s
school 354 132 s
place Food Court 8 | D | 360 129 14 9
hawker 360 133 s
mamak 368 129 s
mamak 369 134 s
place Justice Quarter 2 | j | 189 145 15 11
prison 195 145 s
rehab 189 145 s
police 189 152 s
jail 194 152 s
court 198 152 s
place Lake 8 | k | 207 144 14 11
lake 207 144 s
place Night Out 5 | V | 223 145 13 11
futsal 223 145 s
bowling 230 146 s
cinema 230 151 s
karaoke 223 152 s
place Shophouses 10 | S | 243 144 16 10
shoplot 243 151 s
shoplot 247 151 s
shoplot 251 151 s
shoplot 255 151 s
shoplot 245 145 s
shoplot 252 145 s
place School and Clinic 11 | Q | 262 147 16 9
school 262 148 s*
hospital 271 147 s
place Shophouses 11 | S | 286 145 15 11
shoplot 298 145 e
shoplot 298 149 e
shoplot 286 153 s
shoplot 290 153 s
shoplot 294 153 s
shoplot 290 146 s
place Taman 19 | T | 303 144 12 11
terrace 303 144 s
terrace 303 149 s
terrace 303 153 s
place Shophouses 12 | S | 317 148 20 8
shoplot 317 153 s
shoplot 321 153 s
shoplot 325 153 s
shoplot 329 153 s
shoplot 333 153 s
shoplot 325 148 s
place Worship Row 8 | J | 339 147 19 9
tokong 339 147 s
gereja 339 153 s
masjid 345 147 s
kuil 353 150 s
place Taman 20 | T | 360 146 13 10
terrace 360 146 s
terrace 361 150 s
terrace 360 154 s
place Lake 9 | k | 188 160 14 11
lake 188 160 s
place Shophouses 13 | S | 204 160 12 10
shoplot 204 160 s
shoplot 208 160 s
shoplot 212 160 s
shoplot 204 167 s
shoplot 208 167 s
shoplot 212 167 s
place Taman 21 | T | 221 160 12 11
terrace 221 160 s
terrace 221 165 s
terrace 221 169 s
place Park 10 | P | 235 160 14 11
gym 235 164 s
park 241 160 s
place Food Court 9 | D | 254 160 12 11
hawker 254 160 s
mamak 254 167 s
mamak 262 161 e
place Night Out 6 | V | 267 160 13 11
cinema 267 160 s
karaoke 274 160 s
bowling 267 167 s
futsal 274 166 s
place Condos 14 | C | 286 160 9 11
condo 286 160 s*
condo 286 164 s*
condo 286 168 s*
place Flats 14 | F | 296 161 12 10
flat 296 162 s
flat 303 161 s
place Campus | U | 328 162 13 9
university 328 162 s
place Taman 22 | T | 342 160 16 10
terrace 342 160 s
terrace 346 164 s
terrace 343 168 s
place Flats 15 | F | 359 162 15 9
flat 359 162 e*
flat 365 165 s*
place Lake 10 | k | 168 176 14 11
lake 168 176 s
place Night Out 7 | V | 185 175 13 11
cinema 185 175 s
karaoke 192 175 s
bowling 185 182 s
futsal 192 181 s
place Lake 11 | k | 205 175 14 11
lake 205 175 s
place Flats 16 | F | 243 181 20 6
flat 243 181 s*
flat 254 182 s*
place College and Library 3 | E | 266 175 13 10
kolej 266 175 s
library 273 175 s
hall 269 181 s
place Condos 15 | C | 285 175 9 11
condo 285 175 s*
condo 285 179 s*
condo 285 183 s*
place Campus 2 | U | 295 177 15 10
university 296 178 s
place Taman 23 | T | 314 175 17 12
terrace 314 175 e
terrace 319 176 s
terrace 319 182 s
place Condos 16 | C | 332 178 14 9
condo 332 178 s
condo 337 178 s*
condo 337 183 s*
place Flats 17 | F | 351 175 9 11
flat 351 175 s*
flat 351 181 s*
place College and Library 4 | E | 361 177 13 10
hall 361 177 s
library 361 182 s
kolej 368 180 s
place Worship Row 9 | J | 167 193 25 9
tokong 167 198 s
masjid 173 193 s
kuil 181 198 s
gereja 187 199 s
place Food Court 10 | D | 194 191 13 10
mamak 194 191 s
hawker 200 191 s
mamak 196 197 s
place Park 11 | P | 209 191 14 11
park 209 191 s
gym 218 193 s
place Lake 12 | k | 230 191 14 11
lake 230 191 s
place School and Clinic 12 | Q | 247 193 13 9
school 247 194 s
hospital 253 193 s
place Shophouses 14 | S | 263 191 16 10
shoplot 263 198 s
shoplot 267 198 s
shoplot 271 198 s
shoplot 275 198 s
shoplot 265 192 s
shoplot 272 192 s
place Flats 18 | F | 286 192 12 10
flat 286 193 s
flat 293 192 s
place Taman 24 | T | 299 196 25 6
terrace 299 196 s
terrace 312 196 s
terrace 305 200 s
place Flats 19 | F | 329 191 15 9
flat 329 191 e*
flat 335 194 s*
place Wood 7 | f | 345 191 14 11
forest 345 191 s
place Wood 8 | f | 360 191 14 11
forest 360 191 s

# plots the town grows on, in the order they are built
grow 201 80 palm
grow 176 34 scrub
grow 248 129 forest
grow 182 3 palm
grow 131 145 scrub
grow 222 176 forest
grow 104 66 palm
grow 83 114 scrub
grow 61 99 forest
grow 106 160 palm
grow 328 114 scrub
grow 266 18 forest
grow 52 129 palm
grow 302 49 scrub
grow 350 80 forest
grow 309 160 palm
grow 26 65 scrub
grow 6 114 forest

# trees
palm 169.4 5.4
bush 154.4 6.4
bush 167.4 9.4
palm 152.4 11.4
palm 164.4 14.4
bush 150.4 15.4
bush 162.4 18.4
palm 146.4 20.4
palm 159.4 23.4
bush 144.4 24.4
bush 156.4 27.4
palm 141.4 29.4
bush 152.4 36.4
palm 152.4 41.4
bush 152.4 45.4
palm 153.4 50.4
bush 154.4 54.4
palm 141.4 56.4
palm 156.4 59.4
bush 143.4 60.4
palm 145.4 65.4
palm 161.4 68.4
bush 147.4 69.4
bush 163.4 72.4
palm 150.4 74.4
palm 166.4 77.4
bush 168.4 81.4
palm 155.4 83.4
palm 170.4 86.4
bush 156.4 87.4
bush 171.4 90.4
bush 175.4 99.4
palm 161.4 101.4
palm 177.4 104.4
bush 163.4 105.4
bush 178.4 108.4
palm 165.4 110.4
palm 180.4 113.4
bush 166.4 114.4
bush 181.4 117.4
palm 167.4 119.4
palm 181.4 122.4
bush 167.4 123.4
palm 181.4 131.4
bush 167.4 132.4
bush 181.4 135.4
palm 166.4 137.4
palm 179.4 140.4
bush 164.4 141.4
bush 177.4 144.4
palm 162.4 146.4
palm 174.4 149.4
bush 160.4 150.4
bush 172.4 153.4
palm 157.4 155.4
bush 167.4 162.4
palm 152.4 164.4
palm 164.4 167.4
bush 150.4 168.4
palm 148.4 173.4
palm 160.4 176.4
bush 146.4 177.4
bush 158.4 180.4
palm 143.4 182.4
palm 156.4 185.4
bush 142.4 186.4
bush 154.4 189.4
palm 139.4 191.4
palm 152.4 194.4
bush 138.4 195.4
bush 151.4 198.4
palm 136.4 200.4
palm 149.4 203.4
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
rain 170.5 2.5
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
rain 369.5 1.6
rain 3.5 4.5
rain 64.5 4.5
rain 103.5 4.5
palm 111.4 4.5
rain 119.3 4.3
rain 139.3 4.3
rain 143.5 4.5
palm 151.4 4.5
palm 172.4 5.5
rain 179.3 4.3
rain 199.3 4.3
rain 203.5 4.5
rain 219.3 4.3
rain 223.5 4.5
rain 239.3 4.3
rain 243.5 4.5
palm 251.4 4.5
rain 259.3 4.3
rain 279.3 4.3
rain 283.5 4.5
rain 303.5 4.5
palm 311.4 4.5
rain 319.3 4.3
rain 323.5 4.5
rain 340.3 4.3
rain 343.5 4.5
palm 371.4 4.5
rain 1.5 7.5
rain 85.3 7.3
palm 113.4 7.5
rain 141.5 7.5
rain 145.3 7.3
palm 173.4 8.5
rain 201.5 7.5
rain 221.5 7.5
rain 241.5 7.5
rain 245.3 7.3
palm 253.4 7.5
rain 281.5 7.5
rain 301.5 7.5
rain 305.3 7.3
palm 313.4 7.5
rain 321.5 7.5
rain 341.5 7.5
rain 345.3 7.3
rain 365.3 7.3
palm 373.4 7.5
rain 3.3 10.4
rain 36.5 10.6
palm 59.4 10.5
rain 135.5 10.6
palm 139.4 10.5
rain 143.3 10.4
rain 176.5 10.6
palm 179.4 10.5
palm 199.4 10.5
rain 203.3 10.4
palm 219.4 10.5
rain 223.3 10.4
palm 240.4 10.5
rain 243.3 10.4
rain 255.5 10.6
palm 259.4 10.5
rain 276.5 10.6
palm 279.4 10.5
rain 283.3 10.4
rain 303.3 10.4
rain 315.5 10.6
palm 319.4 10.5
rain 323.3 10.4
palm 340.4 10.5
rain 343.3 10.4
rain 375.5 10.6
rain 139.5 16.6
palm 1.4 19.4
palm 41.4 19.4
rain 49.3 19.4
rain 53.5 19.6
palm 61.4 19.4
palm 101.4 19.4
rain 113.5 19.6
rain 133.5 19.6
palm 141.4 19.4
rain 169.3 19.4
rain 174.5 19.6
rain 213.5 19.6
rain 229.3 19.4
rain 314.5 19.6
palm 341.4 19.4
rain 349.3 19.4
rain 353.5 19.6
rain 56.3 22.4
rain 96.3 22.4
rain 112.5 22.6
palm 123.4 22.4
rain 131.5 22.6
palm 163.4 22.4
rain 191.5 22.6
rain 212.5 22.6
rain 335.3 22.4
rain 106.5 25.6
rain 133.3 25.4
rain 165.5 25.6
palm 169.4 25.4
rain 174.3 25.4
palm 229.4 25.4
rain 285.5 25.6
palm 349.4 26.4
rain 1.3 31.4
palm 11.4 34.4
rain 19.3 34.3
rain 23.5 34.5
rain 60.3 34.3
rain 79.3 34.3
rain 83.5 34.5
palm 91.4 34.4
rain 103.5 34.5
palm 111.4 34.4
rain 119.3 34.3
rain 139.3 34.3
rain 159.3 34.3
rain 163.5 34.5
palm 191.4 34.4
rain 199.3 34.3
rain 203.5 34.5
palm 212.4 34.4
rain 243.5 34.5
rain 303.5 34.5
rain 343.5 34.5
palm 371.4 34.4
rain 1.5 37.5
rain 65.3 38.3
rain 81.5 37.5
rain 85.3 37.3
palm 93.4 37.4
rain 161.5 37.5
rain 165.3 37.3
palm 174.4 37.4
rain 266.3 38.3
rain 24.3 40.3
palm 60.4 40.4
rain 96.5 40.5
rain 155.5 40.5
palm 159.4 40.4
rain 163.3 40.3
rain 296.5 40.5
rain 343.3 40.3
palm 155.4 46.4
rain 159.5 46.5
palm 1.4 49.4
palm 61.4 50.4
rain 69.3 50.3
rain 73.5 50.5
palm 101.4 50.4
rain 113.5 50.5
palm 121.4 50.4
rain 129.3 50.3
rain 133.5 50.5
palm 161.4 49.4
rain 169.3 49.3
rain 189.3 49.3
palm 202.4 49.4
palm 241.4 49.4
rain 249.3 49.3
rain 269.3 49.3
rain 289.3 49.3
rain 293.5 49.5
palm 321.4 49.4
rain 329.3 49.3
rain 333.5 49.5
rain 353.5 49.5
palm 361.4 49.4
rain 369.3 49.3
rain 373.5 49.5
palm 23.4 52.4
palm 44.4 52.4
rain 55.3 52.3
rain 72.5 53.5
rain 91.5 52.5
palm 163.4 52.4
rain 336.3 52.3
rain 371.5 52.5
rain 6.5 55.5
rain 45.5 56.5
palm 49.4 55.4
rain 66.5 55.5
rain 73.3 56.3
rain 165.5 55.5
palm 169.4 55.4
rain 285.5 55.5
rain 345.5 56.5
palm 349.4 56.4
rain 373.3 55.3
rain 1.3 61.3
rain 43.5 65.5
palm 51.4 65.5
palm 72.4 65.5
rain 79.3 65.3
rain 83.5 65.5
rain 119.3 65.3
rain 123.5 65.5
rain 139.3 65.3
rain 160.3 65.3
rain 163.5 65.5
palm 171.4 65.5
rain 179.3 65.3
rain 200.3 65.3
rain 203.5 65.5
rain 303.5 65.5
palm 331.4 65.5
rain 1.5 67.5
rain 61.5 68.5
rain 102.5 67.5
rain 142.5 67.5
rain 166.3 67.3
palm 174.4 67.5
rain 182.5 67.5
rain 205.3 68.3
rain 326.3 67.3
rain 346.3 67.3
rain 15.5 70.5
palm 19.4 70.5
rain 23.3 70.3
rain 43.3 70.3
palm 139.4 70.5
rain 143.3 70.3
rain 175.5 70.5
palm 179.4 70.5
rain 243.3 71.3
palm 319.4 70.5
rain 11.3 76.3
palm 15.4 76.5
rain 19.5 76.5
palm 56.4 76.5
rain 91.3 76.3
rain 99.5 76.5
rain 119.5 76.5
rain 139.5 76.5
rain 171.3 76.3
palm 175.4 76.5
rain 179.5 76.5
palm 1.4 79.5
rain 153.5 80.5
rain 173.5 79.5
palm 181.4 79.5
rain 189.3 80.3
rain 193.5 80.5
palm 221.4 80.5
rain 229.3 80.3
rain 249.3 80.3
rain 253.5 80.5
palm 261.4 80.5
rain 274.5 80.5
palm 321.4 80.5
rain 329.3 80.3
palm 3.4 82.5
rain 11.5 82.5
rain 35.3 82.3
rain 71.5 82.5
rain 91.5 82.5
rain 95.3 82.3
rain 115.3 82.3
rain 152.5 83.5
rain 171.5 82.5
rain 175.3 82.3
palm 264.4 82.5
rain 275.3 83.3
rain 292.5 82.5
rain 331.5 83.5
rain 93.3 85.3
rain 113.3 85.3
rain 153.3 86.3
rain 173.3 85.3
rain 285.5 85.5
rain 293.3 85.3
rain 1.3 91.3
rain 49.5 91.5
palm 85.4 91.5
rain 89.5 91.5
rain 121.3 91.3
palm 146.4 91.5
rain 181.3 91.3
palm 225.4 91.5
rain 229.5 91.5
rain 241.3 91.3
palm 246.4 91.5
palm 265.4 91.5
rain 330.5 91.5
rain 1.5 98.5
rain 6.3 98.3
palm 13.4 98.5
rain 81.5 98.5
palm 93.4 98.5
rain 101.5 98.5
rain 105.3 98.3
rain 122.5 98.5
rain 125.3 98.3
palm 133.4 98.5
rain 141.5 98.5
rain 145.3 98.3
palm 153.4 98.5
rain 181.5 98.5
palm 193.4 98.5
rain 241.5 98.5
palm 253.4 98.5
rain 261.5 98.5
rain 285.3 98.3
palm 313.4 98.5
palm 353.4 98.5
palm 373.4 98.5
rain 16.5 100.5
palm 19.4 100.5
rain 76.5 100.5
palm 100.4 101.5
rain 123.3 101.3
rain 156.5 100.5
palm 179.4 101.5
palm 239.4 101.5
rain 243.3 101.3
rain 256.5 100.5
palm 259.4 101.5
rain 264.3 100.3
rain 316.5 100.5
rain 323.3 100.3
palm 339.4 101.5
rain 343.3 101.3
palm 359.4 101.5
rain 152.3 106.3
palm 155.4 106.5
rain 159.5 106.5
rain 212.3 107.3
palm 296.4 106.5
rain 299.5 106.5
rain 311.3 106.3
palm 1.4 109.5
rain 53.5 109.5
palm 81.4 109.5
rain 110.3 109.3
palm 122.4 109.5
rain 153.5 109.5
palm 161.4 109.5
palm 181.4 109.5
rain 152.5 112.5
rain 155.3 112.3
palm 163.4 113.5
rain 191.5 113.5
rain 195.3 113.3
palm 203.4 113.5
rain 211.5 113.5
rain 215.3 113.3
palm 223.4 113.5
rain 231.5 113.5
rain 235.3 113.3
palm 243.4 113.5
palm 263.4 113.5
palm 303.4 113.5
rain 311.5 113.5
palm 363.4 113.5
rain 371.5 113.5
rain 113.3 115.3
palm 129.4 115.5
rain 153.3 115.3
rain 206.5 115.5
palm 209.4 116.5
rain 213.3 116.3
rain 226.5 115.5
rain 245.5 116.5
rain 285.5 116.5
palm 289.4 116.5
rain 294.3 116.3
rain 1.3 121.3
rain 161.3 121.3
palm 205.4 121.5
palm 245.4 121.5
palm 112.4 124.5
palm 152.4 124.5
rain 159.3 124.3
rain 163.5 124.5
rain 200.3 124.3
rain 203.5 124.5
palm 251.4 124.5
rain 259.3 124.3
rain 263.5 124.5
rain 343.5 124.5
palm 351.4 124.5
rain 1.5 127.5
rain 35.5 130.6
palm 39.4 130.5
rain 43.3 130.4
palm 79.4 130.5
rain 115.5 130.6
rain 135.5 130.6
palm 139.4 130.5
rain 143.3 130.4
rain 155.5 130.6
palm 159.4 130.5
rain 163.3 130.4
rain 204.3 130.4
rain 223.3 130.4
rain 243.3 130.4
rain 263.3 130.4
palm 279.4 130.5
rain 303.3 130.4
rain 316.5 130.6
palm 319.4 130.5
rain 343.3 130.4
rain 355.5 130.6
palm 359.4 130.5
rain 363.3 130.4
palm 15.4 137.5
rain 19.5 137.6
palm 115.4 137.5
rain 119.5 136.6
rain 131.3 137.4
rain 152.3 136.4
palm 155.4 136.5
rain 159.5 136.6
rain 279.5 136.6
palm 1.4 139.5
rain 13.5 140.6
rain 29.3 140.4
palm 81.4 139.5
palm 101.4 140.5
rain 113.5 140.6
rain 129.3 140.4
rain 153.5 139.6
palm 161.4 139.5
palm 182.4 139.5
palm 241.4 139.5
palm 301.4 139.5
palm 321.4 139.5
palm 342.4 139.5
rain 373.5 139.6
rain 152.5 142.6
rain 155.3 142.4
rain 6.5 145.6
palm 9.4 145.5
rain 13.3 145.4
rain 25.5 145.6
palm 29.4 145.5
rain 33.3 145.4
rain 45.5 145.6
rain 53.3 145.4
rain 85.5 145.6
palm 89.4 145.5
rain 93.3 145.4
palm 109.4 145.5
rain 113.3 145.4
rain 125.5 145.6
palm 129.4 145.5
rain 146.5 145.6
rain 153.3 145.4
rain 205.5 145.6
palm 250.4 145.5
rain 265.5 145.6
palm 269.4 145.5
rain 273.3 145.4
rain 285.5 145.6
rain 325.5 145.6
palm 329.4 145.5
rain 333.3 145.4
rain 345.5 145.6
palm 349.4 145.5
rain 353.3 145.4
rain 373.3 145.4
rain 1.3 151.4
palm 6.4 151.5
rain 81.3 151.4
palm 85.4 151.5
rain 101.3 151.4
rain 109.5 151.6
rain 129.5 151.6
palm 146.4 151.5
rain 181.3 151.4
palm 205.4 151.5
rain 241.3 151.4
palm 285.4 151.5
rain 289.5 151.6
rain 321.3 151.4
rain 330.5 151.6
rain 24.5 154.6
palm 51.4 154.5
rain 80.3 154.4
rain 103.5 154.6
palm 111.4 154.5
palm 152.4 154.5
rain 179.3 154.4
rain 260.3 154.4
rain 263.5 154.6
rain 279.3 154.4
rain 299.3 154.4
rain 1.5 157.6
rain 15.5 160.6
palm 19.4 160.5
rain 23.3 160.4
rain 35.5 160.6
palm 39.4 160.5
rain 43.3 160.4
rain 55.5 160.6
palm 59.4 160.5
rain 63.3 160.4
rain 75.5 160.6
rain 83.3 160.4
rain 135.5 160.6
palm 139.4 160.5
rain 143.3 160.4
rain 175.5 160.6
palm 179.4 160.5
rain 235.5 160.6
palm 239.4 160.5
rain 296.5 160.6
palm 299.4 160.5
rain 335.5 160.6
palm 339.4 160.5
rain 355.5 160.6
palm 359.4 160.5
rain 363.3 160.4
palm 135.4 166.5
rain 139.5 166.6
rain 171.3 166.4
palm 175.4 166.5
rain 179.5 166.6
rain 260.5 166.6
palm 356.4 167.5
palm 1.4 169.5
palm 41.4 169.5
rain 93.5 169.6
palm 141.4 169.5
rain 169.3 169.4
rain 173.5 169.6
palm 181.4 169.5
palm 261.4 169.5
rain 135.3 172.4
palm 143.4 172.5
rain 6.5 176.6
palm 9.4 176.5
rain 13.3 176.4
rain 25.5 176.6
palm 29.4 176.5
rain 33.3 176.4
rain 45.5 176.6
palm 49.4 176.5
rain 73.3 176.4
rain 85.5 176.6
rain 105.5 176.6
palm 109.4 176.5
rain 113.3 176.4
rain 166.5 175.6
rain 245.5 175.6
palm 249.4 175.5
rain 253.3 175.4
rain 305.5 175.6
palm 309.4 175.5
rain 333.3 175.4
rain 345.5 175.6
rain 365.5 175.6
palm 369.4 175.5
rain 373.3 175.4
rain 1.3 181.4
palm 6.4 181.5
rain 22.3 181.4
rain 161.3 181.4
palm 166.4 181.5
rain 241.3 181.4
palm 265.4 181.5
palm 72.4 184.5
rain 139.3 184.4
rain 159.3 184.4
rain 183.5 184.6
rain 203.5 184.6
rain 220.3 184.4
rain 264.5 184.6
rain 279.3 184.4
rain 319.3 185.4
rain 1.5 187.6
rain 161.5 187.6
rain 15.5 191.6
palm 19.4 191.5
rain 23.3 191.4
palm 39.4 191.5
rain 44.3 191.4
rain 55.5 191.6
palm 59.4 191.5
rain 63.3 191.4
rain 75.5 191.6
rain 95.5 191.6
palm 99.4 191.5
rain 103.3 191.4
rain 115.5 191.6
palm 119.4 191.5
rain 123.3 191.4
rain 135.5 190.6
palm 159.4 190.5
rain 175.5 191.6
palm 179.4 191.5
rain 183.3 191.4
palm 219.4 191.5
rain 223.3 191.4
rain 255.5 191.6
palm 259.4 191.5
rain 263.3 191.4
palm 279.4 191.5
palm 299.4 191.5
rain 303.3 191.4
rain 315.5 191.6
palm 319.4 191.5
rain 323.3 191.4
rain 335.5 191.6
palm 339.4 191.5
rain 343.3 191.4
rain 39.5 196.6
palm 75.4 196.5
palm 95.4 196.5
rain 112.3 196.4
palm 135.4 196.5
palm 155.4 196.5
rain 159.5 196.6
rain 171.3 196.4
rain 191.3 196.4
rain 271.3 196.4
palm 276.4 196.5
rain 279.5 196.6
palm 1.4 199.5
rain 90.3 199.4
rain 129.3 199.4
rain 154.5 199.6
palm 161.4 199.5
rain 193.5 199.6
palm 202.4 199.5
palm 222.4 200.5
palm 261.4 199.5
palm 301.4 199.5
palm 321.4 199.5
palm 341.4 200.5
palm 23.4 202.5
rain 31.5 202.6
rain 35.3 202.4
palm 44.4 202.5
rain 75.3 202.4
palm 83.4 202.5
rain 95.3 202.4
rain 112.5 202.6
rain 135.3 203.4
rain 152.5 202.6
rain 155.3 202.4
palm 149.4 206.5
rain 153.3 205.4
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
rain 265.5 206.6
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
rain 365.5 206.6
palm 369.4 206.5
rain 373.3 206.4
`);
