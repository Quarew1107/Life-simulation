// Hand-designed map: University town, metropolis size (more than 2,000 founders). Drawn as rows of neighbourhoods in tools/map-plans.py and
// measured by tools/draw-maps.py: change the plan there and run it again, not this file. How to read it: js/data/town-maps.js.
//
// The idea: a town round its campus. The lecture halls, colleges and libraries stand together on the east bank between lakes and
// parks, with a road of tech offices leading away from them. Students' flats, food courts, cheap shops and night life make a ring
// round the campus; the old town with the station keeps the west bank. Quiet terraces, condos and bungalows lie further out, farms
// and the few works at the far edges.
LES.TownMaps.add('university', 'metropolis', `
size 476 317
river 10  0:186 48:162 101:138 174:152 247:176 317:190
centre 137 158

# streets: kind, h (east-west) or v (north-south), x, y, length, width
trunk h 0 155 476 4
street h 3 16 162 2
street h 3 31 470 2
street h 3 47 145 2
street h 3 62 145 2
street h 3 78 131 2
street h 3 93 470 2
street h 3 109 131 2
street h 3 124 470 2
street h 3 140 131 2
street h 3 173 145 2
street h 3 188 470 2
street h 3 204 145 2
street h 3 219 470 2
street h 3 235 160 2
street h 3 250 160 2
street h 3 266 174 2
street h 3 281 470 2
street h 3 297 174 2
street h 3 312 174 2
street h 199 15 274 2
street h 185 46 288 2
street h 168 62 305 2
street h 168 77 305 2
street h 168 108 305 2
street h 168 139 305 2
street h 168 172 305 2
street h 181 203 292 2
street h 198 234 275 2
street h 198 250 275 2
street h 198 265 275 2
street h 211 296 262 2
street h 211 312 262 2
street v 36 16 17 2
street v 95 16 17 2
street v 127 16 17 2
main v 162 16 17 3
street v 49 31 18 2
street v 111 31 18 2
main v 145 31 33 3
street v 36 47 17 2
street v 84 47 33 2
street v 34 93 18 2
street v 80 93 18 2
street v 47 109 17 2
street v 99 109 17 2
street v 3 16 126 2
street v 81 124 18 2
street v 16 140 19 2
street v 55 140 19 2
street v 97 140 19 2
main v 131 62 113 3
street v 84 155 20 2
street v 115 188 18 2
main v 145 173 48 3
street v 34 188 33 2
street v 83 188 33 2
street v 57 219 18 2
street v 96 219 18 2
street v 125 219 18 2
street v 34 235 17 2
street v 112 235 17 2
main v 160 219 49 3
street v 80 235 33 2
street v 38 281 18 2
street v 86 281 18 2
street v 124 281 18 2
street v 3 155 159 2
main v 174 266 48 3
street v 199 15 18 2
street v 234 15 18 2
street v 346 15 18 2
street v 263 15 33 2
street v 221 31 17 2
street v 185 31 33 2
street v 332 31 33 2
street v 437 31 33 2
street v 203 62 17 2
street v 253 62 17 2
street v 347 62 17 2
street v 416 62 17 2
street v 240 77 18 2
street v 327 77 18 2
street v 429 77 18 2
street v 408 93 17 2
street v 442 93 17 2
street v 199 108 18 2
street v 267 108 18 2
street v 347 108 18 2
street v 421 108 18 2
street v 240 108 33 2
street v 331 124 35 2
street v 219 139 20 2
street v 415 139 20 2
street v 447 139 20 2
street v 168 62 112 2
street v 205 155 19 2
street v 350 155 19 2
street v 258 155 35 2
street v 331 172 18 2
street v 430 172 18 2
street v 235 188 17 2
street v 344 188 17 2
street v 181 172 49 2
street v 211 203 18 2
street v 420 203 18 2
street v 259 203 33 2
street v 354 219 17 2
street v 435 219 17 2
street v 326 219 33 2
street v 245 234 18 2
street v 422 234 18 2
street v 198 219 64 2
street v 339 250 33 2
street v 236 265 18 2
street v 437 265 18 2
street v 263 281 17 2
street v 423 281 17 2
main v 296 15 302 3
main v 383 15 302 3
street v 471 15 299 2
street v 211 281 33 2
street v 250 296 18 2
street v 334 296 18 2

# neighbourhoods: name | district letter | x y w h, then what stands in it
place Station Road | N | 0 147 14 8
rail 0 147 s 14x2
station 3 149 s
place Works | W | 6 6 14 9
construction 6 11 s
workshop 6 6 s
warehouse 14 6 s
place Works 2 | W | 21 6 14 9
construction 21 6 s
workshop 29 11 s
warehouse 21 11 s
place Factory | I | 39 7 12 8
factory 39 7 s
place Works 3 | W | 52 6 14 9
construction 52 11 s
workshop 52 6 s
warehouse 60 6 s
place Factory 2 | I | 67 3 14 10
factory 68 4 s
place Works 4 | W | 85 6 14 9
construction 85 6 s
workshop 93 11 s
warehouse 85 11 s
place Factory 3 | I | 100 7 12 8
factory 100 7 s
place Works 5 | W | 117 6 14 9
construction 117 11 s
workshop 117 6 s
warehouse 125 6 s
place Works 6 | W | 132 6 14 9
construction 132 6 s
workshop 140 11 s
warehouse 132 11 s
place Factory 4 | I | 147 3 14 10
factory 148 4 s
place Works 7 | W | 7 21 14 9
construction 7 26 s
workshop 7 21 s
warehouse 15 21 s
place Factory 5 | I | 23 22 12 8
factory 23 22 s
place Works 8 | W | 42 19 14 9
construction 42 19 s
workshop 50 24 s
warehouse 42 24 s
place Works 9 | W | 60 21 14 9
construction 60 26 s
workshop 60 21 s
warehouse 68 21 s
place Factory 6 | I | 78 19 14 10
factory 79 20 s
place Factory 7 | I | 99 22 12 8
factory 99 22 s
place Works 10 | W | 112 19 14 9
construction 112 19 s
workshop 120 24 s
warehouse 112 24 s
place Works 11 | W | 131 19 14 9
construction 131 24 s
workshop 131 19 s
warehouse 139 19 s
place Works 12 | W | 147 21 14 9
construction 147 21 s
workshop 155 26 s
warehouse 147 26 s
place Factory 8 | I | 7 38 12 8
factory 7 38 s
place Works 13 | W | 21 37 14 9
construction 21 42 s
workshop 21 37 s
warehouse 29 37 s
place Factory 9 | I | 36 38 12 8
factory 36 38 s
place Factory 10 | I | 53 34 14 10
factory 54 35 s
place Works 14 | W | 68 37 14 9
construction 68 37 s
workshop 76 42 s
warehouse 68 42 s
place Works 15 | W | 83 37 14 9
construction 83 42 s
workshop 83 37 s
warehouse 91 37 s
place Factory 11 | I | 98 38 12 8
factory 98 38 s
place Works 16 | W | 115 37 14 9
construction 115 37 s
workshop 123 42 s
warehouse 115 42 s
place Factory 12 | I | 7 51 14 10
factory 8 52 s
place Factory 13 | I | 23 53 12 8
factory 23 53 s
place Works 17 | W | 40 50 14 9
construction 40 55 s
workshop 40 50 s
warehouse 48 50 s
place Factory 14 | I | 56 51 14 10
factory 57 52 s
place Factory 15 | I | 71 53 12 8
factory 71 53 s
place Taman | T | 88 51 13 10
terrace 88 51 s
terrace 89 55 s
terrace 88 59 s
place Factory 16 | I | 103 50 14 10
factory 104 51 s
place Factory 17 | I | 119 53 12 8
factory 119 53 s
place Taman 2 | T | 132 50 12 11
terrace 132 50 s
terrace 132 55 s
terrace 132 59 s
place Taman 3 | T | 7 66 12 11
terrace 7 66 s
terrace 7 71 s
terrace 7 75 s
place Park | P | 21 65 14 11
park 21 65 s
gym 30 67 s
place School and Clinic | Q | 37 69 13 8
hospital 37 69 s
school 45 69 s
place Taman 4 | T | 52 65 16 10
terrace 52 65 s
terrace 56 69 s
terrace 53 73 s
place Park 2 | P | 69 66 14 11
gym 69 70 s
park 75 66 s
place Taman 5 | T | 88 65 12 11
terrace 88 65 s
terrace 88 70 s
terrace 88 74 s
place Taman 6 | T | 117 65 13 10
terrace 117 65 s
terrace 118 69 s
terrace 117 73 s
place Park 3 | P | 7 81 14 11
park 7 81 s
gym 16 83 s
place Taman 7 | T | 23 81 16 10
terrace 23 81 s
terrace 27 85 s
terrace 24 89 s
place Taman 8 | T | 41 81 12 11
terrace 41 81 s
terrace 41 86 s
terrace 41 90 s
place Welfare Home | R | 55 81 13 9
welfare 55 82 s
flat 63 81 s
place Taman 9 | T | 70 82 13 10
terrace 70 82 s
terrace 71 86 s
terrace 70 90 s
place Taman 10 | T | 101 81 12 11
terrace 101 81 s
terrace 101 86 s
terrace 101 90 s
place Taman 11 | T | 114 81 16 10
terrace 114 81 s
terrace 118 85 s
terrace 115 89 s
place Welfare Home 2 | R | 7 99 10 9
flat 7 103 s*
welfare 9 99 s
place Welfare Home 3 | R | 19 99 13 9
welfare 19 100 s
flat 27 99 s
place Taman 12 | T | 38 96 12 11
terrace 38 96 s
terrace 38 101 s
terrace 38 105 s
place Welfare Home 4 | R | 52 99 10 9
flat 52 103 s*
welfare 54 99 s
place Park 4 | P | 64 96 14 11
gym 64 100 s
park 70 96 s
place School and Clinic 2 | Q | 84 99 16 9
school 84 100 s*
hospital 93 99 s
place Shophouses | S | 102 96 12 10
shoplot 102 96 s
shoplot 106 96 s
shoplot 110 96 s
shoplot 102 103 s
shoplot 106 103 s
shoplot 110 103 s
place Night Out | V | 116 97 13 11
cinema 116 97 s
karaoke 123 97 s
bowling 116 104 s
futsal 123 103 s
place School and Clinic 3 | Q | 10 114 13 9
school 10 115 s
hospital 16 114 s
place Worship Row | J | 50 112 19 10
masjid 50 112 s
tokong 58 112 s
kuil 58 118 s
gereja 64 115 s
place Taman 13 | T | 70 113 13 10
terrace 70 113 s
terrace 71 117 s
terrace 70 121 s
place Park 5 | P | 102 112 14 11
park 102 112 s
gym 111 114 s
place Night Out 2 | V | 117 112 13 11
futsal 117 112 s
bowling 124 113 s
cinema 124 118 s
karaoke 117 119 s
place Gateway Square | G | 23 131 13 8
depot 23 133 s
memorial 30 131 s
place Park 6 | P | 37 128 14 11
gym 37 132 s
park 43 128 s
place Taman 14 | T | 52 127 16 10
terrace 52 127 s
terrace 56 131 s
terrace 53 135 s
place Mall | M | 69 130 11 9
mall 69 130 s
shoplot 76 130 s
shoplot 76 136 s
place Offices | O | 85 127 13 11
office 85 127 s
bank 91 127 s
bursa 91 133 s
place Shophouses 2 | S | 100 129 16 10
shoplot 100 136 s
shoplot 104 136 s
shoplot 108 136 s
shoplot 112 136 s
shoplot 102 130 s
shoplot 109 130 s
place Food Court | D | 117 127 13 10
mamak 117 127 s
hawker 123 127 s
mamak 119 133 s
place Park 7 | P | 20 143 14 11
park 20 143 s
gym 29 145 s
place Worship Row 2 | J | 35 143 19 9
tokong 35 143 s
gereja 35 149 s
masjid 41 143 s
kuil 49 146 s
place Offices 2 | O | 59 143 15 10
office 59 143 s*
office 59 149 s*
bank 70 146 s
place Padang | g | 76 145 20 9
townhall 76 145 s
padang 85 145 s 11x9
place School and Clinic 4 | Q | 101 146 13 8
hospital 101 146 s
school 109 146 s
place Worship Row 3 | J | 6 162 19 10
masjid 6 162 s
tokong 14 162 s
kuil 14 168 s
gereja 20 165 s
place School and Clinic 5 | Q | 26 164 13 8
hospital 26 164 s
school 34 164 s
place Taman 15 | T | 40 161 12 11
terrace 40 161 s
terrace 40 166 s
terrace 40 170 s
place Shophouses 3 | S | 68 161 15 11
shoplot 80 161 e
shoplot 80 165 e
shoplot 68 169 s
shoplot 72 169 s
shoplot 76 169 s
shoplot 72 162 s
place Offices 3 | O | 88 160 16 11
office 88 160 s
office 94 161 s
bank 100 165 s
place Mall 2 | M | 106 162 9 10
mall 106 162 s*
shoplot 106 169 s
shoplot 110 169 s
place Night Out 3 | V | 117 160 13 11
cinema 117 160 s
karaoke 124 160 s
bowling 117 167 s
futsal 124 166 s
place Taman 16 | T | 8 177 13 10
terrace 8 177 s
terrace 9 181 s
terrace 8 185 s
place Taman 17 | T | 24 176 12 11
terrace 24 176 s
terrace 24 181 s
terrace 24 185 s
place Offices 4 | O | 39 177 15 10
office 39 177 s*
office 39 183 s*
bank 50 180 s
place Offices 5 | O | 56 176 16 11
office 56 176 s
office 62 177 s
bank 68 181 s
place Shophouses 4 | S | 74 179 20 8
shoplot 74 184 s
shoplot 78 184 s
shoplot 82 184 s
shoplot 86 184 s
shoplot 90 184 s
shoplot 82 179 s
place Offices 6 | O | 96 176 15 10
office 96 176 s*
office 96 182 s*
bank 107 179 s
place Food Court 2 | D | 129 176 14 9
hawker 129 180 s
mamak 137 176 s
mamak 138 181 s
place Taman 18 | T | 21 191 12 11
terrace 21 191 s
terrace 21 196 s
terrace 21 200 s
place Park 8 | P | 37 191 14 11
gym 37 195 s
park 43 191 s
place Offices 7 | O | 52 192 16 11
office 52 192 s
office 58 193 s
bank 64 197 s
place School and Clinic 6 | Q | 69 194 13 9
school 69 195 s
hospital 75 194 s
place Offices 8 | O | 86 193 15 10
office 86 193 s*
office 86 199 s*
bank 97 196 s
place Dining Corner | Y | 102 191 12 10
finedine 102 191 s
spa 102 197 s
lounge 110 191 s
place Offices 9 | O | 118 191 16 11
office 118 191 s
office 124 192 s
bank 130 196 s
place Mall 3 | M | 135 193 9 10
mall 135 193 s*
shoplot 135 200 s
shoplot 139 200 s
place Taman 19 | T | 6 207 12 11
terrace 6 207 s
terrace 6 212 s
terrace 6 216 s
place Park 9 | P | 19 207 14 11
park 19 207 s
gym 28 209 s
place Worship Row 4 | J | 38 207 19 10
masjid 38 207 s
tokong 46 207 s
kuil 46 213 s
gereja 52 210 s
place Taman 20 | T | 58 207 12 11
terrace 58 207 s
terrace 58 212 s
terrace 58 216 s
place Dining Corner 2 | Y | 71 207 11 10
lounge 71 207 s
finedine 76 207 s
spa 76 213 s
place Taman 21 | T | 87 207 12 11
terrace 87 207 s
terrace 87 212 s
terrace 87 216 s
place Offices 10 | O | 101 207 15 10
office 101 207 s*
office 101 213 s*
bank 112 210 s
place Park 10 | P | 117 207 14 11
gym 117 211 s
park 123 207 s
place Dining Corner 3 | Y | 132 207 12 10
finedine 132 207 s
spa 132 213 s
lounge 140 207 s
place Taman 22 | T | 8 223 12 11
terrace 8 223 s
terrace 8 228 s
terrace 8 232 s
place Wood | f | 22 222 14 11
forest 22 222 s
place Taman 23 | T | 38 222 17 12
terrace 38 222 e
terrace 43 223 s
terrace 43 229 s
place Park 11 | P | 79 223 14 11
park 79 223 s
gym 88 225 s
place Dining Corner 4 | Y | 101 224 11 10
lounge 101 224 s
finedine 106 224 s
spa 106 230 s
place Flats | F | 114 222 9 11
flat 114 222 s*
flat 114 228 s*
place Food Court 3 | D | 130 222 12 11
hawker 130 222 s
mamak 130 229 s
mamak 138 223 e
place Taman 24 | T | 6 238 12 11
terrace 6 238 s
terrace 6 243 s
terrace 6 247 s
place Wood 2 | f | 19 238 14 11
forest 19 238 s
place Kampung | K | 37 238 14 10
kampung 37 239 s
kampung 42 238 s
kampung 48 239 s
kampung 38 245 s
kampung 43 244 s
kampung 48 245 s
place Taman 25 | T | 52 239 13 10
terrace 52 239 s
terrace 53 243 s
terrace 52 247 s
place School and Clinic 7 | Q | 66 241 13 8
hospital 66 241 s
school 74 241 s
place Taman 26 | T | 84 238 12 11
terrace 84 238 s
terrace 84 243 s
terrace 84 247 s
place Park 12 | P | 97 238 14 11
gym 97 242 s
park 103 238 s
place Taman 27 | T | 116 238 12 11
terrace 116 238 s
terrace 116 243 s
terrace 116 247 s
place School and Clinic 8 | Q | 130 240 16 9
school 130 241 s*
hospital 139 240 s
place Dining Corner 5 | Y | 147 238 12 10
finedine 147 238 s
spa 147 244 s
lounge 155 238 s
place Wood 3 | f | 6 254 14 11
forest 6 254 s
place Kampung 2 | K | 21 256 17 9
kampung 21 256 e
kampung 21 261 s
kampung 27 257 s
kampung 28 262 s
kampung 34 256 s
kampung 34 261 e
place Kampung 3 | K | 39 254 13 11
kampung 39 254 s
kampung 44 254 s
kampung 49 255 s
kampung 39 261 e
kampung 44 262 s
kampung 49 261 s
place Taman 28 | T | 53 253 12 11
terrace 53 253 s
terrace 53 258 s
terrace 53 262 s
place Kampung 4 | K | 66 254 13 11
kampung 66 254 s
kampung 71 254 s
kampung 76 255 s
kampung 66 261 e
kampung 71 262 s
kampung 76 261 s
place Taman 29 | T | 102 255 16 10
terrace 102 255 s
terrace 106 259 s
terrace 103 263 s
place Worship Row 5 | J | 121 256 19 9
tokong 121 256 s
gereja 121 262 s
masjid 127 256 s
kuil 135 259 s
place Kampung 5 | K | 7 270 14 10
kampung 7 271 s
kampung 12 270 s
kampung 18 271 s
kampung 8 277 s
kampung 13 276 s
kampung 18 277 s
place Kampung 6 | K | 23 269 17 9
kampung 23 269 e
kampung 23 274 s
kampung 29 270 s
kampung 30 275 s
kampung 36 269 s
kampung 36 274 e
place Wood 4 | f | 42 269 14 11
forest 42 269 s
place Padi Fields | A | 58 269 14 11
padi 58 269 s 14x6
kampung 58 277 s
kampung 63 276 s
kampung 69 277 s
place Taman 30 | T | 74 269 12 11
terrace 74 269 s
terrace 74 274 s
terrace 74 278 s
place Kampung 7 | K | 88 269 13 11
kampung 88 269 s
kampung 93 269 s
kampung 98 270 s
kampung 88 276 e
kampung 93 277 s
kampung 98 276 s
place Kampung 8 | K | 103 273 19 7
kampung 103 273 s
kampung 108 274 s
kampung 113 273 s
kampung 118 274 s
kampung 105 277 s
kampung 115 277 s
place Taman 31 | T | 124 269 16 10
terrace 124 269 s
terrace 128 273 s
terrace 125 277 s
place Kampung 9 | K | 142 270 14 10
kampung 142 271 s
kampung 147 270 s
kampung 153 271 s
kampung 143 277 s
kampung 148 276 s
kampung 153 277 s
place Park 13 | P | 158 269 14 11
park 158 269 s
gym 167 271 s
place Kampung 10 | K | 6 287 17 9
kampung 6 287 e
kampung 6 292 s
kampung 12 288 s
kampung 13 293 s
kampung 19 287 s
kampung 19 292 e
place Kampung 11 | K | 24 284 13 11
kampung 24 284 s
kampung 29 284 s
kampung 34 285 s
kampung 24 291 e
kampung 29 292 s
kampung 34 291 s
place Padi Fields 2 | A | 41 284 15 11
padi 41 289 s 15x6
kampung 41 284 s
kampung 47 285 s
kampung 53 284 s
place Kampung 12 | K | 57 285 13 11
kampung 57 285 s
kampung 62 285 s
kampung 67 286 s
kampung 57 292 e
kampung 62 293 s
kampung 67 292 s
place Kampung 13 | K | 71 284 14 10
kampung 71 285 s
kampung 76 284 s
kampung 82 285 s
kampung 72 291 s
kampung 77 290 s
kampung 82 291 s
place Padi Fields 3 | A | 90 286 18 10
padi 95 286 s 13x6
kampung 90 286 s
kampung 90 291 s
kampung 99 293 s
place Padi Fields 4 | A | 109 284 14 11
padi 109 284 s 14x6
kampung 109 292 s
kampung 114 291 s
kampung 120 292 s
place Kampung 14 | K | 128 287 17 9
kampung 128 287 e
kampung 128 292 s
kampung 134 288 s
kampung 135 293 s
kampung 141 287 s
kampung 141 292 e
place Kampung 15 | K | 146 285 13 11
kampung 146 285 s
kampung 151 285 s
kampung 156 286 s
kampung 146 292 e
kampung 151 293 s
kampung 156 292 s
place Kampung 16 | K | 160 284 13 11
kampung 160 284 s
kampung 165 284 s
kampung 170 285 s
kampung 160 291 e
kampung 165 292 s
kampung 170 291 s
place Kampung 17 | K | 7 301 14 10
kampung 7 302 s
kampung 12 301 s
kampung 18 302 s
kampung 8 308 s
kampung 13 307 s
kampung 18 308 s
place Padi Fields 5 | A | 23 300 15 11
padi 23 305 s 15x6
kampung 23 300 s
kampung 29 301 s
kampung 35 300 s
place Kampung 18 | K | 40 302 17 9
kampung 40 302 e
kampung 40 307 s
kampung 46 303 s
kampung 47 308 s
kampung 53 302 s
kampung 53 307 e
place Kampung 19 | K | 59 300 13 11
kampung 59 300 s
kampung 64 300 s
kampung 69 301 s
kampung 59 307 e
kampung 64 308 s
kampung 69 307 s
place Padi Fields 6 | A | 74 301 18 10
padi 79 301 s 13x6
kampung 74 301 s
kampung 74 306 s
kampung 83 308 s
place Kampung 20 | K | 94 300 13 11
kampung 94 300 s
kampung 99 300 s
kampung 104 301 s
kampung 94 307 e
kampung 99 308 s
kampung 104 307 s
place Kampung 21 | K | 109 301 14 10
kampung 109 302 s
kampung 114 301 s
kampung 120 302 s
kampung 110 308 s
kampung 115 307 s
kampung 120 308 s
place Kampung 22 | K | 125 300 17 9
kampung 125 300 e
kampung 125 305 s
kampung 131 301 s
kampung 132 306 s
kampung 138 300 s
kampung 138 305 e
place Kampung 23 | K | 144 300 13 11
kampung 144 300 s
kampung 149 300 s
kampung 154 301 s
kampung 144 307 e
kampung 149 308 s
kampung 154 307 s
place Kampung 24 | K | 159 300 13 11
kampung 159 300 s
kampung 164 300 s
kampung 169 301 s
kampung 159 307 e
kampung 164 308 s
kampung 169 307 s
place Flats 2 | F | 219 3 12 10
flat 219 4 s
flat 226 3 s
place Night Out 4 | V | 233 3 13 11
cinema 233 3 s
karaoke 240 3 s
bowling 233 10 s
futsal 240 9 s
place Worship Row 6 | J | 253 3 25 9
tokong 253 8 s
masjid 259 3 s
kuil 267 8 s
gereja 273 9 s
place School and Clinic 9 | Q | 281 5 13 9
school 281 6 s
hospital 287 5 s
place Park 14 | P | 316 3 14 11
gym 316 7 s
park 322 3 s
place Flats 3 | F | 350 3 15 9
flat 350 3 e*
flat 356 6 s*
place Wood 5 | f | 367 3 14 11
forest 367 3 s
place School and Clinic 10 | Q | 387 6 13 8
hospital 387 6 s
school 395 6 s
place Wood 6 | f | 402 3 14 11
forest 402 3 s
place Wood 7 | f | 418 3 14 11
forest 418 3 s
place Wood 8 | f | 439 3 14 11
forest 439 3 s
place Wood 9 | f | 455 3 14 11
forest 455 3 s
place Worship Row 7 | J | 203 20 19 10
masjid 203 20 s
tokong 211 20 s
kuil 211 26 s
gereja 217 23 s
place Flats 4 | F | 224 18 9 11
flat 224 18 s*
flat 224 24 s*
place Flats 5 | F | 238 18 9 11
flat 238 18 s*
flat 238 24 s*
place Food Court 4 | D | 249 20 13 10
mamak 249 20 s
hawker 255 20 s
mamak 251 26 s
place Flats 6 | F | 267 20 12 10
flat 267 21 s
flat 274 20 s
place Night Out 5 | V | 281 18 13 11
futsal 281 18 s
bowling 288 19 s
cinema 288 24 s
karaoke 281 25 s
place Worship Row 8 | J | 323 21 19 9
tokong 323 21 s
gereja 323 27 s
masjid 329 21 s
kuil 337 24 s
place Wood 10 | f | 351 19 14 11
forest 351 19 s
place Wood 11 | f | 397 18 14 11
forest 397 18 s
place Justice Quarter | j | 421 19 15 11
police 421 19 s
jail 426 19 s
court 430 19 s
prison 421 24 s
rehab 432 24 s
place Justice Quarter 2 | j | 446 18 15 11
prison 452 18 s
rehab 446 18 s
police 446 25 s
jail 451 25 s
court 455 25 s
place Taman 32 | T | 189 34 12 11
terrace 189 34 s
terrace 189 39 s
terrace 189 43 s
place School and Clinic 11 | Q | 203 34 16 9
school 203 35 s*
hospital 212 34 s
place Food Court 5 | D | 225 34 14 9
hawker 225 38 s
mamak 233 34 s
mamak 234 39 s
place Night Out 6 | V | 241 35 20 10
cinema 241 40 s
karaoke 248 41 s
bowling 255 40 s
futsal 249 35 s
place Shophouses 5 | S | 267 35 12 10
shoplot 267 35 s
shoplot 271 35 s
shoplot 275 35 s
shoplot 267 42 s
shoplot 271 42 s
shoplot 275 42 s
place Night Out 7 | V | 281 34 13 11
cinema 281 34 s
karaoke 288 34 s
bowling 281 41 s
futsal 288 40 s
place Food Court 6 | D | 302 34 12 11
hawker 302 34 s
mamak 302 41 s
mamak 310 35 e
place School and Clinic 12 | Q | 317 36 13 9
school 317 37 s
hospital 323 36 s
place Shophouses 6 | S | 337 35 16 10
shoplot 337 42 s
shoplot 341 42 s
shoplot 345 42 s
shoplot 349 42 s
shoplot 339 36 s
shoplot 346 36 s
place Flats 7 | F | 355 34 15 9
flat 355 34 e*
flat 361 37 s*
place Flats 8 | F | 372 34 9 11
flat 372 34 s*
flat 372 40 s*
place Condos | C | 387 34 13 10
condo 387 34 s
condo 392 35 s
condo 397 34 s
place Worship Row 9 | J | 401 36 25 9
tokong 401 41 s
masjid 407 36 s
kuil 415 41 s
gereja 421 42 s
place Condos 2 | C | 427 34 9 11
condo 427 34 s*
condo 427 38 s*
condo 427 42 s*
place Justice Quarter 3 | j | 440 34 15 11
police 440 34 s
jail 445 34 s
court 449 34 s
prison 440 39 s
rehab 451 39 s
place Condos 3 | C | 456 34 14 10
condo 456 34 e*
condo 461 35 e*
condo 466 34 e*
place Mall 4 | M | 207 49 9 10
mall 207 49 s*
shoplot 207 56 s
shoplot 211 56 s
place Flats 9 | F | 219 50 9 11
flat 219 50 s*
flat 219 56 s*
place Lake | k | 230 49 14 11
lake 230 49 s
place Worship Row 10 | J | 246 51 19 10
masjid 246 51 s
tokong 254 51 s
kuil 254 57 s
gereja 260 54 s
place Night Out 8 | V | 267 49 13 11
futsal 267 49 s
bowling 274 50 s
cinema 274 55 s
karaoke 267 56 s
place Flats 10 | F | 282 51 12 10
flat 282 52 s
flat 289 51 s
place Shophouses 7 | S | 300 49 15 11
shoplot 312 49 e
shoplot 312 53 e
shoplot 300 57 s
shoplot 304 57 s
shoplot 308 57 s
shoplot 304 50 s
place Flats 11 | F | 316 52 15 9
flat 316 52 e*
flat 322 55 s*
place Flats 12 | F | 354 49 9 11
flat 354 49 s*
flat 354 55 s*
place Condos 4 | C | 388 49 9 11
condo 388 49 s*
condo 388 53 s*
condo 388 57 s*
place School and Clinic 13 | Q | 399 53 13 8
hospital 399 53 s
school 407 53 s
place Condos 5 | C | 413 49 13 10
condo 413 49 s
condo 418 50 s
condo 423 49 s
place Condos 6 | C | 427 50 9 11
condo 427 50 s*
condo 427 54 s*
condo 427 58 s*
place Condos 7 | C | 456 49 14 10
condo 456 49 e*
condo 461 50 e*
condo 466 49 e*
place Night Out 9 | V | 172 66 20 10
cinema 172 71 s
karaoke 179 72 s
bowling 186 71 s
futsal 180 66 s
place Flats 13 | F | 193 65 9 11
flat 193 65 s*
flat 193 71 s*
place Night Out 10 | V | 207 65 13 11
cinema 207 65 s
karaoke 214 65 s
bowling 207 72 s
futsal 214 71 s
place School and Clinic 14 | Q | 221 67 16 9
school 221 68 s*
hospital 230 67 s
place Lake 2 | k | 238 65 14 11
lake 238 65 s
place Flats 14 | F | 257 66 12 10
flat 257 67 s
flat 264 66 s
place Shophouses 8 | S | 271 65 12 10
shoplot 271 65 s
shoplot 275 65 s
shoplot 279 65 s
shoplot 271 72 s
shoplot 275 72 s
shoplot 279 72 s
place Mall 5 | M | 284 67 11 9
mall 284 67 s
shoplot 291 67 s
shoplot 291 73 s
place Park 15 | P | 301 65 14 11
park 301 65 s
gym 310 67 s
place Food Court 7 | D | 317 66 13 10
mamak 317 66 s
hawker 323 66 s
mamak 319 72 s
place Night Out 11 | V | 332 65 13 11
futsal 332 65 s
bowling 339 66 s
cinema 339 71 s
karaoke 332 72 s
place Shophouses 9 | S | 352 66 12 10
shoplot 352 66 s
shoplot 356 66 s
shoplot 360 66 s
shoplot 352 73 s
shoplot 356 73 s
shoplot 360 73 s
place Food Court 8 | D | 367 65 14 9
hawker 367 69 s
mamak 375 65 s
mamak 376 70 s
place Shophouses 10 | S | 388 65 16 10
shoplot 388 72 s
shoplot 392 72 s
shoplot 396 72 s
shoplot 400 72 s
shoplot 390 66 s
shoplot 397 66 s
place Flats 15 | F | 406 65 9 11
flat 406 65 s*
flat 406 71 s*
place Condos 8 | C | 420 65 9 11
condo 420 65 s*
condo 420 69 s*
condo 420 73 s*
place Condos 9 | C | 431 65 13 10
condo 431 65 s
condo 436 66 s
condo 441 65 s
place Condos 10 | C | 446 65 9 11
condo 446 65 s*
condo 446 69 s*
condo 446 73 s*
place Condos 11 | C | 456 65 14 10
condo 456 65 e*
condo 461 66 e*
condo 466 65 e*
place Night Out 12 | V | 172 81 13 11
cinema 172 81 s
karaoke 179 81 s
bowling 172 88 s
futsal 179 87 s
place Shophouses 11 | S | 186 80 15 11
shoplot 198 80 e
shoplot 198 84 e
shoplot 186 88 s
shoplot 190 88 s
shoplot 194 88 s
shoplot 190 81 s
place Lake 3 | k | 202 81 14 11
lake 202 81 s
place Flats 16 | F | 217 80 9 11
flat 217 80 s*
flat 217 86 s*
place Food Court 9 | D | 227 81 12 11
hawker 227 81 s
mamak 227 88 s
mamak 235 82 e
place Lake 4 | k | 262 81 14 11
lake 262 81 s
place Lake 5 | k | 279 80 14 11
lake 279 80 s
place Flats 17 | F | 302 81 9 11
flat 302 81 s*
flat 302 87 s*
place Flats 18 | F | 313 80 12 10
flat 313 81 s
flat 320 80 s
place Park 16 | P | 331 80 14 11
gym 331 84 s
park 337 80 s
place School and Clinic 15 | Q | 347 83 13 9
school 347 84 s
hospital 353 83 s
place Worship Row 11 | J | 362 83 19 9
tokong 362 83 s
gereja 362 89 s
masjid 368 83 s
kuil 376 86 s
place Flats 19 | F | 388 83 15 9
flat 388 83 e*
flat 394 86 s*
place Condos 12 | C | 404 83 14 9
condo 404 83 s
condo 409 83 s*
condo 409 88 s*
place Flats 20 | F | 419 81 9 11
flat 419 81 s*
flat 419 87 s*
place Condos 13 | C | 447 82 13 10
condo 447 82 s
condo 452 83 s
condo 457 82 s
place Condos 14 | C | 461 80 9 11
condo 461 80 s*
condo 461 84 s*
condo 461 88 s*
place Park 17 | P | 172 96 14 11
park 172 96 s
gym 181 98 s
place Food Court 10 | D | 188 96 13 10
mamak 188 96 s
hawker 194 96 s
mamak 190 102 s
place Park 18 | P | 203 96 14 11
gym 203 100 s
park 209 96 s
place Lake 6 | k | 219 96 14 11
lake 219 96 s
place College and Library | E | 235 97 13 10
kolej 235 97 s
library 242 97 s
hall 238 103 s
place Night Out 13 | V | 250 96 13 11
cinema 250 96 s
karaoke 257 96 s
bowling 250 103 s
futsal 257 102 s
place Food Court 11 | D | 265 98 14 9
hawker 265 102 s
mamak 273 98 s
mamak 274 103 s
place Lake 7 | k | 281 96 14 11
lake 281 96 s
place Night Out 14 | V | 301 96 13 11
futsal 301 96 s
bowling 308 97 s
cinema 308 102 s
karaoke 301 103 s
place Shophouses 12 | S | 316 99 20 8
shoplot 316 104 s
shoplot 320 104 s
shoplot 324 104 s
shoplot 328 104 s
shoplot 332 104 s
shoplot 324 99 s
place College and Library 2 | E | 338 96 13 10
hall 338 96 s
library 338 101 s
kolej 345 99 s
place Shophouses 13 | S | 369 96 12 10
shoplot 369 96 s
shoplot 373 96 s
shoplot 377 96 s
shoplot 369 103 s
shoplot 373 103 s
shoplot 377 103 s
place Flats 21 | F | 388 96 9 11
flat 388 96 s*
flat 388 102 s*
place Condos 15 | C | 398 96 9 11
condo 398 96 s*
condo 398 100 s*
condo 398 104 s*
place Condos 16 | C | 412 96 9 11
condo 412 96 s*
condo 412 100 s*
condo 412 104 s*
place Worship Row 12 | J | 422 97 19 10
masjid 422 97 s
tokong 430 97 s
kuil 430 103 s
gereja 436 100 s
place Condos 17 | C | 446 97 13 10
condo 446 97 s
condo 451 98 s
condo 456 97 s
place Condos 18 | C | 461 96 9 11
condo 461 96 s*
condo 461 100 s*
condo 461 104 s*
place Night Out 15 | V | 171 112 13 11
cinema 171 112 s
karaoke 178 112 s
bowling 171 119 s
futsal 178 118 s
place College and Library 3 | E | 185 111 13 10
kolej 185 111 s
library 192 111 s
hall 188 117 s
place Mall 6 | M | 202 111 9 10
mall 202 111 s*
shoplot 202 118 s
shoplot 206 118 s
place Shophouses 14 | S | 212 113 12 10
shoplot 212 113 s
shoplot 216 113 s
shoplot 220 113 s
shoplot 212 120 s
shoplot 216 120 s
shoplot 220 120 s
place Lake 8 | k | 225 111 14 11
lake 225 111 s
place Flats 22 | F | 243 112 9 11
flat 243 112 s*
flat 243 118 s*
place College and Library 4 | E | 253 111 13 10
hall 253 111 s
library 253 116 s
kolej 260 114 s
place Flats 23 | F | 271 111 9 11
flat 271 111 s*
flat 271 117 s*
place Park 19 | P | 281 112 14 11
park 281 112 s
gym 290 114 s
place Lake 9 | k | 302 112 14 11
lake 302 112 s
place College and Library 5 | E | 318 111 13 10
kolej 318 111 s
library 325 111 s
hall 321 117 s
place Food Court 12 | D | 333 112 12 11
hawker 333 112 s
mamak 333 119 s
mamak 341 113 e
place College and Library 6 | E | 352 111 13 10
hall 352 111 s
library 352 116 s
kolej 359 114 s
place Food Court 13 | D | 368 113 13 10
mamak 368 113 s
hawker 374 113 s
mamak 370 119 s
place Shophouses 15 | S | 388 112 15 11
shoplot 400 112 e
shoplot 400 116 e
shoplot 388 120 s
shoplot 392 120 s
shoplot 396 120 s
shoplot 392 113 s
place Food Court 14 | D | 405 114 14 9
hawker 405 118 s
mamak 413 114 s
mamak 414 119 s
place Condos 19 | C | 425 111 9 11
condo 425 111 s*
condo 425 115 s*
condo 425 119 s*
place Condos 20 | C | 436 112 9 11
condo 436 112 s*
condo 436 116 s*
condo 436 120 s*
place School and Clinic 16 | Q | 447 115 13 8
hospital 447 115 s
school 455 115 s
place Condos 21 | C | 461 112 9 11
condo 461 112 s*
condo 461 116 s*
condo 461 120 s*
place Shophouses 16 | S | 171 128 12 10
shoplot 171 128 s
shoplot 175 128 s
shoplot 179 128 s
shoplot 171 135 s
shoplot 175 135 s
shoplot 179 135 s
place Food Court 15 | D | 184 127 12 11
hawker 184 127 s
mamak 184 134 s
mamak 192 128 e
place Park 20 | P | 197 127 14 11
gym 197 131 s
park 203 127 s
place Night Out 16 | V | 212 127 13 11
cinema 212 127 s
karaoke 219 127 s
bowling 212 134 s
futsal 219 133 s
place Campus | U | 226 129 13 9
university 226 129 s
place Campus 2 | U | 261 128 15 10
university 262 129 s
place School and Clinic 17 | Q | 278 127 16 9
school 278 128 s*
hospital 287 127 s
place Campus 3 | U | 302 129 13 9
university 302 129 s
place Shophouses 17 | S | 317 127 12 10
shoplot 317 127 s
shoplot 321 127 s
shoplot 325 127 s
shoplot 317 134 s
shoplot 321 134 s
shoplot 325 134 s
place Tech Corner | H | 336 127 13 10
techhub 336 127 s
shoplot 341 127 s
shoplot 345 127 s
shoplot 341 134 s
shoplot 345 134 s
place Park 21 | P | 351 127 14 11
park 351 127 s
gym 360 129 s
place Tech Corner 2 | H | 367 127 14 10
techhub 377 127 s
shoplot 367 128 s
shoplot 372 128 s
shoplot 367 134 s
shoplot 371 134 s
place Condos 22 | C | 388 127 9 11
condo 388 127 s*
condo 388 131 s*
condo 388 135 s*
place Condos 23 | C | 415 127 9 11
condo 415 127 s*
condo 415 131 s*
condo 415 135 s*
place Condos 24 | C | 426 127 14 9
condo 426 127 s
condo 431 127 s*
condo 431 132 s*
place Condos 25 | C | 457 127 13 10
condo 457 127 s
condo 462 128 s
condo 467 127 s
place Shophouses 18 | S | 188 142 16 10
shoplot 188 149 s
shoplot 192 149 s
shoplot 196 149 s
shoplot 200 149 s
shoplot 190 143 s
shoplot 197 143 s
place College and Library 7 | E | 205 144 13 10
kolej 205 144 s
library 212 144 s
hall 208 150 s
place Mall 7 | M | 223 145 11 9
mall 223 145 s
shoplot 230 145 s
shoplot 230 151 s
place Campus 4 | U | 236 144 15 10
university 237 145 s
place Shophouses 19 | S | 252 142 15 11
shoplot 264 142 e
shoplot 264 146 e
shoplot 252 150 s
shoplot 256 150 s
shoplot 260 150 s
shoplot 256 143 s
place Food Court 16 | D | 268 144 13 10
mamak 268 144 s
hawker 274 144 s
mamak 270 150 s
place College and Library 8 | E | 282 142 13 10
hall 282 142 s
library 282 147 s
kolej 289 145 s
place Tech Corner 3 | H | 301 144 13 10
techhub 301 144 s
shoplot 306 144 s
shoplot 310 144 s
shoplot 306 151 s
shoplot 310 151 s
place Tech Corner 4 | H | 316 142 14 10
techhub 326 142 s
shoplot 316 143 s
shoplot 321 143 s
shoplot 316 149 s
shoplot 320 149 s
place Taman 33 | T | 335 142 17 12
terrace 335 142 e
terrace 340 143 s
terrace 340 149 s
place Shophouses 20 | S | 354 144 12 10
shoplot 354 144 s
shoplot 358 144 s
shoplot 362 144 s
shoplot 354 151 s
shoplot 358 151 s
shoplot 362 151 s
place Tech Corner 5 | H | 368 142 13 10
techhub 368 142 s
shoplot 373 142 s
shoplot 377 142 s
shoplot 373 149 s
shoplot 377 149 s
place Condos 26 | C | 388 143 9 11
condo 388 143 s*
condo 388 147 s*
condo 388 151 s*
place Taman 34 | T | 398 142 16 10
terrace 398 142 s
terrace 402 146 s
terrace 399 150 s
place Shophouses 21 | S | 419 142 12 10
shoplot 419 142 s
shoplot 423 142 s
shoplot 427 142 s
shoplot 419 149 s
shoplot 423 149 s
shoplot 427 149 s
place Tech Corner 6 | H | 432 144 14 10
techhub 442 144 s
shoplot 432 145 s
shoplot 437 145 s
shoplot 432 151 s
shoplot 436 151 s
place Condos 27 | C | 451 143 9 11
condo 451 143 s*
condo 451 147 s*
condo 451 151 s*
place Condos 28 | C | 461 142 9 11
condo 461 142 s*
condo 461 146 s*
condo 461 150 s*
place Worship Row 13 | J | 171 161 19 10
masjid 171 161 s
tokong 179 161 s
kuil 179 167 s
gereja 185 164 s
place School and Clinic 18 | Q | 191 160 13 9
school 191 161 s
hospital 197 160 s
place Food Court 17 | D | 208 160 14 9
hawker 208 164 s
mamak 216 160 s
mamak 217 165 s
place Flats 24 | F | 223 165 20 6
flat 223 165 s*
flat 234 166 s*
place College and Library 9 | E | 244 160 13 10
kolej 244 160 s
library 251 160 s
hall 247 166 s
place Campus 5 | U | 262 162 13 9
university 262 162 s
place Worship Row 14 | J | 276 160 19 9
tokong 276 160 s
gereja 276 166 s
masjid 282 160 s
kuil 290 163 s
place Park 22 | P | 301 160 14 11
gym 301 164 s
park 307 160 s
place Shophouses 22 | S | 317 161 16 10
shoplot 317 168 s
shoplot 321 168 s
shoplot 325 168 s
shoplot 329 168 s
shoplot 319 162 s
shoplot 326 162 s
place Tech Corner 7 | H | 354 161 13 10
techhub 354 161 s
shoplot 359 161 s
shoplot 363 161 s
shoplot 359 168 s
shoplot 363 168 s
place Food Court 18 | D | 369 160 12 11
hawker 369 160 s
mamak 369 167 s
mamak 377 161 e
place Condos 29 | C | 389 160 13 10
condo 389 160 s
condo 394 161 s
condo 399 160 s
place Condos 30 | C | 422 160 9 11
condo 422 160 s*
condo 422 164 s*
condo 422 168 s*
place Tech Corner 8 | H | 433 161 14 10
techhub 443 161 s
shoplot 433 162 s
shoplot 438 162 s
shoplot 433 168 s
shoplot 437 168 s
place Condos 31 | C | 449 160 9 11
condo 449 160 s*
condo 449 164 s*
condo 449 168 s*
place Condos 32 | C | 460 160 9 11
condo 460 160 s*
condo 460 164 s*
condo 460 168 s*
place Dining Corner 6 | Y | 186 177 11 10
lounge 186 177 s
finedine 191 177 s
spa 191 183 s
place Flats 25 | F | 200 175 9 11
flat 200 175 s*
flat 200 181 s*
place Food Court 19 | D | 211 177 13 10
mamak 211 177 s
hawker 217 177 s
mamak 213 183 s
place College and Library 10 | E | 226 175 13 10
hall 226 175 s
library 226 180 s
kolej 233 178 s
place Campus 6 | U | 241 177 15 10
university 242 178 s
place Lake 10 | k | 263 175 14 11
lake 263 175 s
place Flats 26 | F | 302 177 12 10
flat 302 178 s
flat 309 177 s
place College and Library 11 | E | 316 175 13 10
kolej 316 175 s
library 323 175 s
hall 319 181 s
place Food Court 20 | D | 335 178 14 9
hawker 335 182 s
mamak 343 178 s
mamak 344 183 s
place Flats 27 | F | 351 178 15 9
flat 351 178 e*
flat 357 181 s*
place School and Clinic 19 | Q | 368 179 13 8
hospital 368 179 s
school 376 179 s
place Tech Corner 9 | H | 389 177 13 10
techhub 389 177 s
shoplot 394 177 s
shoplot 398 177 s
shoplot 394 184 s
shoplot 398 184 s
place Condos 33 | C | 404 175 13 10
condo 404 175 s
condo 409 176 s
condo 414 175 s
place Condos 34 | C | 419 176 9 11
condo 419 176 s*
condo 419 180 s*
condo 419 184 s*
place School and Clinic 20 | Q | 435 178 16 9
school 435 179 s*
hospital 444 178 s
place Golf Club | Z | 454 176 14 11
golf 454 176 s
place Flats 28 | F | 185 196 20 6
flat 185 196 s*
flat 196 197 s*
place Park 23 | P | 206 191 14 11
park 206 191 s
gym 215 193 s
place Campus 7 | U | 221 193 13 9
university 221 193 s
place Lake 11 | k | 239 191 14 11
lake 239 191 s
place College and Library 12 | E | 255 192 13 10
hall 255 192 s
library 255 197 s
kolej 262 195 s
place School and Clinic 21 | Q | 269 191 13 9
school 269 192 s
hospital 275 191 s
place Food Court 21 | D | 283 191 12 11
hawker 283 191 s
mamak 283 198 s
mamak 291 192 e
place Worship Row 15 | J | 301 193 25 9
tokong 301 198 s
masjid 307 193 s
kuil 315 198 s
gereja 321 199 s
place Lake 12 | k | 328 191 14 11
lake 328 191 s
place Taman 35 | T | 348 191 12 11
terrace 348 191 s
terrace 348 196 s
terrace 348 200 s
place Worship Row 16 | J | 362 192 19 10
masjid 362 192 s
tokong 370 192 s
kuil 370 198 s
gereja 376 195 s
place Condos 35 | C | 388 191 9 11
condo 388 191 s*
condo 388 195 s*
condo 388 199 s*
place Taman 36 | T | 399 191 13 10
terrace 399 191 s
terrace 400 195 s
terrace 399 199 s
place Condos 36 | C | 414 191 9 11
condo 414 191 s*
condo 414 195 s*
condo 414 199 s*
place Taman 37 | T | 425 191 12 11
terrace 425 191 s
terrace 425 196 s
terrace 425 200 s
place Condos 37 | C | 439 192 13 10
condo 439 192 s
condo 444 193 s
condo 449 192 s
place Taman 38 | T | 454 191 16 10
terrace 454 191 s
terrace 458 195 s
terrace 455 199 s
place Flats 29 | F | 185 207 9 11
flat 185 207 s*
flat 185 213 s*
place Shophouses 23 | S | 195 206 15 11
shoplot 207 206 e
shoplot 207 210 e
shoplot 195 214 s
shoplot 199 214 s
shoplot 203 214 s
shoplot 199 207 s
place Lake 13 | k | 214 206 14 11
lake 214 206 s
place Campus 8 | U | 229 208 15 10
university 230 209 s
place College and Library 13 | E | 245 206 13 10
kolej 245 206 s
library 252 206 s
hall 248 212 s
place Flats 30 | F | 262 208 12 10
flat 262 209 s
flat 269 208 s
place Shophouses 24 | S | 275 210 20 8
shoplot 275 215 s
shoplot 279 215 s
shoplot 283 215 s
shoplot 287 215 s
shoplot 291 215 s
shoplot 283 210 s
place Lake 14 | k | 302 206 14 11
lake 302 206 s
place Lake 15 | k | 319 207 14 11
lake 319 207 s
place Shophouses 25 | S | 353 208 12 10
shoplot 353 208 s
shoplot 357 208 s
shoplot 361 208 s
shoplot 353 215 s
shoplot 357 215 s
shoplot 361 215 s
place Taman 39 | T | 368 206 12 11
terrace 368 206 s
terrace 368 211 s
terrace 368 215 s
place Taman 40 | T | 405 206 13 10
terrace 405 206 s
terrace 406 210 s
terrace 405 214 s
place Taman 41 | T | 425 206 12 11
terrace 425 206 s
terrace 425 211 s
terrace 425 215 s
place Golf Club 2 | Z | 439 207 14 11
golf 439 207 s
place Flats 31 | F | 202 222 9 11
flat 202 222 s*
flat 202 228 s*
place Shophouses 26 | S | 228 223 16 10
shoplot 228 230 s
shoplot 232 230 s
shoplot 236 230 s
shoplot 240 230 s
shoplot 230 224 s
shoplot 237 224 s
place Food Court 22 | D | 245 222 13 10
mamak 245 222 s
hawker 251 222 s
mamak 247 228 s
place Lake 16 | k | 264 222 14 11
lake 264 222 s
place Lake 17 | k | 280 222 14 11
lake 280 222 s
place Flats 32 | F | 300 222 9 11
flat 300 222 s*
flat 300 228 s*
place Shophouses 27 | S | 310 222 15 11
shoplot 322 222 e
shoplot 322 226 e
shoplot 310 230 s
shoplot 314 230 s
shoplot 318 230 s
shoplot 314 223 s
place Flats 33 | F | 329 222 9 11
flat 329 222 s*
flat 329 228 s*
place Food Court 23 | D | 339 224 14 9
hawker 339 228 s
mamak 347 224 s
mamak 348 229 s
place Flats 34 | F | 357 223 12 10
flat 357 224 s
flat 364 223 s
place Taman 42 | T | 370 222 12 11
terrace 370 222 s
terrace 370 227 s
terrace 370 231 s
place Taman 43 | T | 389 222 12 11
terrace 389 222 s
terrace 389 227 s
terrace 389 231 s
place Bungalow Hill | B | 404 223 13 10
bungalow 404 223 s
bungalow 411 224 s
bungalow 405 229 s
bungalow 412 229 s
place Golf Club 3 | Z | 419 222 14 11
golf 419 222 s
place Bungalow Hill 2 | B | 440 222 12 11
bungalow 440 222 e
bungalow 446 222 s
bungalow 440 229 s
bungalow 447 228 e
place Taman 44 | T | 455 222 13 10
terrace 455 222 s
terrace 456 226 s
terrace 455 230 s
place Food Court 24 | D | 202 238 12 11
hawker 202 238 s
mamak 202 245 s
mamak 210 239 e
place School and Clinic 22 | Q | 216 241 13 8
hospital 216 241 s
school 224 241 s
place Lake 18 | k | 249 237 14 11
lake 249 237 s
place Flats 35 | F | 265 240 15 9
flat 265 240 e*
flat 271 243 s*
place College and Library 14 | E | 282 237 13 10
hall 282 237 s
library 282 242 s
kolej 289 240 s
place Taman 45 | T | 301 238 12 11
terrace 301 238 s
terrace 301 243 s
terrace 301 247 s
place Flats 36 | F | 315 237 9 11
flat 315 237 s*
flat 315 243 s*
place Shophouses 28 | S | 331 241 20 8
shoplot 331 246 s
shoplot 335 246 s
shoplot 339 246 s
shoplot 343 246 s
shoplot 347 246 s
shoplot 339 241 s
place School and Clinic 23 | Q | 354 240 16 9
school 354 241 s*
hospital 363 240 s
place Flats 37 | F | 372 237 9 11
flat 372 237 s*
flat 372 243 s*
place Taman 46 | T | 388 239 13 10
terrace 388 239 s
terrace 389 243 s
terrace 388 247 s
place Bungalow Hill 3 | B | 402 240 19 9
bungalow 402 240 s
bungalow 409 240 s
bungalow 416 241 s
bungalow 406 245 s
place Bungalow Hill 4 | B | 427 237 13 10
bungalow 427 237 s
bungalow 434 238 s
bungalow 428 243 s
bungalow 435 243 s
place Taman 47 | T | 443 238 12 11
terrace 443 238 s
terrace 443 243 s
terrace 443 247 s
place Bungalow Hill 5 | B | 457 237 12 11
bungalow 457 237 e
bungalow 463 237 s
bungalow 457 244 s
bungalow 464 243 e
place Flats 38 | F | 203 254 12 10
flat 203 255 s
flat 210 254 s
place Worship Row 17 | J | 218 253 19 9
tokong 218 253 s
gereja 218 259 s
masjid 224 253 s
kuil 232 256 s
place Flats 39 | F | 239 255 15 9
flat 239 255 e*
flat 245 258 s*
place Flats 40 | F | 256 253 9 11
flat 256 253 s*
flat 256 259 s*
place Shophouses 29 | S | 267 254 12 10
shoplot 267 254 s
shoplot 271 254 s
shoplot 275 254 s
shoplot 267 261 s
shoplot 271 261 s
shoplot 275 261 s
place Food Court 25 | D | 281 253 13 10
mamak 281 253 s
hawker 287 253 s
mamak 283 259 s
place Flats 41 | F | 301 253 9 11
flat 301 253 s*
flat 301 259 s*
place Taman 48 | T | 312 253 12 11
terrace 312 253 s
terrace 312 258 s
terrace 312 262 s
place Taman 49 | T | 325 253 13 10
terrace 325 253 s
terrace 326 257 s
terrace 325 261 s
place Bungalow Hill 6 | B | 343 253 12 11
bungalow 343 253 e
bungalow 349 253 s
bungalow 343 260 s
bungalow 350 259 e
place Worship Row 18 | J | 357 253 25 9
tokong 357 258 s
masjid 363 253 s
kuil 371 258 s
gereja 377 259 s
place Bungalow Hill 7 | B | 389 253 13 10
bungalow 389 253 s
bungalow 396 254 s
bungalow 390 259 s
bungalow 397 259 s
place Bungalow Hill 8 | B | 405 253 12 11
bungalow 405 253 e
bungalow 411 253 s
bungalow 405 260 s
bungalow 412 259 e
place Taman 50 | T | 420 253 12 11
terrace 420 253 s
terrace 420 258 s
terrace 420 262 s
place Bungalow Hill 9 | B | 435 255 19 9
bungalow 435 255 s
bungalow 442 255 s
bungalow 449 256 s
bungalow 439 260 s
place Bungalow Hill 10 | B | 456 253 13 10
bungalow 456 253 s
bungalow 463 254 s
bungalow 457 259 s
bungalow 464 259 s
place Flats 42 | F | 204 270 12 10
flat 204 271 s
flat 211 270 s
place Food Court 26 | D | 241 271 14 9
hawker 241 275 s
mamak 249 271 s
mamak 250 276 s
place School and Clinic 24 | Q | 258 271 13 9
school 258 272 s
hospital 264 271 s
place Worship Row 19 | J | 274 268 19 10
masjid 274 268 s
tokong 282 268 s
kuil 282 274 s
gereja 288 271 s
place Flats 43 | F | 303 271 15 9
flat 303 271 e*
flat 309 274 s*
place Food Court 27 | D | 342 268 12 11
hawker 342 268 s
mamak 342 275 s
mamak 350 269 e
place Bungalow Hill 11 | B | 370 268 12 11
bungalow 370 268 e
bungalow 376 268 s
bungalow 370 275 s
bungalow 377 274 e
place Bungalow Hill 12 | B | 388 271 19 9
bungalow 388 271 s
bungalow 395 271 s
bungalow 402 272 s
bungalow 392 276 s
place Taman 51 | T | 409 268 13 10
terrace 409 268 s
terrace 410 272 s
terrace 409 276 s
place Bungalow Hill 13 | B | 423 270 13 10
bungalow 423 270 s
bungalow 430 271 s
bungalow 424 276 s
bungalow 431 276 s
place Bungalow Hill 14 | B | 441 268 12 11
bungalow 441 268 e
bungalow 447 268 s
bungalow 441 275 s
bungalow 448 274 e
place Hill | m | 455 269 14 11
hill 455 269 s
place School and Clinic 25 | Q | 232 287 13 8
hospital 232 287 s
school 240 287 s
place Hill 2 | m | 247 284 14 11
hill 247 284 s
place Flats 44 | F | 268 284 9 11
flat 268 284 s*
flat 268 290 s*
place Taman 52 | T | 302 284 12 11
terrace 302 284 s
terrace 302 289 s
terrace 302 293 s
place Hill 3 | m | 317 284 14 11
hill 317 284 s
place School and Clinic 26 | Q | 334 286 16 9
school 334 287 s*
hospital 343 286 s
place Taman 53 | T | 353 284 13 10
terrace 353 284 s
terrace 354 288 s
terrace 353 292 s
place Taman 54 | T | 369 284 12 11
terrace 369 284 s
terrace 369 289 s
terrace 369 293 s
place Bungalow Hill 15 | B | 388 284 19 9
bungalow 388 284 s
bungalow 395 284 s
bungalow 402 285 s
bungalow 392 289 s
place Hill 4 | m | 408 284 14 11
hill 408 284 s
place Hill 5 | m | 427 284 14 11
hill 427 284 s
place Bungalow Hill 16 | B | 442 284 13 10
bungalow 442 284 s
bungalow 449 285 s
bungalow 443 290 s
bungalow 450 290 s
place Hill 6 | m | 456 284 14 11
hill 456 284 s
place Hill 7 | m | 216 300 14 11
hill 216 300 s
place Hill 8 | m | 233 299 14 11
hill 233 299 s
place Hill 9 | m | 258 299 14 11
hill 258 299 s
place Hill 10 | m | 277 300 14 11
hill 277 300 s
place Hill 11 | m | 302 300 14 11
hill 302 300 s
place Hill 12 | m | 318 299 14 11
hill 318 299 s
place Taman 55 | T | 339 305 25 6
terrace 339 305 s
terrace 352 305 s
terrace 345 309 s
place Hill 13 | m | 367 300 14 11
hill 367 300 s
place Bungalow Hill 17 | B | 388 300 12 11
bungalow 388 300 e
bungalow 394 300 s
bungalow 388 307 s
bungalow 395 306 e
place Hill 14 | m | 402 299 14 11
hill 402 299 s
place Bungalow Hill 18 | B | 418 302 19 9
bungalow 418 302 s
bungalow 425 302 s
bungalow 432 303 s
bungalow 422 307 s
place Hill 15 | m | 439 299 14 11
hill 439 299 s
place Hill 16 | m | 455 300 14 11
hill 455 300 s

# plots the town grows on, in the order they are built
grow 116 143 palm
grow 113 176 scrub
grow 172 143 forest
grow 53 160 palm
grow 144 223 scrub
grow 84 112 forest
grow 143 254 palm
grow 102 66 scrub
grow 85 81 forest
grow 130 34 palm
grow 62 222 scrub
grow 245 127 forest
grow 28 112 palm
grow 85 253 scrub
grow 7 128 forest
grow 213 222 palm
grow 6 192 scrub
grow 190 50 forest
grow 280 176 palm
grow 230 238 scrub
grow 245 80 forest
grow 219 268 palm
grow 335 160 scrub
grow 216 284 forest
grow 203 3 palm
grow 336 206 scrub
grow 353 96 forest
grow 280 284 palm
grow 405 160 scrub
grow 399 127 forest
grow 322 268 palm
grow 304 18 scrub
grow 337 50 forest
grow 389 207 palm
grow 300 3 scrub
grow 442 127 forest
grow 366 50 palm
grow 355 269 scrub
grow 331 3 forest
grow 367 18 palm
grow 432 80 scrub
grow 455 206 forest
grow 441 50 palm

# trees
palm 197.4 5.4
bush 181.4 6.4
bush 195.4 9.4
palm 179.4 11.4
palm 193.4 14.4
bush 177.4 15.4
bush 191.4 18.4
palm 174.4 20.4
palm 189.4 23.4
bush 172.4 24.4
bush 186.4 27.4
palm 169.4 29.4
bush 181.4 36.4
palm 164.4 38.4
palm 178.4 41.4
bush 162.4 42.4
bush 176.4 45.4
palm 159.4 47.4
palm 174.4 50.4
bush 157.4 51.4
bush 172.4 54.4
palm 155.4 56.4
palm 169.4 59.4
bush 152.4 60.4
palm 149.4 65.4
palm 164.4 68.4
bush 147.4 69.4
bush 162.4 72.4
palm 144.4 74.4
palm 159.4 77.4
bush 142.4 78.4
bush 157.4 81.4
palm 140.4 83.4
palm 155.4 86.4
bush 138.4 87.4
bush 153.4 90.4
bush 151.4 99.4
palm 150.4 104.4
bush 150.4 108.4
palm 151.4 113.4
bush 151.4 117.4
palm 151.4 122.4
palm 136.4 128.4
palm 153.4 131.4
bush 137.4 132.4
bush 154.4 135.4
palm 138.4 137.4
palm 155.4 140.4
bush 139.4 141.4
bush 156.4 144.4
palm 141.4 146.4
palm 157.4 149.4
bush 142.4 150.4
bush 159.4 153.4
bush 161.4 162.4
palm 146.4 164.4
palm 163.4 167.4
bush 147.4 168.4
bush 164.4 171.4
palm 165.4 176.4
bush 166.4 180.4
palm 151.4 182.4
palm 168.4 185.4
bush 152.4 186.4
palm 154.4 191.4
palm 171.4 194.4
bush 155.4 195.4
bush 172.4 198.4
palm 157.4 200.4
palm 174.4 203.4
bush 158.4 204.4
bush 175.4 207.4
palm 160.4 209.4
palm 177.4 212.4
bush 161.4 213.4
bush 178.4 216.4
bush 165.4 222.4
bush 182.4 225.4
palm 166.4 227.4
palm 183.4 230.4
bush 168.4 231.4
bush 185.4 234.4
palm 169.4 236.4
palm 186.4 239.4
bush 171.4 240.4
bush 187.4 243.4
palm 172.4 245.4
palm 189.4 248.4
bush 173.4 249.4
bush 190.4 252.4
palm 174.4 254.4
palm 191.4 257.4
bush 175.4 258.4
bush 192.4 261.4
palm 177.4 263.4
palm 193.4 266.4
bush 194.4 270.4
palm 179.4 272.4
palm 195.4 275.4
bush 180.4 276.4
palm 197.4 284.4
bush 182.4 285.4
bush 198.4 288.4
palm 183.4 290.4
palm 199.4 293.4
bush 183.4 294.4
bush 200.4 297.4
palm 184.4 299.4
palm 201.4 302.4
bush 185.4 303.4
bush 201.4 306.4
palm 185.4 308.4
palm 202.4 311.4
bush 186.4 312.4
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
rain 181.3 1.4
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
rain 381.3 1.4
palm 385.4 1.4
rain 389.5 1.6
rain 401.3 1.4
palm 405.4 1.4
rain 409.5 1.6
rain 421.3 1.4
palm 425.4 1.4
rain 429.5 1.6
rain 441.3 1.4
palm 445.4 1.4
rain 449.5 1.6
rain 461.3 1.4
palm 465.4 1.4
rain 469.5 1.6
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
rain 163.5 4.5
palm 171.4 4.5
rain 200.3 4.3
palm 251.4 4.5
palm 271.4 4.5
rain 279.3 4.3
rain 283.5 4.5
rain 319.3 4.3
rain 359.3 4.3
rain 363.5 4.5
rain 383.5 4.5
palm 391.4 4.5
rain 399.3 4.3
palm 471.4 4.5
rain 1.5 7.5
rain 81.5 7.5
palm 113.4 7.5
rain 161.5 7.5
rain 165.3 7.3
palm 173.4 7.5
rain 201.5 7.5
palm 273.4 7.5
rain 346.3 7.3
rain 382.5 7.5
rain 385.3 7.3
palm 433.4 7.5
palm 473.4 7.5
rain 3.3 10.4
rain 36.5 10.6
rain 83.3 10.4
rain 115.5 10.6
rain 163.3 10.4
rain 175.5 10.6
palm 199.4 10.5
palm 279.4 10.5
rain 295.5 10.6
rain 383.3 10.4
rain 435.5 10.6
rain 171.3 16.4
palm 196.4 16.4
palm 1.4 19.4
rain 9.3 19.4
rain 13.5 19.6
palm 21.4 19.4
rain 29.3 19.4
rain 33.5 19.6
palm 61.4 19.4
rain 69.3 19.4
rain 73.5 19.6
rain 93.5 19.6
palm 101.4 19.4
rain 109.3 19.4
rain 149.3 19.4
rain 153.5 19.6
rain 169.3 19.4
rain 194.5 19.6
palm 221.4 19.4
rain 269.3 19.4
palm 301.4 19.4
palm 321.4 19.4
rain 329.3 19.4
rain 333.5 19.6
palm 341.4 19.4
rain 349.3 19.4
rain 389.3 19.4
rain 393.5 19.6
rain 413.5 19.6
palm 441.4 19.4
palm 462.4 19.4
rain 469.3 19.4
rain 474.5 19.6
rain 75.3 22.4
rain 92.5 22.6
rain 192.5 22.6
rain 195.3 22.4
palm 343.4 22.4
rain 391.5 22.6
rain 395.3 22.4
rain 412.5 22.6
rain 415.3 22.4
palm 443.4 22.4
palm 463.4 22.4
rain 93.3 25.4
rain 166.5 25.6
palm 169.4 25.4
palm 189.4 26.4
rain 193.3 25.4
palm 249.4 26.4
palm 349.4 25.4
palm 389.4 25.4
rain 393.3 25.4
rain 413.3 25.4
rain 465.5 25.6
palm 469.4 25.4
rain 474.3 25.4
rain 1.3 31.4
palm 11.4 34.4
rain 19.3 34.3
rain 23.5 34.5
palm 31.4 34.4
rain 39.3 34.3
rain 43.5 34.5
palm 52.4 34.4
palm 71.4 34.4
rain 79.3 34.3
rain 83.5 34.5
palm 91.4 34.4
rain 99.3 34.3
rain 103.5 34.5
rain 119.3 34.3
rain 123.5 34.5
palm 151.4 34.4
rain 159.3 34.3
rain 163.5 34.5
rain 224.5 34.5
palm 231.4 34.4
rain 239.3 34.3
rain 243.5 34.5
rain 259.3 34.3
rain 300.3 34.3
rain 319.3 34.3
rain 323.5 34.5
rain 339.3 34.3
rain 343.5 34.5
palm 351.4 34.4
rain 363.5 34.5
rain 403.5 34.5
palm 411.4 34.4
rain 419.3 34.3
rain 423.5 34.5
rain 1.5 37.5
palm 153.4 37.4
rain 161.5 37.5
rain 201.5 37.5
rain 241.5 37.5
rain 245.3 37.3
rain 261.5 37.5
palm 353.4 37.4
rain 401.5 37.5
rain 405.3 37.3
rain 421.5 37.5
rain 425.3 37.3
palm 474.4 37.4
rain 155.5 40.5
palm 159.4 40.4
rain 183.3 40.3
rain 203.3 41.3
rain 275.5 40.5
palm 279.4 40.4
palm 300.4 40.4
rain 315.5 40.5
rain 335.5 40.5
rain 343.3 40.3
rain 423.3 40.3
rain 151.3 46.3
palm 155.4 46.4
rain 179.5 46.5
palm 1.4 49.4
rain 9.3 50.3
rain 13.5 50.5
palm 21.4 50.4
rain 29.3 50.3
rain 33.5 50.5
palm 61.4 50.4
rain 69.3 50.3
rain 73.5 50.5
palm 81.4 50.4
palm 101.4 50.4
palm 121.4 50.4
rain 129.3 50.3
rain 149.3 49.3
rain 153.5 49.5
palm 181.4 49.4
rain 249.3 49.3
rain 253.5 49.5
palm 261.4 49.4
palm 281.4 49.4
rain 289.3 49.3
rain 293.5 49.5
palm 301.4 49.4
rain 309.3 49.3
palm 321.4 49.4
rain 329.3 49.3
palm 381.4 49.4
palm 401.4 49.4
rain 409.3 49.3
rain 474.5 49.5
rain 55.3 52.3
rain 132.5 53.5
rain 135.3 53.3
palm 143.4 53.4
rain 151.5 52.5
rain 175.3 53.3
palm 183.4 52.4
palm 263.4 52.4
palm 323.4 52.4
rain 335.3 52.3
rain 352.5 52.5
palm 364.4 52.4
rain 6.5 55.5
palm 149.4 55.4
rain 205.5 55.5
rain 305.5 55.5
palm 309.4 55.4
rain 474.3 55.3
rain 1.3 61.3
rain 149.5 61.5
palm 31.4 65.5
rain 39.3 65.3
rain 43.5 65.5
palm 71.4 65.5
rain 139.3 65.3
rain 143.5 65.5
palm 171.4 65.5
palm 191.4 65.5
rain 223.5 65.5
palm 231.4 65.5
rain 259.3 65.3
rain 284.5 65.5
palm 291.4 65.5
palm 311.4 65.5
palm 371.4 65.5
rain 403.5 65.5
rain 1.5 67.5
rain 46.3 67.3
palm 53.4 68.5
rain 65.3 67.3
palm 73.4 68.5
rain 141.5 68.5
palm 174.4 67.5
rain 365.3 67.3
rain 381.5 67.5
rain 402.5 68.5
palm 474.4 67.5
rain 135.5 70.5
palm 139.4 71.5
rain 144.3 70.3
rain 275.5 70.5
palm 279.4 70.5
rain 316.5 71.5
rain 355.5 71.5
palm 359.4 71.5
rain 364.3 70.3
rain 395.5 70.5
rain 31.3 76.3
palm 35.4 76.5
rain 51.3 76.3
palm 55.4 76.5
rain 119.5 76.5
palm 135.4 76.5
rain 139.5 76.5
palm 1.4 79.5
palm 162.4 79.5
rain 294.5 80.5
rain 330.3 80.3
rain 333.5 80.5
rain 349.3 80.3
rain 353.5 80.5
palm 361.4 80.5
rain 369.3 80.3
rain 373.5 80.5
palm 381.4 80.5
rain 389.3 80.3
rain 393.5 80.5
palm 401.4 80.5
rain 409.3 80.3
rain 413.5 80.5
rain 449.3 80.3
rain 453.5 80.5
rain 474.5 79.5
rain 36.3 82.3
palm 83.4 82.5
rain 135.3 82.3
palm 163.4 82.5
rain 195.3 82.3
palm 243.4 82.5
rain 376.3 82.3
rain 396.3 82.3
rain 25.5 85.5
rain 54.3 86.3
palm 69.4 85.5
rain 114.3 85.3
rain 165.5 85.5
rain 186.5 85.5
palm 189.4 85.5
rain 194.3 85.3
rain 294.3 85.3
rain 474.3 85.3
rain 1.3 91.3
rain 21.3 91.3
rain 61.3 91.3
rain 129.5 91.5
rain 161.3 91.3
palm 165.4 91.5
rain 321.3 91.3
palm 325.4 91.5
rain 330.5 91.5
rain 381.3 91.3
rain 1.5 97.5
rain 6.3 97.3
palm 13.4 97.5
rain 21.5 97.5
rain 25.3 97.3
palm 53.4 97.5
rain 61.5 97.5
rain 65.3 97.3
rain 85.3 97.3
palm 93.4 97.5
palm 154.4 97.5
rain 161.5 97.5
rain 165.3 97.3
rain 202.5 97.5
rain 205.3 97.3
rain 265.3 97.3
rain 321.5 97.5
rain 325.3 97.3
palm 333.4 97.5
rain 345.3 97.3
palm 474.4 97.5
rain 16.5 100.5
rain 103.3 101.3
rain 135.5 100.5
rain 155.5 100.5
palm 159.4 100.5
rain 163.3 100.3
rain 264.3 100.3
palm 279.4 100.5
rain 315.5 100.5
palm 319.4 100.5
rain 335.5 100.5
rain 375.5 101.5
palm 379.4 101.5
rain 19.5 106.5
rain 91.3 106.3
palm 155.4 106.5
rain 159.5 106.5
palm 196.4 106.5
rain 199.5 106.5
palm 235.4 106.5
rain 351.3 106.3
palm 436.4 106.5
rain 439.5 106.5
palm 1.4 109.5
rain 153.5 109.5
palm 161.4 109.5
rain 474.5 109.5
rain 11.5 112.5
rain 15.3 112.3
palm 23.4 112.5
palm 43.4 112.5
palm 64.4 112.5
rain 111.5 112.5
rain 115.3 112.3
rain 155.3 112.3
palm 163.4 112.5
palm 263.4 112.5
rain 291.5 112.5
palm 363.4 112.5
rain 411.5 112.5
rain 415.3 112.3
rain 451.5 112.5
rain 455.3 112.3
rain 6.5 115.5
rain 25.5 115.5
rain 45.5 115.5
rain 154.3 115.3
rain 165.5 115.5
palm 350.4 115.5
rain 366.5 115.5
palm 389.4 115.5
rain 405.5 115.5
palm 409.4 115.5
rain 474.3 115.3
rain 1.3 121.3
palm 6.4 121.5
palm 25.4 121.5
palm 45.4 121.5
rain 50.5 122.5
palm 65.4 121.5
rain 161.3 121.3
palm 165.4 121.5
palm 185.4 121.5
rain 210.5 122.5
rain 261.3 121.3
palm 265.4 121.5
rain 290.5 122.5
rain 321.3 122.3
palm 326.4 122.5
rain 329.5 121.5
rain 341.3 121.3
palm 345.4 121.5
rain 350.5 121.5
rain 361.3 121.3
palm 365.4 121.5
rain 381.3 121.3
rain 401.3 121.3
rain 1.5 127.5
rain 22.5 127.5
rain 25.3 127.3
palm 33.4 127.5
rain 41.5 127.5
rain 65.3 127.3
palm 73.4 127.5
rain 101.5 127.5
rain 105.3 127.3
palm 113.4 127.5
palm 153.4 127.5
rain 161.5 127.5
rain 165.3 127.3
rain 201.5 127.5
rain 226.3 127.3
palm 233.4 127.5
rain 261.5 127.5
rain 265.3 127.3
palm 273.4 127.5
rain 301.5 127.5
rain 305.3 127.3
palm 313.4 127.5
palm 334.4 127.5
rain 361.5 127.5
rain 365.3 127.3
palm 474.4 127.5
rain 23.3 130.4
palm 39.4 130.5
rain 96.5 130.6
palm 99.4 130.5
rain 115.5 130.6
rain 156.5 130.6
palm 159.4 130.5
rain 163.3 130.4
rain 243.3 130.4
palm 260.4 130.5
rain 276.5 130.6
palm 300.4 130.5
rain 316.5 131.6
palm 135.4 136.5
rain 159.5 136.6
rain 191.3 136.4
palm 195.4 136.5
rain 260.5 136.6
palm 276.4 136.5
rain 279.5 136.6
rain 292.3 136.4
rain 300.5 136.6
rain 360.5 137.6
rain 431.3 136.4
palm 435.4 137.5
rain 439.5 136.6
rain 460.5 137.6
palm 1.4 139.5
palm 161.4 139.5
rain 474.5 139.6
palm 3.4 143.5
rain 11.5 143.6
rain 31.5 143.6
rain 51.5 143.6
rain 71.5 143.6
rain 75.3 143.4
palm 83.4 143.5
rain 91.5 143.6
rain 95.3 143.4
palm 103.4 143.5
rain 111.5 143.6
rain 135.3 142.4
palm 163.4 142.5
rain 195.3 142.4
palm 203.4 142.5
rain 211.5 142.6
rain 215.3 142.4
palm 223.4 142.5
rain 231.5 142.6
rain 235.3 142.4
palm 243.4 142.5
rain 251.5 142.6
rain 271.5 142.6
rain 275.3 142.4
rain 291.5 142.6
palm 303.4 142.5
rain 311.5 142.6
rain 355.3 142.4
palm 363.4 142.5
rain 411.5 142.6
rain 432.5 142.6
rain 435.3 142.4
palm 443.4 142.5
rain 6.5 145.6
rain 14.3 145.4
rain 165.5 145.6
rain 253.3 145.4
palm 349.4 146.5
rain 474.3 145.4
rain 1.3 151.4
rain 49.5 152.6
rain 70.5 152.6
rain 162.3 151.4
palm 165.4 151.5
palm 205.4 151.5
palm 265.4 151.5
rain 289.5 151.6
rain 341.3 152.4
rain 349.5 152.6
rain 15.5 160.6
palm 19.4 160.5
rain 23.3 160.4
rain 35.5 160.6
rain 75.5 160.6
palm 99.4 160.5
rain 103.3 160.4
rain 115.5 160.6
rain 135.5 160.6
palm 139.4 160.5
rain 143.3 160.4
rain 164.3 160.4
rain 223.3 160.4
rain 235.5 160.6
palm 239.4 160.5
rain 263.3 160.4
palm 300.4 160.5
rain 303.3 160.4
rain 316.5 160.6
palm 319.4 160.5
rain 323.3 160.4
rain 403.3 160.4
palm 420.4 160.5
rain 435.5 160.6
palm 439.4 160.5
rain 71.3 166.4
palm 76.4 166.5
palm 135.4 166.5
rain 139.5 166.6
palm 256.4 166.5
palm 316.4 166.5
rain 331.3 166.4
rain 359.5 166.6
palm 375.4 166.5
rain 379.5 167.6
rain 420.5 166.6
rain 432.3 166.4
palm 1.4 169.5
palm 21.4 170.5
palm 81.4 170.5
palm 141.4 169.5
rain 189.3 169.4
palm 202.4 169.5
rain 213.5 170.6
palm 221.4 170.5
rain 254.5 169.6
palm 281.4 170.5
rain 290.3 169.4
rain 293.5 169.6
palm 381.4 170.5
palm 402.4 170.5
rain 474.5 169.6
rain 6.5 176.6
palm 50.4 176.5
rain 53.3 176.4
palm 69.4 176.5
rain 73.3 176.4
rain 85.5 176.6
palm 89.4 176.5
rain 93.3 176.4
palm 109.4 176.5
palm 129.4 176.5
rain 133.3 176.4
palm 149.4 175.5
palm 169.4 175.5
rain 173.3 175.4
rain 185.5 175.6
palm 189.4 175.5
rain 193.3 175.4
palm 210.4 175.5
rain 213.3 175.4
rain 233.3 175.4
rain 245.5 175.6
palm 249.4 175.5
rain 253.3 175.4
rain 305.5 175.6
palm 309.4 175.5
rain 313.3 175.4
rain 334.3 175.4
rain 345.5 175.6
palm 349.4 175.5
rain 353.3 175.4
rain 365.5 175.6
palm 369.4 175.5
rain 373.3 175.4
palm 389.4 175.5
rain 393.3 175.4
rain 433.3 175.4
rain 445.5 175.6
palm 449.4 175.5
palm 469.4 175.5
rain 474.3 175.4
rain 1.3 181.4
palm 6.4 181.5
rain 22.3 181.4
rain 89.5 181.6
rain 169.5 181.6
rain 210.5 182.6
rain 261.3 181.4
palm 326.4 182.5
rain 329.5 181.6
rain 349.5 181.6
rain 402.3 181.4
rain 469.5 181.6
palm 111.4 184.5
palm 171.4 184.5
rain 179.3 184.4
rain 184.5 184.6
palm 211.4 185.5
rain 219.3 184.4
rain 223.5 184.6
rain 239.3 184.4
rain 300.3 184.4
palm 452.4 184.5
rain 1.5 187.6
palm 474.4 187.5
palm 39.4 191.5
palm 59.4 191.5
rain 63.3 191.4
rain 75.5 191.6
palm 79.4 191.5
rain 95.5 191.6
palm 99.4 191.5
rain 135.5 191.6
palm 139.4 191.5
rain 143.3 191.4
rain 175.5 191.6
palm 179.4 191.5
rain 184.3 191.4
rain 195.5 191.6
palm 199.4 191.5
rain 203.3 191.4
rain 215.5 191.6
palm 219.4 191.5
rain 223.3 191.4
rain 263.3 191.4
palm 300.4 191.5
rain 303.3 191.4
rain 315.5 191.6
palm 319.4 191.5
rain 323.3 191.4
rain 376.5 191.6
palm 379.4 191.5
rain 443.3 191.4
rain 151.3 196.4
palm 175.4 196.5
rain 179.5 196.6
rain 300.5 196.6
palm 315.4 196.5
rain 319.5 196.6
palm 455.4 196.5
palm 1.4 199.5
rain 149.3 199.4
rain 153.5 199.6
palm 281.4 200.5
rain 289.3 199.4
rain 293.5 199.6
palm 381.4 199.5
rain 453.5 199.6
rain 469.3 199.4
rain 474.5 199.6
palm 63.4 202.5
rain 131.5 202.6
rain 151.5 202.6
rain 155.3 203.4
palm 149.4 205.5
rain 153.3 206.4
rain 205.5 206.6
palm 229.4 206.5
rain 233.3 206.4
rain 265.5 206.6
palm 269.4 206.5
rain 273.3 206.4
rain 285.5 206.6
palm 289.4 206.5
rain 293.3 206.4
rain 334.3 206.4
rain 353.3 206.4
rain 365.5 206.6
rain 474.3 205.4
rain 1.3 211.4
rain 149.5 211.6
rain 201.3 212.4
palm 205.4 211.5
palm 245.4 212.5
rain 281.3 211.4
rain 289.5 211.6
palm 366.4 211.5
rain 381.3 211.4
palm 52.4 215.5
palm 151.4 214.5
rain 244.5 215.6
rain 300.3 214.4
palm 351.4 214.5
rain 423.5 214.6
rain 1.5 217.6
palm 113.4 217.5
palm 153.4 217.5
rain 161.5 217.6
palm 253.4 217.5
palm 334.4 217.5
rain 366.3 217.4
rain 381.5 217.6
rain 405.3 217.4
palm 413.4 217.5
palm 474.4 217.5
rain 11.3 226.4
palm 16.4 226.5
rain 19.5 226.6
rain 51.3 226.4
palm 55.4 226.5
rain 60.5 226.6
rain 99.5 226.6
rain 191.3 226.4
palm 195.4 226.5
palm 235.4 226.5
rain 311.3 226.4
rain 319.5 226.6
rain 339.5 226.6
rain 452.3 226.4
palm 1.4 229.5
palm 41.4 230.5
rain 94.5 229.6
palm 141.4 229.5
rain 189.3 229.4
rain 193.5 229.6
rain 253.5 229.6
palm 262.4 229.5
palm 402.4 229.5
rain 453.5 229.6
rain 469.3 229.4
rain 474.5 229.6
palm 44.4 232.5
rain 51.5 232.6
rain 55.3 232.4
rain 92.5 232.6
rain 136.3 232.4
palm 164.4 232.5
rain 191.5 232.6
rain 195.3 232.4
rain 255.3 232.4
palm 323.4 232.5
palm 403.4 232.5
rain 452.5 232.6
rain 165.5 235.6
palm 189.4 235.5
rain 193.3 235.4
rain 474.3 235.4
rain 1.3 241.4
palm 6.4 241.5
rain 9.5 241.6
palm 46.4 241.5
palm 85.4 241.5
palm 125.4 241.5
palm 165.4 241.5
rain 190.5 241.6
rain 301.3 241.4
rain 309.5 241.6
rain 329.5 241.6
palm 345.4 241.5
rain 349.5 241.6
palm 425.4 241.5
rain 441.3 241.4
palm 445.4 241.5
rain 462.3 242.4
rain 469.5 241.6
rain 164.5 244.6
palm 191.4 244.5
palm 211.4 245.5
palm 331.4 244.5
rain 344.5 244.6
palm 351.4 244.5
rain 1.5 247.6
rain 46.3 248.4
palm 133.4 248.5
rain 165.3 247.4
palm 193.4 247.5
palm 214.4 247.5
rain 281.5 248.6
palm 293.4 247.5
palm 353.4 247.5
rain 361.5 247.6
rain 401.5 247.6
palm 413.4 247.5
rain 425.3 247.4
palm 433.4 248.5
rain 441.5 247.6
palm 474.4 247.5
rain 164.3 250.4
rain 195.5 250.6
rain 31.3 256.4
palm 55.4 256.4
rain 100.5 256.6
palm 115.4 256.4
rain 119.5 256.6
palm 135.4 256.4
rain 139.5 256.6
rain 171.3 256.4
palm 195.4 256.4
palm 216.4 256.4
rain 251.3 256.4
rain 311.3 256.4
palm 315.4 256.4
rain 320.5 256.6
palm 355.4 256.4
rain 359.5 256.6
rain 371.3 256.4
palm 375.4 256.4
rain 379.5 256.6
rain 419.5 256.6
rain 431.3 256.4
palm 1.4 259.4
palm 41.4 259.4
rain 69.3 259.4
rain 73.5 259.6
palm 101.4 259.4
palm 141.4 259.4
rain 169.3 259.4
palm 201.4 259.4
rain 269.3 259.4
rain 273.5 259.6
palm 281.4 259.4
rain 289.3 260.4
rain 293.5 259.6
rain 433.5 259.6
rain 474.5 259.6
rain 32.5 262.6
palm 83.4 262.4
rain 116.3 262.4
palm 164.4 262.4
rain 171.5 262.6
rain 195.3 262.4
rain 216.3 262.4
palm 223.4 263.4
rain 232.5 262.6
rain 235.3 262.4
rain 292.5 262.6
rain 355.3 263.4
palm 363.4 263.4
rain 375.3 263.4
palm 403.4 262.4
rain 435.3 262.4
rain 451.5 262.6
rain 455.3 262.4
rain 474.3 265.4
rain 1.3 271.4
rain 82.3 272.4
palm 85.4 272.4
rain 102.3 271.4
palm 105.4 271.4
rain 109.5 271.6
rain 121.3 271.4
palm 125.4 272.4
rain 201.3 271.4
rain 241.3 271.4
palm 245.4 271.4
rain 301.3 271.4
rain 309.5 271.6
palm 11.4 275.4
palm 91.4 274.4
rain 123.5 275.6
palm 151.4 274.4
rain 239.3 274.4
palm 272.4 274.4
palm 292.4 275.4
rain 300.3 274.4
rain 319.3 274.4
palm 351.4 275.4
rain 1.5 277.6
rain 6.3 277.4
rain 26.3 278.4
palm 34.4 277.4
rain 102.5 278.6
palm 113.4 278.4
rain 121.5 278.6
rain 141.5 277.6
rain 201.5 277.6
palm 234.4 277.4
palm 273.4 278.4
palm 293.4 278.4
rain 301.5 277.6
palm 353.4 278.4
rain 401.5 277.6
rain 406.3 277.4
rain 422.5 277.6
palm 453.4 278.4
palm 474.4 277.4
rain 11.3 286.4
palm 15.4 286.4
rain 51.3 286.4
rain 80.5 286.6
palm 135.4 286.4
rain 139.5 286.6
rain 179.5 286.6
rain 300.5 286.6
rain 311.3 287.4
palm 315.4 286.4
rain 332.3 286.4
rain 351.3 286.4
rain 371.3 287.4
rain 379.5 287.6
palm 1.4 289.4
rain 10.3 290.4
rain 29.3 289.4
palm 61.4 290.4
rain 70.3 290.4
rain 74.5 289.6
rain 149.3 289.4
rain 154.5 289.6
palm 161.4 289.4
palm 201.4 289.4
rain 209.3 289.4
rain 214.5 289.6
rain 389.3 290.4
palm 401.4 290.4
rain 474.5 289.6
rain 11.5 293.6
rain 95.3 293.4
palm 103.4 293.4
rain 132.5 292.6
palm 203.4 292.4
rain 315.3 292.4
rain 332.5 292.6
rain 335.3 293.4
rain 351.5 292.6
palm 404.4 292.4
rain 25.5 295.6
rain 106.5 295.6
rain 133.3 295.4
rain 205.5 295.6
palm 209.4 295.4
rain 474.3 295.4
rain 1.3 301.4
palm 45.4 301.4
rain 49.5 301.6
rain 142.3 301.4
rain 181.3 301.4
palm 205.4 301.4
rain 209.5 301.6
rain 341.3 301.4
palm 345.4 301.4
rain 349.5 301.6
rain 361.3 301.4
palm 365.4 301.4
rain 44.5 305.6
palm 51.4 304.4
rain 59.3 305.4
rain 63.5 305.6
palm 72.4 305.4
rain 99.3 305.4
rain 143.5 305.6
palm 152.4 304.4
rain 159.3 305.4
rain 163.5 305.6
palm 172.4 305.4
rain 179.3 304.4
rain 204.5 304.6
palm 231.4 304.4
palm 292.4 304.4
rain 300.3 304.4
rain 400.3 304.4
rain 1.5 307.6
rain 6.3 307.4
rain 45.3 308.4
rain 81.5 308.6
rain 142.5 308.6
rain 181.5 307.6
rain 205.3 307.4
palm 214.4 307.4
palm 253.4 307.4
palm 273.4 307.4
palm 293.4 307.4
rain 341.5 308.6
rain 361.5 308.6
rain 365.3 307.4
palm 474.4 307.4
rain 124.3 310.4
rain 135.5 310.6
palm 139.4 310.4
palm 179.4 310.4
rain 183.3 311.4
rain 255.5 310.6
rain 275.5 310.6
palm 300.4 310.4
rain 364.3 310.4
palm 400.4 310.4
palm 419.4 310.4
rain 435.5 310.6
`);
