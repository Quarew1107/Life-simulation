// Hand-designed map: Industrial town, metropolis size (more than 2,000 founders). Drawn as rows of neighbourhoods in tools/map-plans.py and
// measured by tools/draw-maps.py: change the plan there and run it again, not this file. How to read it: js/data/town-maps.js.
//
// The idea: a town that works. The railway and the main road serve one long belt of factories and works in the south, on both
// banks. A green belt of woods, lakes and playing fields keeps it away from the homes: rows of terraces and workers' flats in the
// north-west, each with its food courts and shops, the old centre by the bridge, and a small hill of bungalows upwind in the
// north-east.
LES.TownMaps.add('industrial', 'metropolis', `
size 552 317
river 10  0:364 79:331 158:353 238:331 317:304
centre 236 171

# streets: kind, h (east-west) or v (north-south), x, y, length, width
trunk h 0 155 552 4
street h 3 16 342 2
street h 3 31 546 2
street h 3 47 324 2
street h 3 62 324 2
street h 3 78 324 2
street h 3 93 546 2
street h 3 109 324 2
street h 3 124 546 2
street h 3 140 324 2
street h 3 173 324 2
street h 3 188 546 2
street h 3 204 324 2
street h 3 219 546 2
street h 3 235 311 2
street h 3 250 311 2
street h 3 266 298 2
street h 3 281 546 2
street h 3 297 298 2
street h 3 312 298 2
street h 377 15 172 2
street h 364 46 185 2
street h 364 62 185 2
street h 364 77 185 2
street h 364 108 185 2
street h 377 139 172 2
street h 377 172 172 2
street h 377 203 172 2
street h 351 234 198 2
street h 351 250 198 2
street h 334 265 215 2
street h 334 296 215 2
street h 334 312 215 2
street v 256 16 17 2
street v 299 16 17 2
main v 342 16 17 3
street v 142 16 33 2
street v 57 16 48 2
street v 234 31 33 2
street v 286 31 33 2
street v 155 47 17 2
street v 44 62 18 2
street v 267 62 18 2
street v 142 62 33 2
street v 57 78 17 2
street v 239 78 17 2
street v 280 78 33 2
street v 74 93 18 2
street v 157 93 18 2
street v 40 93 33 2
street v 140 109 17 2
street v 255 109 17 2
street v 293 109 17 2
street v 3 16 126 2
street v 16 140 19 2
street v 58 140 19 2
street v 150 140 19 2
street v 232 140 19 2
street v 45 155 20 2
street v 276 140 50 2
street v 66 173 17 2
street v 137 173 17 2
main v 324 31 175 3
street v 150 188 18 2
street v 43 188 33 2
street v 245 204 17 2
street v 137 204 33 2
street v 275 204 33 2
street v 60 219 18 2
street v 232 219 18 2
main v 311 204 48 3
street v 47 235 33 2
street v 158 235 33 2
street v 247 235 33 2
street v 60 266 17 2
street v 139 266 17 2
street v 233 266 17 2
street v 246 281 18 2
main v 101 16 301 3
main v 198 16 301 3
street v 3 155 159 2
main v 298 250 64 3
street v 47 281 33 2
street v 152 281 33 2
street v 377 15 18 2
street v 420 15 49 2
street v 406 62 17 2
street v 417 93 17 2
street v 364 31 95 2
street v 404 108 18 2
street v 425 139 20 2
street v 508 93 81 2
street v 412 155 35 2
street v 429 188 17 2
street v 506 188 17 2
street v 377 124 97 2
street v 411 203 18 2
street v 390 219 17 2
street v 428 219 17 2
street v 351 219 48 2
street v 379 250 33 2
street v 421 250 33 2
street v 392 281 17 2
main v 464 15 302 3
street v 547 15 299 2
street v 510 219 95 2
street v 334 265 49 2
street v 370 296 18 2
street v 427 296 18 2

# neighbourhoods: name | district letter | x y w h, then what stands in it
place Station Road | N | 0 147 14 8
rail 0 147 s 14x2
station 3 149 s
place Works | W | 10 6 14 9
construction 10 11 s
workshop 10 6 s
warehouse 18 6 s
place Factory | I | 28 7 12 8
factory 28 7 s
place Factory 2 | I | 50 3 14 10
factory 51 4 s
place Factory 3 | I | 86 7 12 8
factory 86 7 s
place Factory 4 | I | 107 5 14 10
factory 108 6 s
place School and Clinic | Q | 125 7 13 8
hospital 125 7 s
school 133 7 s
place Factory 5 | I | 148 7 12 8
factory 148 7 s
place Factory 6 | I | 164 5 14 10
factory 165 6 s
place Works 2 | W | 181 6 14 9
construction 181 6 s
workshop 189 11 s
warehouse 181 11 s
place Factory 7 | I | 205 7 12 8
factory 205 7 s
place Factory 8 | I | 222 3 14 10
factory 223 4 s
place Works 3 | W | 247 6 14 9
construction 247 11 s
workshop 247 6 s
warehouse 255 6 s
place Factory 9 | I | 265 7 12 8
factory 265 7 s
place Factory 10 | I | 281 3 14 10
factory 282 4 s
place Factory 11 | I | 306 7 12 8
factory 306 7 s
place Factory 12 | I | 323 3 14 10
factory 324 4 s
place Factory 13 | I | 14 22 12 8
factory 14 22 s
place Factory 14 | I | 35 19 14 10
factory 36 20 s
place Factory 15 | I | 65 22 12 8
factory 65 22 s
place Factory 16 | I | 82 20 14 10
factory 83 21 s
place Factory 17 | I | 108 22 12 8
factory 108 22 s
place Factory 18 | I | 148 19 14 10
factory 149 20 s
place Factory 19 | I | 166 22 12 8
factory 166 22 s
place Factory 20 | I | 181 19 14 10
factory 182 20 s
place Factory 21 | I | 204 22 12 8
factory 204 22 s
place Worship Row | J | 219 19 19 10
masjid 219 19 s
tokong 227 19 s
kuil 227 25 s
gereja 233 22 s
place Factory 22 | I | 240 20 14 10
factory 241 21 s
place Factory 23 | I | 262 22 12 8
factory 262 22 s
place Worship Row 2 | J | 277 21 19 9
tokong 277 21 s
gereja 277 27 s
masjid 283 21 s
kuil 291 24 s
place Factory 24 | I | 306 20 14 10
factory 307 21 s
place Factory 25 | I | 325 22 12 8
factory 325 22 s
place Factory 26 | I | 8 36 14 10
factory 9 37 s
place Factory 27 | I | 25 38 12 8
factory 25 38 s
place Factory 28 | I | 40 36 14 10
factory 41 37 s
place Factory 29 | I | 65 38 12 8
factory 65 38 s
place Factory 30 | I | 82 36 14 10
factory 83 37 s
place Factory 31 | I | 108 38 12 8
factory 108 38 s
place School and Clinic 2 | Q | 123 37 16 9
school 123 38 s*
hospital 132 37 s
place Factory 32 | I | 148 34 14 10
factory 149 35 s
place Factory 33 | I | 166 38 12 8
factory 166 38 s
place Factory 34 | I | 181 34 14 10
factory 182 35 s
place Factory 35 | I | 220 38 12 8
factory 220 38 s
place School and Clinic 3 | Q | 239 37 13 9
school 239 38 s
hospital 245 37 s
place Factory 36 | I | 254 36 14 10
factory 255 37 s
place Factory 37 | I | 292 38 12 8
factory 292 38 s
place Works 4 | W | 307 37 14 9
construction 307 37 s
workshop 315 42 s
warehouse 307 42 s
place Works 5 | W | 13 52 14 9
construction 13 57 s
workshop 13 52 s
warehouse 21 52 s
place Lake | k | 35 50 14 11
lake 35 50 s
place Factory 38 | I | 83 51 14 10
factory 84 52 s
place Flats | F | 108 50 9 11
flat 108 50 s*
flat 108 56 s*
place Factory 39 | I | 121 53 12 8
factory 121 53 s
place Lake 2 | k | 137 50 14 11
lake 137 50 s
place Factory 40 | I | 180 51 14 10
factory 181 52 s
place School and Clinic 4 | Q | 204 53 13 8
hospital 204 53 s
school 212 53 s
place Factory 41 | I | 220 53 12 8
factory 220 53 s
place Factory 42 | I | 238 50 14 10
factory 239 51 s
place School and Clinic 5 | Q | 269 50 16 9
school 269 51 s*
hospital 278 50 s
place Factory 43 | I | 292 53 12 8
factory 292 53 s
place Night Out | V | 308 50 13 11
cinema 308 50 s
karaoke 315 50 s
bowling 308 57 s
futsal 315 56 s
place Flats 2 | F | 10 67 12 10
flat 10 68 s
flat 17 67 s
place Lake 3 | k | 26 65 14 11
lake 26 65 s
place School and Clinic 6 | Q | 50 68 13 9
school 50 69 s
hospital 56 68 s
place Wood | f | 67 66 14 11
forest 67 66 s
place Lake 4 | k | 84 65 14 11
lake 84 65 s
place Lake 5 | k | 108 66 14 11
lake 108 66 s
place Wood 2 | f | 125 65 14 11
forest 125 65 s
place Food Court | D | 147 65 13 10
mamak 147 65 s
hawker 153 65 s
mamak 149 71 s
place Flats 3 | F | 163 68 15 9
flat 163 68 e*
flat 169 71 s*
place Lake 6 | k | 181 65 14 11
lake 181 65 s
place Worship Row 3 | J | 205 68 25 9
tokong 205 73 s
masjid 211 68 s
kuil 219 73 s
gereja 225 74 s
place Wood 3 | f | 233 65 14 11
forest 233 65 s
place Lake 7 | k | 250 66 14 11
lake 250 66 s
place Wood 4 | f | 290 66 14 11
forest 290 66 s
place Worship Row 4 | J | 12 82 19 10
masjid 12 82 s
tokong 20 82 s
kuil 20 88 s
gereja 26 85 s
place Lake 8 | k | 37 81 14 11
lake 37 81 s
place Park | P | 64 81 14 11
park 64 81 s
gym 73 83 s
place Wood 5 | f | 83 81 14 11
forest 83 81 s
place Welfare Home | R | 108 83 13 9
welfare 108 84 s
flat 116 83 s
place Lake 9 | k | 125 81 14 11
lake 125 81 s
place School and Clinic 7 | Q | 148 84 13 8
hospital 148 84 s
school 156 84 s
place Park 2 | P | 165 81 14 11
gym 165 85 s
park 171 81 s
place Shophouses | S | 183 81 12 10
shoplot 183 81 s
shoplot 187 81 s
shoplot 191 81 s
shoplot 183 88 s
shoplot 187 88 s
shoplot 191 88 s
place Wood 6 | f | 205 81 14 11
forest 205 81 s
place Lake 10 | k | 222 81 14 11
lake 222 81 s
place Park 3 | P | 245 81 14 11
park 245 81 s
gym 254 83 s
place Worship Row 5 | J | 285 83 19 9
tokong 285 83 s
gereja 285 89 s
masjid 291 83 s
kuil 299 86 s
place Food Court 2 | D | 307 81 14 9
hawker 307 85 s
mamak 315 81 s
mamak 316 86 s
place Flats 4 | F | 7 102 20 6
flat 7 102 s*
flat 18 103 s*
place Welfare Home 2 | R | 29 99 10 9
flat 29 103 s*
welfare 31 99 s
place Welfare Home 3 | R | 44 99 13 9
welfare 44 100 s
flat 52 99 s
place Welfare Home 4 | R | 78 99 10 9
flat 78 103 s*
welfare 80 99 s
place Flats 5 | F | 90 96 9 11
flat 90 96 s*
flat 90 102 s*
place Wood 7 | f | 108 96 14 11
forest 108 96 s
place Flats 6 | F | 125 98 12 10
flat 125 99 s
flat 132 98 s
place Lake 11 | k | 164 97 14 11
lake 164 97 s
place Food Court 3 | D | 182 96 12 11
hawker 182 96 s
mamak 182 103 s
mamak 190 97 e
place Night Out 2 | V | 202 96 13 11
futsal 202 96 s
bowling 209 97 s
cinema 209 102 s
karaoke 202 103 s
place Night Out 3 | V | 216 98 20 10
cinema 216 103 s
karaoke 223 104 s
bowling 230 103 s
futsal 224 98 s
place Shophouses 2 | S | 237 96 16 10
shoplot 237 103 s
shoplot 241 103 s
shoplot 245 103 s
shoplot 249 103 s
shoplot 239 97 s
shoplot 246 97 s
place Night Out 4 | V | 254 97 13 11
cinema 254 97 s
karaoke 261 97 s
bowling 254 104 s
futsal 261 103 s
place Mall | M | 268 99 11 9
mall 268 99 s
shoplot 275 99 s
shoplot 275 105 s
place Night Out 5 | V | 285 97 13 11
futsal 285 97 s
bowling 292 98 s
cinema 292 103 s
karaoke 285 104 s
place Night Out 6 | V | 301 96 20 10
cinema 301 101 s
karaoke 308 102 s
bowling 315 101 s
futsal 309 96 s
place Food Court 4 | D | 8 113 13 10
mamak 8 113 s
hawker 14 113 s
mamak 10 119 s
place Gateway Square | G | 45 115 13 8
depot 45 117 s
memorial 52 115 s
place Flats 7 | F | 61 114 15 9
flat 61 114 e*
flat 67 117 s*
place Flats 8 | F | 79 117 20 6
flat 79 117 s*
flat 90 118 s*
place Flats 9 | F | 108 112 9 11
flat 108 112 s*
flat 108 118 s*
place School and Clinic 8 | Q | 121 112 16 9
school 121 113 s*
hospital 130 112 s
place Shophouses 3 | S | 146 112 15 11
shoplot 158 112 e
shoplot 158 116 e
shoplot 146 120 s
shoplot 150 120 s
shoplot 154 120 s
shoplot 150 113 s
place Park 4 | P | 181 112 14 11
gym 181 116 s
park 187 112 s
place Shophouses 4 | S | 204 115 20 8
shoplot 204 120 s
shoplot 208 120 s
shoplot 212 120 s
shoplot 216 120 s
shoplot 220 120 s
shoplot 212 115 s
place Offices | O | 226 112 13 11
office 226 112 s
bank 232 112 s
bursa 232 118 s
place Shophouses 5 | S | 241 113 12 10
shoplot 241 113 s
shoplot 245 113 s
shoplot 249 113 s
shoplot 241 120 s
shoplot 245 120 s
shoplot 249 120 s
place School and Clinic 9 | Q | 277 114 13 9
school 277 115 s
hospital 283 114 s
place Night Out 7 | V | 296 112 13 11
cinema 296 112 s
karaoke 303 112 s
bowling 296 119 s
futsal 303 118 s
place Night Out 8 | V | 310 112 13 11
futsal 310 112 s
bowling 317 113 s
cinema 317 118 s
karaoke 310 119 s
place Flats 10 | F | 7 129 12 10
flat 7 130 s
flat 14 129 s
place Flats 11 | F | 21 130 15 9
flat 21 130 e*
flat 27 133 s*
place Food Court 5 | D | 38 130 14 9
hawker 38 134 s
mamak 46 130 s
mamak 47 135 s
place Flats 12 | F | 54 133 20 6
flat 54 133 s*
flat 65 134 s*
place Flats 13 | F | 91 127 9 11
flat 91 127 s*
flat 91 133 s*
place Worship Row 6 | J | 107 130 25 9
tokong 107 135 s
masjid 113 130 s
kuil 121 135 s
gereja 127 136 s
place Flats 14 | F | 135 129 12 10
flat 135 130 s
flat 142 129 s
place Shophouses 6 | S | 149 127 16 10
shoplot 149 134 s
shoplot 153 134 s
shoplot 157 134 s
shoplot 161 134 s
shoplot 151 128 s
shoplot 158 128 s
place Flats 15 | F | 167 130 15 9
flat 167 130 e*
flat 173 133 s*
place Food Court 6 | D | 184 127 12 11
hawker 184 127 s
mamak 184 134 s
mamak 192 128 e
place Offices 2 | O | 204 129 15 10
office 204 129 s*
office 204 135 s*
bank 215 132 s
place Night Out 9 | V | 222 127 13 11
cinema 222 127 s
karaoke 229 127 s
bowling 222 134 s
futsal 229 133 s
place Night Out 10 | V | 238 128 13 11
cinema 238 128 s
karaoke 245 128 s
bowling 238 135 s
futsal 245 134 s
place Worship Row 7 | J | 253 127 19 10
masjid 253 127 s
tokong 261 127 s
kuil 261 133 s
gereja 267 130 s
place Offices 3 | O | 274 128 16 11
office 274 128 s
office 280 129 s
bank 286 133 s
place Night Out 11 | V | 292 127 13 11
futsal 292 127 s
bowling 299 128 s
cinema 299 133 s
karaoke 292 134 s
place Shophouses 7 | S | 307 128 15 11
shoplot 319 128 e
shoplot 319 132 e
shoplot 307 136 s
shoplot 311 136 s
shoplot 315 136 s
shoplot 311 129 s
place Worship Row 8 | J | 21 145 19 9
tokong 21 145 s
gereja 21 151 s
masjid 27 145 s
kuil 35 148 s
place School and Clinic 10 | Q | 43 146 13 8
hospital 43 146 s
school 51 146 s
place Flats 16 | F | 63 148 20 6
flat 63 148 s*
flat 74 149 s*
place Taman | T | 86 144 13 10
terrace 86 144 s
terrace 87 148 s
terrace 86 152 s
place Flats 17 | F | 107 143 9 11
flat 107 143 s*
flat 107 149 s*
place Flats 18 | F | 119 143 12 10
flat 119 144 s
flat 126 143 s
place Park 5 | P | 134 143 14 11
park 134 143 s
gym 143 145 s
place Flats 19 | F | 156 143 15 9
flat 156 143 e*
flat 162 146 s*
place Padang | g | 175 145 20 9
townhall 175 145 s
padang 184 145 s 11x9
place Offices 4 | O | 203 144 15 10
office 203 144 s*
office 203 150 s*
bank 214 147 s
place Shophouses 8 | S | 219 143 12 10
shoplot 219 143 s
shoplot 223 143 s
shoplot 227 143 s
shoplot 219 150 s
shoplot 223 150 s
shoplot 227 150 s
place Mall 2 | M | 236 143 9 10
mall 236 143 s*
shoplot 236 150 s
shoplot 240 150 s
place Park 6 | P | 247 143 14 11
gym 247 147 s
park 253 143 s
place Tech Corner | H | 262 143 13 10
techhub 262 143 s
shoplot 267 143 s
shoplot 271 143 s
shoplot 267 150 s
shoplot 271 150 s
place Night Out 12 | V | 280 143 13 11
cinema 280 143 s
karaoke 287 143 s
bowling 280 150 s
futsal 287 149 s
place Tech Corner 2 | H | 295 143 14 10
techhub 305 143 s
shoplot 295 144 s
shoplot 300 144 s
shoplot 295 150 s
shoplot 299 150 s
place College and Library | E | 310 144 13 10
kolej 310 144 s
library 317 144 s
hall 313 150 s
place Flats 20 | F | 7 166 20 6
flat 7 166 s*
flat 18 167 s*
place Taman 2 | T | 52 160 12 11
terrace 52 160 s
terrace 52 165 s
terrace 52 169 s
place Park 7 | P | 69 161 14 11
park 69 161 s
gym 78 163 s
place Flats 21 | F | 88 160 9 11
flat 88 160 s*
flat 88 166 s*
place Taman 3 | T | 108 160 17 12
terrace 108 160 e
terrace 113 161 s
terrace 113 167 s
place Shophouses 9 | S | 145 162 12 10
shoplot 145 162 s
shoplot 149 162 s
shoplot 153 162 s
shoplot 145 169 s
shoplot 149 169 s
shoplot 153 169 s
place Shophouses 10 | S | 160 160 16 10
shoplot 160 167 s
shoplot 164 167 s
shoplot 168 167 s
shoplot 172 167 s
shoplot 162 161 s
shoplot 169 161 s
place School and Clinic 11 | Q | 179 163 16 9
school 179 164 s*
hospital 188 163 s
place Mall 3 | M | 219 163 11 9
mall 219 163 s
shoplot 226 163 s
shoplot 226 169 s
place Night Out 13 | V | 231 160 13 11
cinema 231 160 s
karaoke 238 160 s
bowling 231 167 s
futsal 238 166 s
place Offices 5 | O | 245 161 16 11
office 245 161 s
office 251 162 s
bank 257 166 s
place Night Out 14 | V | 262 160 13 11
futsal 262 160 s
bowling 269 161 s
cinema 269 166 s
karaoke 262 167 s
place Mall 4 | M | 280 162 9 10
mall 280 162 s*
shoplot 280 169 s
shoplot 284 169 s
place Taman 4 | T | 291 160 16 10
terrace 291 160 s
terrace 295 164 s
terrace 292 168 s
place Offices 6 | O | 308 162 15 10
office 308 162 s*
office 308 168 s*
bank 319 165 s
place Taman 5 | T | 8 177 13 10
terrace 8 177 s
terrace 9 181 s
terrace 8 185 s
place Food Court 7 | D | 24 176 13 10
mamak 24 176 s
hawker 30 176 s
mamak 26 182 s
place Worship Row 9 | J | 39 178 25 9
tokong 39 183 s
masjid 45 178 s
kuil 53 183 s
gereja 59 184 s
place Flats 22 | F | 71 176 12 10
flat 71 177 s
flat 78 176 s
place Taman 6 | T | 86 176 12 11
terrace 86 176 s
terrace 86 181 s
terrace 86 185 s
place School and Clinic 12 | Q | 106 178 13 9
school 106 179 s
hospital 112 178 s
place Flats 23 | F | 121 176 15 9
flat 121 176 e*
flat 127 179 s*
place Flats 24 | F | 141 181 20 6
flat 141 181 s*
flat 152 182 s*
place Worship Row 10 | J | 163 177 19 10
masjid 163 177 s
tokong 171 177 s
kuil 171 183 s
gereja 177 180 s
place Park 8 | P | 183 176 14 11
gym 183 180 s
park 189 176 s
place Tech Corner 3 | H | 203 177 13 10
techhub 203 177 s
shoplot 208 177 s
shoplot 212 177 s
shoplot 208 184 s
shoplot 212 184 s
place Offices 7 | O | 218 176 16 11
office 218 176 s
office 224 177 s
bank 230 181 s
place Shophouses 11 | S | 235 177 12 10
shoplot 235 177 s
shoplot 239 177 s
shoplot 243 177 s
shoplot 235 184 s
shoplot 239 184 s
shoplot 243 184 s
place Food Court 8 | D | 248 176 14 9
hawker 248 180 s
mamak 256 176 s
mamak 257 181 s
place Shophouses 12 | S | 263 177 12 10
shoplot 263 177 s
shoplot 267 177 s
shoplot 271 177 s
shoplot 263 184 s
shoplot 267 184 s
shoplot 271 184 s
place Tech Corner 4 | H | 296 177 14 10
techhub 306 177 s
shoplot 296 178 s
shoplot 301 178 s
shoplot 296 184 s
shoplot 300 184 s
place Dining Corner | Y | 311 176 12 10
finedine 311 176 s
spa 311 182 s
lounge 319 176 s
place Taman 7 | T | 8 191 17 12
terrace 8 191 e
terrace 13 192 s
terrace 13 198 s
place Shophouses 13 | S | 28 191 12 10
shoplot 28 191 s
shoplot 32 191 s
shoplot 36 191 s
shoplot 28 198 s
shoplot 32 198 s
shoplot 36 198 s
place Park 9 | P | 48 191 14 11
park 48 191 s
gym 57 193 s
place Shophouses 14 | S | 65 193 16 10
shoplot 65 200 s
shoplot 69 200 s
shoplot 73 200 s
shoplot 77 200 s
shoplot 67 194 s
shoplot 74 194 s
place Taman 8 | T | 83 191 16 10
terrace 83 191 s
terrace 87 195 s
terrace 84 199 s
place Park 10 | P | 107 192 14 11
gym 107 196 s
park 113 192 s
place Food Court 9 | D | 124 191 12 11
hawker 124 191 s
mamak 124 198 s
mamak 132 192 e
place Flats 25 | F | 139 192 9 11
flat 139 192 s*
flat 139 198 s*
place Taman 9 | T | 155 197 25 6
terrace 155 197 s
terrace 168 197 s
terrace 161 201 s
place Taman 10 | T | 183 193 13 10
terrace 183 193 s
terrace 184 197 s
terrace 183 201 s
place Shophouses 15 | S | 203 192 15 11
shoplot 215 192 e
shoplot 215 196 e
shoplot 203 200 s
shoplot 207 200 s
shoplot 211 200 s
shoplot 207 193 s
place Mall 5 | M | 220 194 11 9
mall 220 194 s
shoplot 227 194 s
shoplot 227 200 s
place Offices 8 | O | 233 193 15 10
office 233 193 s*
office 233 199 s*
bank 244 196 s
place Offices 9 | O | 250 191 16 11
office 250 191 s
office 256 192 s
bank 262 196 s
place Park 11 | P | 268 192 14 11
park 268 192 s
gym 277 194 s
place Mall 6 | M | 284 191 9 10
mall 284 191 s*
shoplot 284 198 s
shoplot 288 198 s
place School and Clinic 13 | Q | 295 195 13 8
hospital 295 195 s
school 303 195 s
place Condos | C | 310 191 13 10
condo 310 191 s
condo 315 192 s
condo 320 191 s
place Taman 11 | T | 7 208 16 10
terrace 7 208 s
terrace 11 212 s
terrace 8 216 s
place School and Clinic 14 | Q | 25 207 16 9
school 25 208 s*
hospital 34 207 s
place Taman 12 | T | 48 207 12 11
terrace 48 207 s
terrace 48 212 s
terrace 48 216 s
place Park 12 | P | 63 207 14 11
gym 63 211 s
park 69 207 s
place Shophouses 16 | S | 79 210 20 8
shoplot 79 215 s
shoplot 83 215 s
shoplot 87 215 s
shoplot 91 215 s
shoplot 95 215 s
shoplot 87 210 s
place Shophouses 17 | S | 123 207 12 10
shoplot 123 207 s
shoplot 127 207 s
shoplot 131 207 s
shoplot 123 214 s
shoplot 127 214 s
shoplot 131 214 s
place Taman 13 | T | 144 207 13 10
terrace 144 207 s
terrace 145 211 s
terrace 144 215 s
place Taman 14 | T | 162 207 12 11
terrace 162 207 s
terrace 162 212 s
terrace 162 216 s
place Shophouses 18 | S | 178 207 16 10
shoplot 178 214 s
shoplot 182 214 s
shoplot 186 214 s
shoplot 190 214 s
shoplot 180 208 s
shoplot 187 208 s
place Offices 10 | O | 202 208 15 10
office 202 208 s*
office 202 214 s*
bank 213 211 s
place Tech Corner 5 | H | 218 207 13 10
techhub 218 207 s
shoplot 223 207 s
shoplot 227 207 s
shoplot 223 214 s
shoplot 227 214 s
place Shophouses 19 | S | 232 208 12 10
shoplot 232 208 s
shoplot 236 208 s
shoplot 240 208 s
shoplot 232 215 s
shoplot 236 215 s
shoplot 240 215 s
place Mall 7 | M | 248 207 11 9
mall 248 207 s
shoplot 255 207 s
shoplot 255 213 s
place Tech Corner 6 | H | 260 208 14 10
techhub 270 208 s
shoplot 260 209 s
shoplot 265 209 s
shoplot 260 215 s
shoplot 264 215 s
place Taman 15 | T | 278 207 12 11
terrace 278 207 s
terrace 278 212 s
terrace 278 216 s
place Worship Row 11 | J | 291 207 19 9
tokong 291 207 s
gereja 291 213 s
masjid 297 207 s
kuil 305 210 s
place Shophouses 20 | S | 8 226 20 8
shoplot 8 231 s
shoplot 12 231 s
shoplot 16 231 s
shoplot 20 231 s
shoplot 24 231 s
shoplot 16 226 s
place Shophouses 21 | S | 31 222 12 10
shoplot 31 222 s
shoplot 35 222 s
shoplot 39 222 s
shoplot 31 229 s
shoplot 35 229 s
shoplot 39 229 s
place Taman 16 | T | 45 224 13 10
terrace 45 224 s
terrace 46 228 s
terrace 45 232 s
place Food Court 10 | D | 66 222 13 10
mamak 66 222 s
hawker 72 222 s
mamak 68 228 s
place Shophouses 22 | S | 82 224 16 10
shoplot 82 231 s
shoplot 86 231 s
shoplot 90 231 s
shoplot 94 231 s
shoplot 84 225 s
shoplot 91 225 s
place Food Court 11 | D | 106 225 14 9
hawker 106 229 s
mamak 114 225 s
mamak 115 230 s
place Shophouses 23 | S | 121 222 15 11
shoplot 133 222 e
shoplot 133 226 e
shoplot 121 230 s
shoplot 125 230 s
shoplot 129 230 s
shoplot 125 223 s
place Taman 17 | T | 143 222 12 11
terrace 143 222 s
terrace 143 227 s
terrace 143 231 s
place Shophouses 24 | S | 158 226 20 8
shoplot 158 231 s
shoplot 162 231 s
shoplot 166 231 s
shoplot 170 231 s
shoplot 174 231 s
shoplot 166 226 s
place Park 13 | P | 181 222 14 11
park 181 222 s
gym 190 224 s
place Food Court 12 | D | 219 222 12 11
hawker 219 222 s
mamak 219 229 s
mamak 227 223 e
place Taman 18 | T | 238 222 17 12
terrace 238 222 e
terrace 243 223 s
terrace 243 229 s
place Park 14 | P | 280 223 14 11
gym 280 227 s
park 286 223 s
place Food Court 13 | D | 296 222 13 10
mamak 296 222 s
hawker 302 222 s
mamak 298 228 s
place Kampung | K | 9 239 14 10
kampung 9 240 s
kampung 14 239 s
kampung 20 240 s
kampung 10 246 s
kampung 15 245 s
kampung 20 246 s
place Kampung 2 | K | 27 238 17 9
kampung 27 238 e
kampung 27 243 s
kampung 33 239 s
kampung 34 244 s
kampung 40 238 s
kampung 40 243 e
place Padi Fields | A | 53 238 14 11
padi 53 238 s 14x6
kampung 53 246 s
kampung 58 245 s
kampung 64 246 s
place Flats 26 | F | 70 239 12 10
flat 70 240 s
flat 77 239 s
place Kampung 3 | K | 85 238 13 11
kampung 85 238 s
kampung 90 238 s
kampung 95 239 s
kampung 85 245 e
kampung 90 246 s
kampung 95 245 s
place Taman 19 | T | 107 239 16 10
terrace 107 239 s
terrace 111 243 s
terrace 108 247 s
place Shophouses 25 | S | 143 239 12 10
shoplot 143 239 s
shoplot 147 239 s
shoplot 151 239 s
shoplot 143 246 s
shoplot 147 246 s
shoplot 151 246 s
place School and Clinic 15 | Q | 164 238 13 9
school 164 239 s
hospital 170 238 s
place Food Court 14 | D | 181 240 14 9
hawker 181 244 s
mamak 189 240 s
mamak 190 245 s
place Taman 20 | T | 204 243 25 6
terrace 204 243 s
terrace 217 243 s
terrace 210 247 s
place School and Clinic 16 | Q | 232 241 13 8
hospital 232 241 s
school 240 241 s
place Food Court 15 | D | 252 238 12 11
hawker 252 238 s
mamak 252 245 s
mamak 260 239 e
place Dining Corner 2 | Y | 282 238 11 10
lounge 282 238 s
finedine 287 238 s
spa 287 244 s
place Park 15 | P | 295 238 14 11
park 295 238 s
gym 304 240 s
place Kampung 4 | K | 9 258 19 7
kampung 9 258 s
kampung 14 259 s
kampung 19 258 s
kampung 24 259 s
kampung 11 262 s
kampung 21 262 s
place Taman 21 | T | 31 253 13 10
terrace 31 253 s
terrace 32 257 s
terrace 31 261 s
place Padi Fields 2 | A | 52 253 15 11
padi 52 258 s 15x6
kampung 52 253 s
kampung 58 254 s
kampung 64 253 s
place Kampung 5 | K | 70 255 14 10
kampung 70 256 s
kampung 75 255 s
kampung 81 256 s
kampung 71 262 s
kampung 76 261 s
kampung 81 262 s
place Taman 22 | T | 87 253 12 11
terrace 87 253 s
terrace 87 258 s
terrace 87 262 s
place Worship Row 12 | J | 108 256 25 9
tokong 108 261 s
masjid 114 256 s
kuil 122 261 s
gereja 128 262 s
place Taman 23 | T | 137 253 17 12
terrace 137 253 e
terrace 142 254 s
terrace 142 260 s
place Shophouses 26 | S | 163 253 16 10
shoplot 163 260 s
shoplot 167 260 s
shoplot 171 260 s
shoplot 175 260 s
shoplot 165 254 s
shoplot 172 254 s
place Park 16 | P | 182 254 14 11
gym 182 258 s
park 188 254 s
place Taman 24 | T | 202 255 16 10
terrace 202 255 s
terrace 206 259 s
terrace 203 263 s
place Taman 25 | T | 219 253 12 11
terrace 219 253 s
terrace 219 258 s
terrace 219 262 s
place Park 17 | P | 251 253 14 11
park 251 253 s
gym 260 255 s
place Food Court 16 | D | 267 255 13 10
mamak 267 255 s
hawker 273 255 s
mamak 269 261 s
place School and Clinic 17 | Q | 281 256 16 9
school 281 257 s*
hospital 290 256 s
place Kampung 6 | K | 8 271 17 9
kampung 8 271 e
kampung 8 276 s
kampung 14 272 s
kampung 15 277 s
kampung 21 271 s
kampung 21 276 e
place Kampung 7 | K | 28 269 13 11
kampung 28 269 s
kampung 33 269 s
kampung 38 270 s
kampung 28 276 e
kampung 33 277 s
kampung 38 276 s
place Shophouses 27 | S | 43 269 15 11
shoplot 55 269 e
shoplot 55 273 e
shoplot 43 277 s
shoplot 47 277 s
shoplot 51 277 s
shoplot 47 270 s
place Kampung 8 | K | 64 273 19 7
kampung 64 273 s
kampung 69 274 s
kampung 74 273 s
kampung 79 274 s
kampung 66 277 s
kampung 76 277 s
place Kampung 9 | K | 85 270 14 10
kampung 85 271 s
kampung 90 270 s
kampung 96 271 s
kampung 86 277 s
kampung 91 276 s
kampung 96 277 s
place Kampung 10 | K | 106 271 17 9
kampung 106 271 e
kampung 106 276 s
kampung 112 272 s
kampung 113 277 s
kampung 119 271 s
kampung 119 276 e
place Taman 26 | T | 125 269 12 11
terrace 125 269 s
terrace 125 274 s
terrace 125 278 s
place Shophouses 28 | S | 143 272 20 8
shoplot 143 277 s
shoplot 147 277 s
shoplot 151 277 s
shoplot 155 277 s
shoplot 159 277 s
shoplot 151 272 s
place Park 18 | P | 165 269 14 11
gym 165 273 s
park 171 269 s
place Taman 27 | T | 181 269 16 10
terrace 181 269 s
terrace 185 273 s
terrace 182 277 s
place Food Court 17 | D | 203 271 14 9
hawker 203 275 s
mamak 211 271 s
mamak 212 276 s
place Taman 28 | T | 237 274 25 6
terrace 237 274 s
terrace 250 274 s
terrace 243 278 s
place Worship Row 13 | J | 264 270 19 10
masjid 264 270 s
tokong 272 270 s
kuil 272 276 s
gereja 278 273 s
place Taman 29 | T | 284 269 13 10
terrace 284 269 s
terrace 285 273 s
terrace 284 277 s
place Kampung 11 | K | 9 285 13 11
kampung 9 285 s
kampung 14 285 s
kampung 19 286 s
kampung 9 292 e
kampung 14 293 s
kampung 19 292 s
place Padi Fields 3 | A | 26 284 18 10
padi 31 284 s 13x6
kampung 26 284 s
kampung 26 289 s
kampung 35 291 s
place Padi Fields 4 | A | 56 284 14 11
padi 56 284 s 14x6
kampung 56 292 s
kampung 61 291 s
kampung 67 292 s
place Kampung 12 | K | 76 289 19 7
kampung 76 289 s
kampung 81 290 s
kampung 86 289 s
kampung 91 290 s
kampung 78 293 s
kampung 88 293 s
place Padi Fields 5 | A | 106 285 15 11
padi 106 290 s 15x6
kampung 106 285 s
kampung 112 286 s
kampung 118 285 s
place Food Court 18 | D | 123 284 12 11
hawker 123 284 s
mamak 123 291 s
mamak 131 285 e
place Kampung 13 | K | 137 286 14 10
kampung 137 287 s
kampung 142 286 s
kampung 148 287 s
kampung 138 293 s
kampung 143 292 s
kampung 148 293 s
place Shophouses 29 | S | 157 284 12 10
shoplot 157 284 s
shoplot 161 284 s
shoplot 165 284 s
shoplot 157 291 s
shoplot 161 291 s
shoplot 165 291 s
place Taman 30 | T | 171 290 25 6
terrace 171 290 s
terrace 184 290 s
terrace 177 294 s
place Taman 31 | T | 207 286 13 10
terrace 207 286 s
terrace 208 290 s
terrace 207 294 s
place Park 19 | P | 226 284 14 11
park 226 284 s
gym 235 286 s
place School and Clinic 18 | Q | 251 287 13 9
school 251 288 s
hospital 257 287 s
place Food Court 19 | D | 267 286 13 10
mamak 267 286 s
hawker 273 286 s
mamak 269 292 s
place Kampung 14 | K | 9 302 17 9
kampung 9 302 e
kampung 9 307 s
kampung 15 303 s
kampung 16 308 s
kampung 22 302 s
kampung 22 307 e
place Kampung 15 | K | 30 300 13 11
kampung 30 300 s
kampung 35 300 s
kampung 40 301 s
kampung 30 307 e
kampung 35 308 s
kampung 40 307 s
place Taman 32 | T | 51 300 12 11
terrace 51 300 s
terrace 51 305 s
terrace 51 309 s
place Kampung 16 | K | 65 304 19 7
kampung 65 304 s
kampung 70 305 s
kampung 75 304 s
kampung 80 305 s
kampung 67 308 s
kampung 77 308 s
place Kampung 17 | K | 86 300 14 10
kampung 86 301 s
kampung 91 300 s
kampung 97 301 s
kampung 87 307 s
kampung 92 306 s
kampung 97 307 s
place Kampung 18 | K | 110 302 17 9
kampung 110 302 e
kampung 110 307 s
kampung 116 303 s
kampung 117 308 s
kampung 123 302 s
kampung 123 307 e
place Kampung 19 | K | 133 300 13 11
kampung 133 300 s
kampung 138 300 s
kampung 143 301 s
kampung 133 307 e
kampung 138 308 s
kampung 143 307 s
place Kampung 20 | K | 158 304 19 7
kampung 158 304 s
kampung 163 305 s
kampung 168 304 s
kampung 173 305 s
kampung 160 308 s
kampung 170 308 s
place Kampung 21 | K | 181 301 14 10
kampung 181 302 s
kampung 186 301 s
kampung 192 302 s
kampung 182 308 s
kampung 187 307 s
kampung 192 308 s
place Park 20 | P | 224 300 14 11
gym 224 304 s
park 230 300 s
place Works 6 | W | 384 5 14 9
construction 384 5 s
workshop 392 10 s
warehouse 384 10 s
place Works 7 | W | 402 3 14 9
construction 402 8 s
workshop 402 3 s
warehouse 410 3 s
place Works 8 | W | 420 5 14 9
construction 420 5 s
workshop 428 10 s
warehouse 420 10 s
place Works 9 | W | 446 3 14 9
construction 446 8 s
workshop 446 3 s
warehouse 454 3 s
place Works 10 | W | 466 5 14 9
construction 466 5 s
workshop 474 10 s
warehouse 466 10 s
place Works 11 | W | 492 5 14 9
construction 492 10 s
workshop 492 5 s
warehouse 500 5 s
place Works 12 | W | 511 3 14 9
construction 511 3 s
workshop 519 8 s
warehouse 511 8 s
place Works 13 | W | 529 5 14 9
construction 529 10 s
workshop 529 5 s
warehouse 537 5 s
place Works 14 | W | 384 21 14 9
construction 384 21 s
workshop 392 26 s
warehouse 384 26 s
place Works 15 | W | 402 21 14 9
construction 402 26 s
workshop 402 21 s
warehouse 410 21 s
place Works 16 | W | 446 21 14 9
construction 446 21 s
workshop 454 26 s
warehouse 446 26 s
place Works 17 | W | 477 21 14 9
construction 477 26 s
workshop 477 21 s
warehouse 485 21 s
place Works 18 | W | 501 21 14 9
construction 501 21 s
workshop 509 26 s
warehouse 501 26 s
place Works 19 | W | 524 21 14 9
construction 524 26 s
workshop 524 21 s
warehouse 532 21 s
place Works 20 | W | 375 36 14 9
construction 375 36 s
workshop 383 41 s
warehouse 375 41 s
place Works 21 | W | 398 34 14 9
construction 398 39 s
workshop 398 34 s
warehouse 406 34 s
place Works 22 | W | 427 34 14 9
construction 427 34 s
workshop 435 39 s
warehouse 427 39 s
place Works 23 | W | 446 36 14 9
construction 446 41 s
workshop 446 36 s
warehouse 454 36 s
place Works 24 | W | 477 36 14 9
construction 477 36 s
workshop 485 41 s
warehouse 477 41 s
place Works 25 | W | 501 34 14 9
construction 501 39 s
workshop 501 34 s
warehouse 509 34 s
place Works 26 | W | 524 36 14 9
construction 524 36 s
workshop 532 41 s
warehouse 524 41 s
place School and Clinic 19 | Q | 370 53 13 8
hospital 370 53 s
school 378 53 s
place Works 27 | W | 386 52 14 9
construction 386 57 s
workshop 386 52 s
warehouse 394 52 s
place Works 28 | W | 403 52 14 9
construction 403 52 s
workshop 411 57 s
warehouse 403 57 s
place School and Clinic 20 | Q | 426 52 16 9
school 426 53 s*
hospital 435 52 s
place Works 29 | W | 446 52 14 9
construction 446 57 s
workshop 446 52 s
warehouse 454 52 s
place Worship Row 14 | J | 476 52 19 9
tokong 476 52 s
gereja 476 58 s
masjid 482 52 s
kuil 490 55 s
place Works 30 | W | 503 52 14 9
construction 503 52 s
workshop 511 57 s
warehouse 503 57 s
place Works 31 | W | 525 52 14 9
construction 525 57 s
workshop 525 52 s
warehouse 533 52 s
place Lake 12 | k | 370 65 14 11
lake 370 65 s
place Lake 13 | k | 412 65 14 11
lake 412 65 s
place Works 32 | W | 430 67 14 9
construction 430 67 s
workshop 438 72 s
warehouse 430 72 s
place Wood 8 | f | 447 65 14 11
forest 447 65 s
place Works 33 | W | 501 65 14 9
construction 501 70 s
workshop 501 65 s
warehouse 509 65 s
place Works 34 | W | 524 67 14 9
construction 524 67 s
workshop 532 72 s
warehouse 524 72 s
place Lake 14 | k | 369 81 14 11
lake 369 81 s
place Lake 15 | k | 386 80 14 11
lake 386 80 s
place Worship Row 15 | J | 403 83 25 9
tokong 403 88 s
masjid 409 83 s
kuil 417 88 s
gereja 423 89 s
place Wood 9 | f | 431 80 14 11
forest 431 80 s
place Lake 16 | k | 448 81 14 11
lake 448 81 s
place Wood 10 | f | 501 81 14 11
forest 501 81 s
place Lake 17 | k | 524 80 14 11
lake 524 80 s
place Flats 27 | F | 385 96 15 9
flat 385 96 e*
flat 391 99 s*
place School and Clinic 21 | Q | 402 98 13 9
school 402 99 s
hospital 408 98 s
place Taman 33 | T | 422 96 13 10
terrace 422 96 s
terrace 423 100 s
terrace 422 104 s
place Flats 28 | F | 437 96 9 11
flat 437 96 s*
flat 437 102 s*
place Lake 18 | k | 472 96 14 11
lake 472 96 s
place Wood 11 | f | 490 96 14 11
forest 490 96 s
place Justice Quarter | j | 515 96 15 11
police 515 96 s
jail 520 96 s
court 524 96 s
prison 515 101 s
rehab 526 101 s
place Flats 29 | F | 534 96 9 11
flat 534 96 s*
flat 534 102 s*
place Night Out 15 | V | 368 113 20 10
cinema 368 118 s
karaoke 375 119 s
bowling 382 118 s
futsal 376 113 s
place Night Out 16 | V | 390 111 13 11
cinema 390 111 s
karaoke 397 111 s
bowling 390 118 s
futsal 397 117 s
place College and Library 2 | E | 411 111 13 10
hall 411 111 s
library 411 116 s
kolej 418 114 s
place Flats 30 | F | 428 113 12 10
flat 428 114 s
flat 435 113 s
place Taman 34 | T | 444 111 16 10
terrace 444 111 s
terrace 448 115 s
terrace 445 119 s
place School and Clinic 22 | Q | 472 115 13 8
hospital 472 115 s
school 480 115 s
place Flats 31 | F | 489 114 15 9
flat 489 114 e*
flat 495 117 s*
place Justice Quarter 2 | j | 513 111 15 11
prison 519 111 s
rehab 513 111 s
police 513 118 s
jail 518 118 s
court 522 118 s
place Justice Quarter 3 | j | 530 112 15 11
police 530 112 s
jail 535 112 s
court 539 112 s
prison 530 117 s
rehab 541 117 s
place Park 21 | P | 382 127 14 11
park 382 127 s
gym 391 129 s
place Taman 35 | T | 399 127 12 11
terrace 399 127 s
terrace 399 132 s
terrace 399 136 s
place Flats 32 | F | 414 132 20 6
flat 414 132 s*
flat 425 133 s*
place Flats 33 | F | 437 127 9 11
flat 437 127 s*
flat 437 133 s*
place College and Library 3 | E | 449 128 13 10
kolej 449 128 s
library 456 128 s
hall 452 134 s
place Flats 34 | F | 472 127 12 10
flat 472 128 s
flat 479 127 s
place Flats 35 | F | 489 129 15 9
flat 489 129 e*
flat 495 132 s*
place Worship Row 16 | J | 512 128 19 10
masjid 512 128 s
tokong 520 128 s
kuil 520 134 s
gereja 526 131 s
place Condos 2 | C | 399 142 9 11
condo 399 142 s*
condo 399 146 s*
condo 399 150 s*
place Taman 36 | T | 410 144 13 10
terrace 410 144 s
terrace 411 148 s
terrace 410 152 s
place College and Library 4 | E | 431 142 13 10
hall 431 142 s
library 431 147 s
kolej 438 145 s
place Condos 3 | C | 447 144 14 10
condo 447 144 e*
condo 452 145 e*
condo 457 144 e*
place Taman 37 | T | 473 143 12 11
terrace 473 143 s
terrace 473 148 s
terrace 473 152 s
place Campus | U | 490 145 13 9
university 490 145 s
place Flats 36 | F | 513 148 20 6
flat 513 148 s*
flat 524 149 s*
place Flats 37 | F | 536 143 9 11
flat 536 143 s*
flat 536 149 s*
place College and Library 5 | E | 381 161 13 10
kolej 381 161 s
library 388 161 s
hall 384 167 s
place School and Clinic 23 | Q | 395 160 16 9
school 395 161 s*
hospital 404 160 s
place College and Library 6 | E | 417 160 13 10
hall 417 160 s
library 417 165 s
kolej 424 163 s
place Condos 4 | C | 433 162 14 9
condo 433 162 s
condo 438 162 s*
condo 438 167 s*
place Flats 38 | F | 450 160 12 10
flat 450 161 s
flat 457 160 s
place Taman 38 | T | 471 161 16 10
terrace 471 161 s
terrace 475 165 s
terrace 472 169 s
place Flats 39 | F | 513 160 15 9
flat 513 160 e*
flat 519 163 s*
place School and Clinic 24 | Q | 531 162 13 9
school 531 163 s
hospital 537 162 s
place Taman 39 | T | 382 176 12 11
terrace 382 176 s
terrace 382 181 s
terrace 382 185 s
place Condos 5 | C | 397 175 13 10
condo 397 175 s
condo 402 176 s
condo 407 175 s
place Condos 6 | C | 416 175 9 11
condo 416 175 s*
condo 416 179 s*
condo 416 183 s*
place Worship Row 17 | J | 427 178 19 9
tokong 427 178 s
gereja 427 184 s
masjid 433 178 s
kuil 441 181 s
place Condos 7 | C | 448 175 14 10
condo 448 175 e*
condo 453 176 e*
condo 458 175 e*
place Condos 8 | C | 469 178 14 9
condo 469 178 s
condo 474 178 s*
condo 474 183 s*
place Condos 9 | C | 485 175 13 10
condo 485 175 s
condo 490 176 s
condo 495 175 s
place Flats 40 | F | 500 181 20 6
flat 500 181 s*
flat 511 182 s*
place Condos 10 | C | 521 175 9 11
condo 521 175 s*
condo 521 179 s*
condo 521 183 s*
place Campus 2 | U | 531 177 15 10
university 532 178 s
place College and Library 7 | E | 382 192 13 10
kolej 382 192 s
library 389 192 s
hall 385 198 s
place Condos 11 | C | 397 191 14 10
condo 397 191 e*
condo 402 192 e*
condo 407 191 e*
place Park 22 | P | 413 191 14 11
gym 413 195 s
park 419 191 s
place Taman 40 | T | 434 191 13 10
terrace 434 191 s
terrace 435 195 s
terrace 434 199 s
place Taman 41 | T | 450 191 12 11
terrace 450 191 s
terrace 450 196 s
terrace 450 200 s
place Campus 3 | U | 471 193 13 9
university 471 193 s
place Taman 42 | T | 487 191 16 10
terrace 487 191 s
terrace 491 195 s
terrace 488 199 s
place Campus 4 | U | 512 191 15 10
university 513 192 s
place Taman 43 | T | 381 207 12 11
terrace 381 207 s
terrace 381 212 s
terrace 381 216 s
place Condos 12 | C | 415 206 9 11
condo 415 206 s*
condo 415 210 s*
condo 415 214 s*
place Taman 44 | T | 426 207 12 11
terrace 426 207 s
terrace 426 212 s
terrace 426 216 s
place Condos 13 | C | 440 206 13 10
condo 440 206 s
condo 445 207 s
condo 450 206 s
place Condos 14 | C | 454 207 9 11
condo 454 207 s*
condo 454 211 s*
condo 454 215 s*
place Taman 45 | T | 470 212 25 6
terrace 470 212 s
terrace 483 212 s
terrace 476 216 s
place Condos 15 | C | 498 206 14 10
condo 498 206 e*
condo 503 207 e*
condo 508 206 e*
place Golf Club | Z | 531 206 14 11
golf 531 206 s
place Taman 46 | T | 358 222 12 11
terrace 358 222 s
terrace 358 227 s
terrace 358 231 s
place Dining Corner 3 | Y | 374 222 12 10
finedine 374 222 s
spa 374 228 s
lounge 382 222 s
place Condos 16 | C | 395 222 14 9
condo 395 222 s
condo 400 222 s*
condo 400 227 s*
place Food Court 20 | D | 412 224 14 9
hawker 412 228 s
mamak 420 224 s
mamak 421 229 s
place Condos 17 | C | 433 223 13 10
condo 433 223 s
condo 438 224 s
condo 443 223 s
place School and Clinic 25 | Q | 449 225 13 8
hospital 449 225 s
school 457 225 s
place Condos 18 | C | 470 222 9 11
condo 470 222 s*
condo 470 226 s*
condo 470 230 s*
place Worship Row 18 | J | 482 224 25 9
tokong 482 229 s
masjid 488 224 s
kuil 496 229 s
gereja 502 230 s
place Bungalow Hill | B | 516 223 13 10
bungalow 516 223 s
bungalow 523 224 s
bungalow 517 229 s
bungalow 524 229 s
place Bungalow Hill 2 | B | 532 222 12 11
bungalow 532 222 e
bungalow 538 222 s
bungalow 532 229 s
bungalow 539 228 e
place Condos 19 | C | 356 238 9 11
condo 356 238 s*
condo 356 242 s*
condo 356 246 s*
place Taman 47 | T | 368 237 17 12
terrace 368 237 e
terrace 373 238 s
terrace 373 244 s
place Food Court 21 | D | 387 238 12 11
hawker 387 238 s
mamak 387 245 s
mamak 395 239 e
place Condos 20 | C | 401 240 14 9
condo 401 240 s
condo 406 240 s*
condo 406 245 s*
place Taman 48 | T | 417 239 16 10
terrace 417 239 s
terrace 421 243 s
terrace 418 247 s
place Taman 49 | T | 435 237 12 11
terrace 435 237 s
terrace 435 242 s
terrace 435 246 s
place Condos 21 | C | 449 239 13 10
condo 449 239 s
condo 454 240 s
condo 459 239 s
place Bungalow Hill 3 | B | 471 240 19 9
bungalow 471 240 s
bungalow 478 240 s
bungalow 485 241 s
bungalow 475 245 s
place Golf Club 2 | Z | 493 238 14 11
golf 493 238 s
place Bungalow Hill 4 | B | 516 239 13 10
bungalow 516 239 s
bungalow 523 240 s
bungalow 517 245 s
bungalow 524 245 s
place Bungalow Hill 5 | B | 532 237 12 11
bungalow 532 237 e
bungalow 538 237 s
bungalow 532 244 s
bungalow 539 243 e
place Condos 22 | C | 354 253 9 11
condo 354 253 s*
condo 354 257 s*
condo 354 261 s*
place Condos 23 | C | 382 253 9 11
condo 382 253 s*
condo 382 257 s*
condo 382 261 s*
place Condos 24 | C | 392 255 14 9
condo 392 255 s
condo 397 255 s*
condo 397 260 s*
place Condos 25 | C | 407 253 13 10
condo 407 253 s
condo 412 254 s
condo 417 253 s
place Condos 26 | C | 424 253 9 11
condo 424 253 s*
condo 424 257 s*
condo 424 261 s*
place Condos 27 | C | 434 253 14 10
condo 434 253 e*
condo 439 254 e*
condo 444 253 e*
place Condos 28 | C | 449 255 14 9
condo 449 255 s
condo 454 255 s*
condo 454 260 s*
place Bungalow Hill 6 | B | 471 253 19 9
bungalow 471 253 s
bungalow 478 253 s
bungalow 485 254 s
bungalow 475 258 s
place Bungalow Hill 7 | B | 494 254 13 10
bungalow 494 254 s
bungalow 501 255 s
bungalow 495 260 s
bungalow 502 260 s
place Hill | m | 515 253 14 11
hill 515 253 s
place Bungalow Hill 8 | B | 532 253 12 11
bungalow 532 253 e
bungalow 538 253 s
bungalow 532 260 s
bungalow 539 259 e
place Worship Row 19 | J | 340 270 19 10
masjid 340 270 s
tokong 348 270 s
kuil 348 276 s
gereja 354 273 s
place Park 23 | P | 362 268 14 11
park 362 268 s
gym 371 270 s
place Condos 29 | C | 382 268 13 10
condo 382 268 s
condo 387 269 s
condo 392 268 s
place Condos 30 | C | 396 269 9 11
condo 396 269 s*
condo 396 273 s*
condo 396 277 s*
place Condos 31 | C | 428 270 14 10
condo 428 270 e*
condo 433 271 e*
condo 438 270 e*
place Condos 32 | C | 446 271 14 9
condo 446 271 s
condo 451 271 s*
condo 451 276 s*
place Bungalow Hill 9 | B | 471 271 19 9
bungalow 471 271 s
bungalow 478 271 s
bungalow 485 272 s
bungalow 475 276 s
place Bungalow Hill 10 | B | 494 270 13 10
bungalow 494 270 s
bungalow 501 271 s
bungalow 495 276 s
bungalow 502 276 s
place Hill 2 | m | 515 269 14 11
hill 515 269 s
place Hill 3 | m | 531 268 14 11
hill 531 268 s
place Hill 4 | m | 339 284 14 11
hill 339 284 s
place Hill 5 | m | 356 284 14 11
hill 356 284 s
place School and Clinic 26 | Q | 373 286 16 9
school 373 287 s*
hospital 382 286 s
place Hill 6 | m | 397 284 14 11
hill 397 284 s
place Condos 33 | C | 414 285 13 10
condo 414 285 s
condo 419 286 s
condo 424 285 s
place Bungalow Hill 11 | B | 429 284 12 11
bungalow 429 284 e
bungalow 435 284 s
bungalow 429 291 s
bungalow 436 290 e
place Bungalow Hill 12 | B | 443 286 19 9
bungalow 443 286 s
bungalow 450 286 s
bungalow 457 287 s
bungalow 447 291 s
place Bungalow Hill 13 | B | 473 285 13 10
bungalow 473 285 s
bungalow 480 286 s
bungalow 474 291 s
bungalow 481 291 s
place Hill 7 | m | 491 284 14 11
hill 491 284 s
place Hill 8 | m | 515 284 14 11
hill 515 284 s
place Bungalow Hill 14 | B | 532 284 12 11
bungalow 532 284 e
bungalow 538 284 s
bungalow 532 291 s
bungalow 539 290 e
place Hill 9 | m | 338 300 14 11
hill 338 300 s
place Hill 10 | m | 354 299 14 11
hill 354 299 s
place Bungalow Hill 15 | B | 374 302 19 9
bungalow 374 302 s
bungalow 381 302 s
bungalow 388 303 s
bungalow 378 307 s
place Hill 11 | m | 395 300 14 11
hill 395 300 s
place Hill 12 | m | 411 299 14 11
hill 411 299 s
place Hill 13 | m | 432 300 14 11
hill 432 300 s
place Hill 14 | m | 448 299 14 11
hill 448 299 s
place Bungalow Hill 16 | B | 473 299 13 10
bungalow 473 299 s
bungalow 480 300 s
bungalow 474 305 s
bungalow 481 305 s
place Hill 15 | m | 491 300 14 11
hill 491 300 s
place Hill 16 | m | 515 300 14 11
hill 515 300 s
place Bungalow Hill 17 | B | 532 299 12 11
bungalow 532 299 e
bungalow 538 299 s
bungalow 532 306 s
bungalow 539 305 e

# plots the town grows on, in the order they are built
grow 203 160 palm
grow 280 176 scrub
grow 203 223 forest
grow 260 112 palm
grow 258 223 scrub
grow 232 254 forest
grow 128 160 palm
grow 266 238 scrub
grow 218 269 forest
grow 263 81 palm
grow 164 112 scrub
grow 254 50 forest
grow 273 65 palm
grow 204 35 scrub
grow 140 96 forest
grow 107 207 palm
grow 261 300 scrub
grow 282 284 forest
grow 270 34 palm
grow 126 238 scrub
grow 382 143 forest
grow 307 65 palm
grow 162 50 scrub
grow 76 128 forest
grow 29 160 palm
grow 395 206 scrub
grow 369 96 forest
grow 364 253 palm
grow 59 97 scrub
grow 124 19 forest
grow 24 112 palm
grow 388 65 scrub
grow 491 160 forest
grow 406 268 palm
grow 64 50 scrub
grow 448 96 forest
grow 68 4 palm
grow 530 191 scrub
grow 515 207 forest
grow 477 80 palm
grow 532 127 scrub
grow 427 18 forest
grow 477 65 palm

# trees
palm 375.4 5.4
bush 359.4 6.4
bush 374.4 9.4
palm 357.4 11.4
palm 372.4 14.4
bush 355.4 15.4
bush 370.4 18.4
palm 353.4 20.4
palm 368.4 23.4
bush 351.4 24.4
bush 366.4 27.4
palm 348.4 29.4
bush 361.4 36.4
palm 343.4 38.4
palm 358.4 41.4
bush 341.4 42.4
bush 356.4 45.4
palm 339.4 47.4
palm 353.4 50.4
bush 336.4 51.4
bush 351.4 54.4
palm 334.4 56.4
palm 349.4 59.4
bush 332.4 60.4
bush 347.4 63.4
palm 330.4 65.4
palm 346.4 68.4
bush 329.4 69.4
bush 345.4 72.4
palm 344.4 77.4
bush 343.4 81.4
palm 344.4 86.4
bush 344.4 90.4
bush 329.4 96.4
bush 346.4 99.4
palm 331.4 101.4
palm 348.4 104.4
bush 332.4 105.4
bush 349.4 108.4
palm 334.4 110.4
palm 351.4 113.4
bush 336.4 114.4
bush 353.4 117.4
palm 338.4 119.4
palm 355.4 122.4
palm 342.4 128.4
palm 359.4 131.4
bush 344.4 132.4
bush 361.4 135.4
palm 345.4 137.4
palm 362.4 140.4
bush 347.4 141.4
bush 364.4 144.4
palm 348.4 146.4
palm 365.4 149.4
bush 349.4 150.4
bush 365.4 153.4
bush 365.4 162.4
palm 349.4 164.4
palm 365.4 167.4
bush 349.4 168.4
bush 364.4 171.4
palm 348.4 173.4
palm 364.4 176.4
bush 347.4 177.4
bush 363.4 180.4
palm 346.4 182.4
palm 362.4 185.4
bush 345.4 186.4
palm 344.4 191.4
palm 359.4 194.4
bush 343.4 195.4
bush 358.4 198.4
palm 341.4 200.4
palm 356.4 203.4
bush 339.4 204.4
bush 354.4 207.4
palm 338.4 209.4
palm 353.4 212.4
bush 336.4 213.4
bush 351.4 216.4
bush 333.4 222.4
bush 348.4 225.4
palm 331.4 227.4
palm 346.4 230.4
bush 330.4 231.4
bush 345.4 234.4
palm 328.4 236.4
palm 343.4 239.4
bush 327.4 240.4
bush 342.4 243.4
palm 325.4 245.4
palm 340.4 248.4
bush 324.4 249.4
bush 339.4 252.4
palm 322.4 254.4
palm 337.4 257.4
bush 320.4 258.4
bush 335.4 261.4
palm 318.4 263.4
bush 317.4 267.4
palm 315.4 272.4
palm 330.4 275.4
bush 313.4 276.4
bush 328.4 279.4
palm 326.4 284.4
bush 310.4 285.4
bush 325.4 288.4
palm 308.4 290.4
palm 323.4 293.4
bush 307.4 294.4
bush 322.4 297.4
palm 305.4 299.4
palm 320.4 302.4
bush 304.4 303.4
bush 319.4 306.4
palm 318.4 311.4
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
rain 481.3 1.4
palm 485.4 1.4
rain 489.5 1.6
rain 501.3 1.4
palm 505.4 1.4
rain 509.5 1.6
rain 521.3 1.4
palm 525.4 1.4
rain 529.5 1.6
rain 541.3 1.4
palm 545.4 1.4
rain 549.5 1.6
rain 3.5 4.5
palm 11.4 4.5
rain 19.3 4.3
rain 23.5 4.5
palm 31.4 4.5
rain 39.3 4.3
rain 43.5 4.5
rain 64.5 4.5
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
palm 171.4 4.5
rain 179.3 4.3
rain 183.5 4.5
palm 191.4 4.5
rain 199.3 4.3
rain 203.5 4.5
palm 211.4 4.5
rain 219.3 4.3
rain 239.3 4.3
rain 243.5 4.5
palm 251.4 4.5
rain 259.3 4.3
rain 263.5 4.5
palm 271.4 4.5
rain 279.3 4.3
rain 299.3 4.3
rain 303.5 4.5
palm 311.4 4.5
rain 319.3 4.3
rain 339.3 4.3
rain 343.5 4.5
palm 351.4 4.5
rain 379.3 4.3
rain 399.3 4.3
rain 439.3 4.3
rain 443.5 4.5
rain 463.5 4.5
rain 483.5 4.5
rain 544.5 4.5
rain 1.5 7.5
rain 5.3 7.3
rain 25.3 7.3
rain 41.5 7.5
rain 45.3 7.3
rain 65.3 7.3
rain 101.5 7.5
rain 105.3 7.3
rain 121.5 7.5
rain 141.5 7.5
rain 145.3 7.3
rain 161.5 7.5
rain 201.5 7.5
rain 221.5 7.5
rain 241.5 7.5
rain 245.3 7.3
rain 262.5 7.5
rain 301.5 7.5
rain 321.5 7.5
rain 341.5 7.5
rain 345.3 7.3
palm 353.4 7.5
rain 381.5 7.5
rain 441.5 7.5
rain 461.5 7.5
rain 481.5 7.5
rain 485.3 7.3
rain 526.3 7.3
rain 545.3 7.3
rain 3.3 10.4
rain 43.3 10.4
rain 64.3 10.4
rain 83.3 10.4
palm 99.4 10.5
rain 103.3 10.4
rain 123.3 10.4
palm 139.4 10.5
rain 143.3 10.4
rain 163.3 10.4
palm 179.4 10.5
rain 196.5 10.6
palm 199.4 10.5
rain 203.3 10.4
palm 219.4 10.5
rain 236.5 10.6
palm 239.4 10.5
rain 243.3 10.4
rain 263.3 10.4
palm 279.4 10.5
rain 295.5 10.6
palm 299.4 10.5
rain 303.3 10.4
palm 319.4 10.5
palm 339.4 10.5
rain 343.3 10.4
palm 379.4 10.5
palm 399.4 10.5
rain 435.5 10.6
palm 439.4 10.5
rain 443.3 10.4
rain 463.3 10.4
rain 483.3 10.4
rain 544.3 10.4
rain 351.3 16.4
palm 375.4 16.4
palm 1.4 19.4
rain 9.3 19.4
rain 13.5 19.6
palm 21.4 19.4
rain 29.3 19.4
rain 33.5 19.6
rain 49.3 19.4
rain 53.5 19.6
palm 61.4 19.4
rain 69.3 19.4
rain 73.5 19.6
palm 81.4 19.4
rain 89.3 19.4
rain 93.5 19.6
rain 109.3 19.4
rain 113.5 19.6
palm 121.4 19.4
palm 162.4 19.4
rain 169.3 19.4
rain 173.5 19.6
palm 202.4 19.4
rain 209.3 19.4
rain 213.5 19.6
rain 233.5 19.6
palm 241.4 19.4
rain 249.3 19.4
rain 253.5 19.6
palm 261.4 19.4
rain 269.3 19.4
rain 273.5 19.6
palm 281.4 19.4
rain 289.3 19.4
rain 293.5 19.6
palm 302.4 19.4
rain 309.3 19.4
rain 313.5 19.6
palm 321.4 19.4
rain 329.3 19.4
rain 333.5 19.6
rain 349.3 19.4
rain 373.5 19.6
palm 381.4 19.4
rain 389.3 19.4
rain 393.5 19.6
palm 401.4 19.4
rain 409.3 19.4
rain 413.5 19.6
palm 442.4 19.4
rain 449.3 19.4
rain 453.5 19.6
palm 461.4 19.4
rain 469.3 19.4
rain 473.5 19.6
palm 481.4 19.4
rain 489.3 19.4
rain 493.5 19.6
palm 501.4 19.4
rain 509.3 19.4
rain 513.5 19.6
palm 521.4 19.4
rain 529.3 19.4
rain 533.5 19.6
palm 541.4 19.4
rain 550.3 19.4
rain 11.5 22.6
rain 31.5 22.6
rain 51.5 22.6
rain 55.3 22.4
palm 63.4 22.4
rain 96.3 22.4
palm 163.4 22.4
rain 195.3 22.4
rain 275.3 22.4
rain 291.5 22.6
rain 295.3 22.4
palm 303.4 22.4
palm 323.4 22.4
rain 371.5 22.6
rain 375.3 22.4
palm 423.4 22.4
palm 443.4 22.4
rain 471.5 22.6
rain 475.3 22.4
rain 492.5 22.6
rain 495.3 22.4
rain 516.3 22.4
palm 543.4 22.4
rain 6.5 25.6
palm 9.4 25.4
palm 29.4 25.4
rain 33.3 25.4
palm 49.4 25.4
rain 53.3 25.4
rain 105.5 25.6
rain 145.5 25.6
rain 254.3 25.4
rain 305.5 25.6
rain 346.5 25.6
palm 369.4 26.4
rain 373.3 25.4
rain 425.5 25.6
palm 469.4 25.4
rain 473.3 25.4
rain 493.3 25.4
rain 545.5 25.6
palm 550.4 25.4
rain 1.3 31.4
rain 550.5 31.6
palm 11.4 34.4
rain 19.3 34.3
rain 23.5 34.5
palm 31.4 34.4
rain 39.3 34.3
rain 43.5 34.5
palm 51.4 34.4
rain 60.3 34.3
rain 63.5 34.5
palm 71.4 34.4
rain 79.3 34.3
rain 83.5 34.5
palm 91.4 34.4
rain 99.3 34.3
palm 111.4 34.4
rain 119.3 34.3
rain 123.5 34.5
palm 131.4 34.4
rain 139.3 34.3
rain 163.5 34.5
palm 171.4 34.4
rain 179.3 34.3
rain 219.3 34.3
rain 223.5 34.5
palm 231.4 34.4
rain 239.3 34.3
rain 243.5 34.5
palm 251.4 34.4
rain 259.3 34.3
rain 263.5 34.5
palm 291.4 34.4
rain 299.3 34.3
rain 303.5 34.5
palm 311.4 34.4
rain 319.3 34.3
palm 331.4 34.4
rain 339.3 34.3
rain 343.5 34.5
palm 371.4 34.4
rain 379.3 34.3
rain 383.5 34.5
palm 391.4 34.4
rain 423.5 34.5
rain 443.5 34.5
palm 451.4 34.4
rain 459.3 34.3
palm 471.4 34.4
rain 479.3 34.3
rain 483.5 34.5
palm 491.4 34.4
rain 499.3 34.3
rain 519.3 34.3
rain 523.5 34.5
palm 531.4 34.4
rain 539.3 34.3
rain 543.5 34.5
rain 1.5 37.5
rain 6.3 37.3
rain 22.5 37.5
palm 54.4 37.4
rain 61.5 37.5
rain 81.5 37.5
rain 105.3 37.3
rain 121.5 37.5
rain 145.3 37.3
rain 162.5 37.5
rain 202.5 37.5
palm 253.4 37.4
rain 305.3 37.3
rain 322.5 37.5
palm 333.4 37.4
palm 373.4 37.4
palm 393.4 37.4
palm 413.4 37.4
rain 425.3 37.3
rain 442.5 37.5
rain 461.5 37.5
palm 473.4 37.4
palm 493.4 37.4
rain 521.5 37.5
rain 541.5 37.5
rain 545.3 37.3
rain 23.3 40.3
palm 39.4 40.4
rain 55.5 40.5
palm 60.4 40.4
rain 63.3 40.3
palm 79.4 40.4
rain 96.5 40.5
palm 99.4 40.4
palm 140.4 40.4
rain 163.3 40.3
palm 179.4 40.4
rain 195.5 40.5
rain 335.5 40.5
rain 395.5 40.5
rain 415.5 40.5
rain 423.3 40.3
rain 443.3 40.3
rain 475.5 40.5
rain 495.5 40.5
palm 499.4 40.4
rain 516.5 40.5
palm 519.4 40.4
palm 539.4 40.4
rain 543.3 40.3
rain 331.3 46.3
palm 335.4 46.4
rain 359.5 46.5
palm 1.4 49.4
rain 9.3 50.3
rain 13.5 50.5
palm 21.4 50.4
rain 29.3 50.3
rain 33.5 50.5
rain 50.3 50.3
rain 53.5 50.5
palm 61.4 50.4
palm 81.4 50.4
rain 89.3 50.3
rain 93.5 50.5
palm 121.4 50.4
rain 129.3 50.3
rain 133.5 50.5
rain 153.5 50.5
palm 181.4 50.4
rain 189.3 50.3
rain 193.5 50.5
palm 202.4 50.4
rain 209.3 50.3
rain 213.5 50.5
palm 221.4 50.4
rain 229.3 50.3
rain 289.3 50.3
rain 293.5 50.5
palm 301.4 50.4
palm 322.4 50.4
rain 329.3 49.3
rain 333.5 49.5
palm 361.4 49.4
rain 369.3 49.3
rain 373.5 49.5
palm 381.4 49.4
rain 389.3 49.3
rain 393.5 49.5
palm 401.4 49.4
rain 409.3 49.3
rain 413.5 49.5
rain 429.3 49.3
rain 433.5 49.5
palm 441.4 49.4
rain 449.3 49.3
rain 453.5 49.5
palm 461.4 49.4
rain 469.3 49.3
rain 473.5 49.5
palm 481.4 49.4
rain 489.3 49.3
rain 493.5 49.5
palm 501.4 49.4
rain 509.3 49.3
rain 513.5 49.5
palm 521.4 49.4
rain 529.3 49.3
rain 533.5 49.5
palm 541.4 49.4
rain 550.3 49.3
rain 11.5 53.5
rain 31.5 53.5
rain 51.5 53.5
rain 55.3 53.3
rain 135.3 53.3
rain 152.5 53.5
rain 196.3 52.3
rain 252.5 52.5
rain 331.5 52.5
rain 356.3 52.3
palm 384.4 52.4
palm 423.4 52.4
palm 443.4 52.4
rain 471.5 52.5
rain 491.5 52.5
rain 495.3 52.3
palm 523.4 52.4
palm 543.4 52.4
rain 6.5 55.5
palm 9.4 56.4
palm 29.4 56.4
rain 33.3 56.3
palm 50.4 56.4
rain 53.3 56.3
rain 105.5 55.5
rain 134.3 56.3
rain 153.3 56.3
rain 194.3 55.3
palm 289.4 55.4
rain 305.5 55.5
palm 329.4 55.4
rain 354.3 55.3
palm 469.4 55.4
rain 473.3 55.3
rain 545.5 55.5
palm 550.4 55.4
rain 1.3 61.3
rain 329.5 61.5
rain 350.5 62.5
rain 361.3 61.3
rain 550.5 61.5
palm 11.4 65.5
rain 19.3 65.3
rain 23.5 65.5
palm 51.4 65.5
rain 59.3 65.3
rain 63.5 65.5
rain 99.3 65.3
rain 123.5 65.5
rain 140.3 65.3
rain 163.5 65.5
palm 171.4 65.5
rain 179.3 65.3
rain 203.5 65.5
palm 211.4 65.5
rain 219.3 65.3
rain 223.5 65.5
palm 231.4 65.5
palm 271.4 65.5
palm 351.4 65.5
rain 359.3 64.3
rain 403.5 65.5
palm 431.4 65.5
rain 439.3 65.3
rain 443.5 65.5
palm 471.4 65.5
palm 492.4 65.5
rain 499.3 65.3
rain 519.3 65.3
rain 523.5 65.5
palm 531.4 65.5
rain 539.3 65.3
rain 543.5 65.5
rain 1.5 67.5
rain 6.3 67.3
rain 41.5 67.5
palm 54.4 67.5
rain 65.3 68.3
rain 82.5 67.5
rain 105.3 67.3
rain 145.3 67.3
rain 161.5 68.5
palm 174.4 67.5
rain 202.5 68.5
rain 206.3 67.3
rain 221.5 68.5
rain 226.3 67.3
rain 265.3 67.3
rain 305.3 67.3
rain 322.5 67.5
palm 354.4 67.5
rain 361.5 67.5
rain 385.3 67.3
rain 445.3 68.3
rain 462.5 67.5
palm 474.4 67.5
palm 493.4 68.5
rain 521.5 68.5
rain 541.5 68.5
rain 545.3 68.3
rain 23.3 70.3
rain 64.3 71.3
palm 99.4 70.5
rain 123.3 70.3
palm 140.4 70.5
palm 159.4 71.5
palm 179.4 70.5
rain 196.5 70.5
rain 203.3 71.3
palm 219.4 71.5
rain 224.3 70.3
rain 355.5 70.5
palm 359.4 70.5
rain 403.3 70.3
rain 475.5 70.5
rain 496.5 70.5
palm 499.4 70.5
rain 516.5 70.5
palm 519.4 71.5
palm 539.4 71.5
rain 543.3 71.3
rain 99.5 76.5
rain 140.5 76.5
palm 155.4 76.5
rain 159.5 76.5
rain 179.5 76.5
palm 196.4 76.5
rain 231.3 76.3
rain 271.3 76.3
rain 351.3 76.3
palm 355.4 76.5
rain 359.5 76.5
palm 1.4 79.5
rain 349.3 79.3
rain 353.5 79.5
palm 361.4 79.5
palm 401.4 80.5
rain 409.3 80.3
rain 413.5 80.5
palm 421.4 80.5
rain 429.3 80.3
rain 469.3 80.3
rain 473.5 80.5
rain 493.5 80.5
palm 521.4 80.5
palm 541.4 80.5
rain 550.3 79.3
rain 31.5 82.5
rain 35.3 82.3
rain 52.5 82.5
rain 55.3 82.3
rain 111.5 82.5
palm 123.4 82.5
rain 151.5 82.5
rain 155.3 82.3
palm 163.4 82.5
rain 196.3 82.3
palm 203.4 82.5
palm 243.4 82.5
palm 283.4 82.5
palm 303.4 82.5
rain 311.5 82.5
rain 351.5 82.5
rain 355.3 82.3
palm 384.4 82.5
palm 404.4 82.5
palm 424.4 82.5
rain 471.5 83.5
rain 475.3 83.3
rain 492.5 83.5
rain 496.3 82.3
rain 516.3 82.3
palm 544.4 82.5
rain 6.5 85.5
palm 9.4 85.5
rain 33.3 85.3
rain 53.3 85.3
rain 105.5 85.5
rain 145.5 85.5
rain 185.5 86.5
palm 189.4 86.5
rain 193.3 86.3
rain 305.5 85.5
palm 349.4 85.5
rain 353.3 85.3
rain 405.5 85.5
rain 425.5 85.5
palm 429.4 85.5
rain 446.5 85.5
palm 469.4 86.5
rain 473.3 86.3
rain 493.3 86.3
rain 545.5 85.5
palm 550.4 85.5
rain 1.3 91.3
palm 6.4 91.5
rain 9.5 91.5
palm 26.4 91.5
rain 29.5 91.5
rain 61.3 91.3
rain 81.3 91.3
palm 105.4 91.5
rain 109.5 91.5
rain 122.3 91.3
palm 145.4 91.5
rain 162.3 91.3
rain 181.3 91.3
rain 202.3 91.3
rain 242.3 91.3
rain 261.3 91.3
palm 305.4 91.5
rain 321.3 91.3
rain 349.5 91.5
rain 361.3 91.3
rain 401.3 91.3
rain 429.5 91.5
palm 446.4 91.5
rain 469.5 91.5
rain 521.3 91.3
rain 541.3 91.3
palm 545.4 91.5
rain 550.5 91.5
rain 1.5 97.5
rain 6.3 97.3
palm 13.4 97.5
rain 21.5 97.5
rain 25.3 97.3
palm 33.4 97.5
rain 45.3 97.3
palm 53.4 97.5
rain 81.5 97.5
rain 85.3 97.3
rain 105.3 97.3
rain 125.3 97.3
rain 161.5 97.5
rain 221.5 97.5
palm 233.4 97.5
palm 273.4 97.5
rain 301.5 97.5
rain 305.3 97.3
rain 321.5 97.5
palm 353.4 97.5
rain 361.5 97.5
palm 393.4 97.5
rain 401.5 97.5
rain 405.3 97.3
rain 505.3 97.3
palm 513.4 97.5
rain 545.3 97.3
rain 15.5 100.5
palm 19.4 100.5
rain 23.3 100.3
rain 123.3 100.3
rain 155.5 100.5
palm 160.4 100.5
palm 179.4 100.5
rain 196.5 100.5
rain 216.5 100.5
palm 219.4 100.5
rain 235.5 100.5
rain 244.3 100.3
rain 283.3 100.3
palm 299.4 100.5
rain 355.5 100.5
palm 359.4 100.5
palm 420.4 100.5
rain 544.3 100.3
palm 155.4 106.5
rain 160.5 106.5
rain 179.5 106.5
rain 191.3 106.3
palm 195.4 106.5
rain 299.5 106.5
palm 315.4 106.5
rain 320.5 106.5
rain 352.3 106.3
palm 355.4 106.5
rain 359.5 106.5
rain 391.3 106.3
palm 395.4 106.5
rain 399.5 106.5
rain 420.5 106.5
palm 435.4 106.5
rain 511.3 106.3
rain 531.3 106.3
palm 1.4 109.5
rain 329.3 109.3
rain 353.5 109.5
palm 361.4 109.5
rain 550.3 109.3
palm 43.4 112.5
rain 51.5 112.5
rain 55.3 112.3
palm 63.4 112.5
rain 71.5 112.5
rain 75.3 112.3
palm 83.4 112.5
rain 91.5 112.5
rain 95.3 112.3
palm 143.4 112.5
rain 155.3 112.3
palm 183.4 112.5
rain 196.3 112.3
palm 203.4 112.5
rain 211.5 112.5
rain 215.3 112.3
palm 223.4 112.5
rain 275.3 112.3
palm 283.4 112.5
rain 291.5 112.5
rain 331.5 112.5
rain 355.3 112.3
rain 371.5 112.5
palm 383.4 112.5
palm 423.4 112.5
rain 431.5 112.5
rain 471.5 112.5
rain 475.3 112.3
palm 483.4 112.5
rain 491.5 112.5
rain 495.3 112.3
palm 503.4 112.5
rain 511.5 112.5
rain 6.5 115.5
rain 45.5 115.5
palm 49.4 115.5
palm 69.4 115.5
rain 73.3 115.3
rain 85.5 115.5
palm 89.4 115.5
rain 93.3 115.3
rain 105.5 115.5
rain 145.5 115.5
rain 205.5 115.5
palm 209.4 115.5
palm 329.4 115.5
rain 333.3 115.3
palm 369.4 115.5
rain 373.3 115.3
rain 385.5 115.5
palm 409.4 115.5
rain 425.5 115.5
rain 445.5 115.5
palm 469.4 115.5
rain 486.5 115.5
rain 505.5 115.5
palm 550.4 115.5
rain 1.3 121.3
palm 6.4 121.5
rain 21.3 121.3
palm 45.4 122.5
rain 50.5 122.5
palm 105.4 121.5
rain 121.3 121.3
palm 125.4 121.5
rain 129.5 121.5
rain 161.3 121.3
rain 202.3 121.3
rain 329.5 121.5
rain 361.3 121.3
rain 409.5 121.5
rain 421.3 121.3
palm 425.4 121.5
rain 441.3 121.3
palm 445.4 122.5
rain 461.3 121.3
rain 469.5 121.5
palm 486.4 121.5
palm 505.4 121.5
rain 550.5 121.5
rain 1.5 127.5
rain 6.3 127.3
palm 13.4 127.5
rain 21.5 127.5
rain 25.3 127.3
palm 33.4 127.5
rain 41.5 127.5
rain 45.3 127.3
palm 53.4 127.5
rain 61.5 127.5
rain 65.3 127.3
palm 73.4 127.5
rain 105.3 127.3
palm 113.4 127.5
rain 121.5 127.5
rain 125.3 127.3
palm 133.4 127.5
rain 141.5 127.5
rain 145.3 127.3
rain 165.3 127.3
palm 173.4 127.5
rain 181.5 127.5
rain 202.5 127.5
rain 205.3 127.3
palm 213.4 127.5
rain 281.5 127.5
rain 285.3 127.3
rain 306.3 127.3
palm 313.4 127.5
palm 333.4 127.5
rain 361.5 127.5
rain 365.3 127.3
palm 373.4 127.5
palm 393.4 127.5
palm 413.4 127.5
rain 421.5 127.5
rain 425.3 127.3
palm 433.4 127.5
rain 485.3 127.3
palm 493.4 127.5
rain 501.5 127.5
rain 505.3 127.3
rain 526.3 127.3
rain 35.5 130.6
palm 39.4 130.5
rain 43.3 130.4
rain 55.5 130.6
palm 59.4 130.5
rain 63.3 130.4
rain 123.3 130.4
rain 156.5 130.6
rain 163.3 130.4
rain 175.5 130.6
palm 179.4 130.5
rain 215.5 130.6
palm 219.4 130.5
rain 236.5 130.6
rain 316.5 130.6
rain 335.5 130.6
palm 339.4 130.5
rain 363.3 130.4
rain 375.5 130.6
palm 380.4 130.5
palm 399.4 130.5
rain 415.5 130.6
palm 419.4 130.5
rain 423.3 130.4
rain 435.5 130.6
rain 495.5 130.6
palm 499.4 130.5
rain 503.3 130.4
rain 191.3 136.4
palm 195.4 136.5
rain 220.5 136.6
palm 236.4 136.5
rain 252.3 137.4
rain 259.5 137.6
rain 271.3 136.4
rain 320.5 137.6
rain 331.3 136.4
palm 335.4 136.5
rain 339.5 136.6
rain 371.3 136.4
palm 375.4 136.5
rain 380.5 136.6
rain 391.3 137.4
palm 395.4 136.5
rain 412.3 136.4
palm 435.4 136.5
rain 459.5 136.6
palm 1.4 139.5
rain 329.3 139.4
rain 333.5 139.6
palm 341.4 139.5
rain 369.3 139.4
rain 373.5 139.6
rain 550.3 139.4
palm 3.4 143.5
rain 11.5 143.6
palm 23.4 143.5
rain 31.5 143.6
rain 35.3 143.4
palm 43.4 143.5
rain 51.5 143.6
rain 55.3 143.4
palm 63.4 143.5
rain 71.5 143.6
rain 75.3 143.4
palm 83.4 143.5
rain 132.5 143.6
palm 143.4 143.5
palm 163.4 143.5
rain 171.5 143.6
rain 175.3 143.4
palm 183.4 143.5
rain 191.5 143.6
rain 195.3 143.4
rain 215.3 143.4
rain 251.5 143.6
rain 331.5 142.6
rain 335.3 142.4
palm 343.4 142.5
rain 371.5 142.6
rain 375.3 142.4
rain 411.5 142.6
rain 415.3 142.4
palm 423.4 142.5
palm 443.4 142.5
rain 451.5 142.6
rain 455.3 142.4
rain 471.5 142.6
rain 491.5 142.6
rain 495.3 142.4
palm 503.4 142.5
rain 511.5 142.6
rain 515.3 142.4
palm 523.4 142.5
rain 531.5 142.6
rain 6.5 145.6
rain 14.3 145.4
rain 66.5 145.6
palm 69.4 146.5
rain 73.3 146.4
rain 105.5 145.6
rain 153.3 145.4
rain 173.3 146.4
rain 246.5 145.6
palm 329.4 145.5
rain 333.3 145.4
rain 345.5 145.6
palm 369.4 145.5
rain 373.3 145.4
palm 429.4 145.5
rain 445.5 145.6
palm 469.4 145.5
rain 473.3 146.4
rain 486.5 145.6
rain 505.5 145.6
rain 513.3 145.4
rain 525.5 145.6
palm 529.4 145.5
rain 533.3 145.4
palm 550.4 145.5
rain 1.3 151.4
rain 41.3 151.4
rain 61.3 151.4
palm 105.4 151.5
rain 162.3 152.4
rain 169.5 152.6
palm 245.4 151.5
rain 310.5 151.6
rain 321.3 151.4
rain 329.5 151.6
rain 341.3 151.4
palm 345.4 151.5
rain 369.5 151.6
rain 429.5 151.6
rain 441.3 152.4
palm 445.4 151.5
rain 461.3 151.4
rain 469.5 151.6
palm 486.4 151.5
palm 505.4 151.5
rain 550.5 151.6
rain 15.5 160.6
palm 19.4 160.5
rain 23.3 160.4
palm 79.4 160.5
rain 83.3 160.4
palm 99.4 160.5
rain 143.3 160.4
rain 155.5 160.6
palm 159.4 160.5
rain 175.5 160.6
palm 179.4 160.5
rain 183.3 160.4
rain 195.5 160.6
palm 219.4 160.5
rain 223.3 160.4
rain 255.5 160.6
palm 259.4 160.5
palm 279.4 160.5
rain 283.3 160.4
rain 304.3 160.4
rain 315.5 160.6
palm 319.4 160.5
rain 335.5 160.6
palm 339.4 160.5
rain 343.3 160.4
rain 375.5 160.6
rain 415.5 160.6
rain 424.3 160.4
rain 435.5 160.6
palm 439.4 160.5
rain 443.3 160.4
rain 484.3 160.4
palm 519.4 160.5
rain 523.3 160.4
rain 535.5 160.6
palm 539.4 160.5
rain 543.3 160.4
rain 99.5 166.6
rain 151.3 167.4
palm 155.4 167.5
palm 196.4 166.5
rain 291.3 166.4
rain 331.3 166.4
palm 335.4 166.5
rain 339.5 166.6
rain 371.3 166.4
palm 375.4 166.5
rain 380.5 167.6
palm 395.4 167.5
palm 415.4 166.5
rain 431.3 166.4
rain 471.3 166.4
rain 511.3 166.4
palm 1.4 169.5
rain 49.3 169.4
palm 82.4 170.5
rain 113.5 170.6
palm 121.4 170.5
rain 289.3 169.4
rain 329.3 169.4
rain 333.5 169.6
palm 341.4 169.5
rain 369.3 169.4
rain 373.5 169.6
palm 381.4 170.5
rain 393.5 170.6
palm 401.4 169.5
rain 409.3 169.4
rain 429.3 169.4
palm 461.4 170.5
rain 469.3 169.4
rain 489.3 169.4
rain 513.5 170.6
palm 521.4 170.5
rain 529.3 169.4
rain 550.3 169.4
rain 331.5 172.6
rain 335.3 172.4
palm 343.4 172.5
rain 371.5 172.6
rain 375.3 172.4
rain 6.5 176.6
rain 45.5 176.6
palm 49.4 176.5
rain 53.3 176.4
palm 69.4 176.5
rain 105.5 176.6
palm 109.4 176.5
rain 113.3 176.4
palm 129.4 176.5
rain 133.3 176.4
rain 145.5 176.6
palm 149.4 176.5
rain 153.3 176.4
rain 185.5 176.6
palm 229.4 176.5
rain 233.3 176.4
palm 249.4 176.5
rain 253.3 176.4
palm 329.4 175.5
rain 333.3 175.4
palm 369.4 175.5
rain 373.3 175.4
rain 426.5 175.6
palm 429.4 175.5
rain 433.3 175.4
rain 445.5 175.6
palm 469.4 175.5
rain 473.3 175.4
rain 505.5 175.6
palm 509.4 175.5
rain 513.3 175.4
rain 533.3 175.4
rain 545.5 175.6
palm 550.4 175.5
rain 1.3 181.4
palm 6.4 181.5
rain 22.3 181.4
rain 41.3 181.4
rain 61.3 181.4
rain 69.5 181.6
rain 209.5 182.6
rain 241.3 182.4
palm 245.4 182.5
palm 265.4 182.5
rain 269.5 182.6
rain 329.5 181.6
rain 341.3 181.4
palm 366.4 181.5
rain 369.5 181.6
rain 462.3 181.4
rain 550.5 181.6
rain 23.5 184.6
palm 32.4 184.5
rain 84.5 184.6
rain 99.3 184.4
rain 179.3 185.4
palm 331.4 184.5
rain 339.3 184.4
palm 371.4 184.5
rain 380.3 184.4
rain 400.3 185.4
palm 451.4 185.5
rain 459.3 185.4
rain 1.5 187.6
palm 59.4 191.5
rain 63.3 191.4
rain 75.5 191.6
palm 79.4 191.5
rain 96.5 191.6
palm 99.4 191.5
rain 155.5 191.6
palm 159.4 191.5
rain 163.3 191.4
rain 175.5 191.6
palm 179.4 191.5
rain 183.3 191.4
rain 195.5 191.6
rain 203.3 191.4
palm 219.4 191.5
rain 223.3 191.4
rain 235.5 191.6
palm 239.4 191.5
rain 243.3 191.4
rain 263.3 191.4
palm 279.4 191.5
rain 295.5 191.6
palm 299.4 191.5
rain 303.3 191.4
rain 335.5 191.6
palm 339.4 191.5
palm 360.4 191.5
rain 363.3 191.4
rain 375.5 191.6
palm 380.4 191.5
rain 415.5 191.6
rain 475.5 191.6
palm 479.4 191.5
rain 483.3 191.4
palm 500.4 191.5
rain 503.3 191.4
rain 12.3 196.4
palm 15.4 196.5
rain 19.5 196.6
rain 31.3 196.4
palm 35.4 196.5
rain 39.5 196.6
rain 72.3 196.4
rain 79.5 196.6
rain 212.3 196.4
rain 331.3 196.4
palm 335.4 196.5
rain 339.5 196.6
rain 371.3 196.4
palm 375.4 196.5
rain 380.5 196.6
rain 411.3 197.4
rain 432.3 196.4
rain 511.3 196.4
palm 1.4 199.5
palm 41.4 199.5
palm 61.4 200.5
palm 82.4 199.5
palm 122.4 199.5
rain 130.3 199.4
rain 133.5 199.6
rain 153.5 199.6
palm 181.4 199.5
rain 293.5 199.6
rain 329.3 199.4
rain 333.5 199.6
palm 361.4 199.5
rain 369.3 199.4
rain 373.5 199.6
palm 381.4 199.5
rain 393.5 199.6
rain 469.3 199.4
palm 501.4 199.5
rain 509.3 199.4
rain 550.3 199.4
rain 11.5 202.6
rain 15.3 202.4
palm 23.4 202.5
palm 83.4 202.5
rain 92.5 202.6
rain 95.3 202.4
rain 131.5 202.6
rain 135.3 202.4
rain 155.3 202.4
rain 175.3 202.4
rain 196.3 202.4
rain 216.3 202.4
palm 244.4 202.5
palm 263.4 202.5
palm 283.4 202.5
rain 292.5 202.6
rain 311.5 202.6
rain 331.5 202.6
rain 335.3 202.4
palm 363.4 202.5
rain 371.5 202.6
rain 375.3 202.4
palm 329.4 205.5
rain 333.3 205.4
rain 365.5 205.6
palm 369.4 205.5
rain 373.3 205.4
palm 469.4 206.5
rain 473.3 206.4
rain 485.5 206.6
palm 489.4 206.5
rain 493.3 206.4
rain 513.3 206.4
palm 550.4 205.5
rain 1.3 211.4
palm 6.4 211.5
rain 9.5 211.6
palm 46.4 211.5
rain 61.3 211.4
rain 81.3 211.4
palm 85.4 211.5
palm 105.4 211.5
rain 122.3 211.4
palm 125.4 212.5
rain 129.5 212.6
rain 141.3 211.4
palm 185.4 211.5
palm 225.4 212.5
rain 229.5 212.6
rain 321.3 211.4
palm 325.4 211.5
rain 329.5 211.6
rain 361.3 211.4
palm 365.4 211.5
rain 369.5 211.6
rain 550.5 211.6
rain 24.5 214.6
palm 31.4 214.5
rain 140.3 214.4
rain 159.3 214.4
rain 319.3 214.4
rain 323.5 214.6
palm 331.4 214.5
rain 359.3 214.4
rain 363.5 214.6
palm 371.4 214.5
palm 471.4 215.5
palm 491.4 215.5
palm 512.4 214.5
rain 1.5 217.6
rain 6.3 217.4
rain 21.5 217.6
rain 25.3 217.4
palm 33.4 217.5
rain 41.5 217.6
rain 46.3 217.4
rain 61.5 217.6
rain 105.3 217.4
rain 141.5 217.6
palm 213.4 217.5
palm 253.4 217.5
rain 302.5 217.6
rain 305.3 217.4
rain 321.5 217.6
rain 325.3 217.4
palm 333.4 217.5
palm 354.4 217.5
rain 361.5 217.6
rain 365.3 217.4
palm 373.4 217.5
rain 441.5 217.6
palm 474.4 217.5
palm 494.4 217.5
rain 501.5 217.6
rain 505.3 217.4
palm 513.4 217.5
rain 11.3 226.4
rain 31.3 227.4
palm 35.4 227.5
rain 39.5 227.6
rain 80.5 226.6
palm 96.4 226.5
rain 99.5 226.6
rain 111.3 226.4
rain 120.5 226.6
rain 131.3 226.4
rain 140.5 226.6
palm 156.4 226.5
rain 159.5 226.6
rain 171.3 226.4
palm 175.4 226.5
rain 179.5 226.6
palm 196.4 226.5
palm 235.4 226.5
rain 251.3 226.4
palm 255.4 226.5
palm 295.4 227.5
palm 315.4 226.5
rain 319.5 226.6
palm 355.4 226.5
rain 371.3 226.4
rain 411.3 226.4
palm 415.4 226.5
rain 431.3 226.4
rain 480.5 226.6
palm 496.4 226.5
rain 499.5 226.6
palm 1.4 229.5
rain 9.3 229.4
rain 13.5 229.6
palm 21.4 229.5
rain 29.3 230.4
rain 74.5 229.6
palm 81.4 229.5
rain 89.3 229.4
palm 141.4 229.5
palm 161.4 229.5
rain 173.5 229.6
rain 229.3 229.4
palm 241.4 230.5
rain 273.5 229.6
rain 309.3 229.4
palm 321.4 229.5
rain 349.3 229.4
rain 354.5 229.6
rain 393.5 229.6
rain 410.3 229.4
rain 513.5 229.6
rain 530.3 229.4
rain 550.3 229.4
palm 43.4 233.5
palm 63.4 232.5
rain 72.5 233.6
rain 75.3 232.4
rain 135.3 232.4
rain 156.3 232.4
rain 191.5 232.6
rain 195.3 232.4
rain 235.3 232.4
palm 244.4 232.5
rain 251.5 232.6
rain 255.3 232.4
rain 295.3 232.4
palm 304.4 232.5
rain 315.3 232.4
palm 323.4 232.5
rain 355.3 232.4
rain 371.5 232.6
palm 403.4 232.5
rain 431.5 232.6
rain 515.3 232.4
palm 544.4 232.5
rain 325.5 235.6
palm 349.4 235.5
palm 550.4 235.5
rain 1.3 241.4
palm 6.4 241.5
palm 25.4 241.5
palm 45.4 241.5
rain 50.5 241.6
palm 105.4 241.5
rain 109.5 242.6
rain 121.3 241.4
rain 141.3 241.4
rain 161.3 241.4
rain 181.3 241.4
palm 185.4 241.5
rain 202.3 241.4
palm 205.4 241.5
rain 209.5 241.6
rain 221.3 241.4
palm 225.4 241.5
rain 229.5 241.6
rain 250.5 241.6
rain 321.3 241.4
palm 346.4 241.5
rain 349.5 241.6
palm 366.4 241.5
rain 381.3 241.4
palm 385.4 241.5
rain 430.5 241.6
rain 469.5 241.6
rain 529.5 241.6
palm 545.4 241.5
rain 550.5 241.6
palm 12.4 244.5
rain 23.5 244.6
palm 31.4 244.5
palm 51.4 244.5
rain 83.5 244.6
palm 91.4 244.5
rain 99.3 244.4
rain 124.5 244.6
rain 143.5 244.6
palm 151.4 244.5
rain 179.3 244.4
rain 259.3 245.4
rain 263.5 245.6
rain 319.3 244.4
palm 371.4 245.5
rain 399.3 245.4
rain 419.3 244.4
rain 483.5 245.6
palm 491.4 244.5
rain 1.5 247.6
rain 6.3 247.4
rain 25.3 247.4
rain 41.5 247.6
rain 45.3 247.4
rain 62.5 247.6
rain 105.3 247.4
rain 121.5 247.6
rain 141.5 247.6
rain 161.5 247.6
palm 173.4 248.5
rain 202.5 247.6
rain 205.3 247.4
rain 225.3 247.4
rain 261.5 248.6
rain 305.3 248.4
rain 321.5 247.6
rain 345.3 247.4
palm 354.4 247.5
rain 366.3 247.4
palm 374.4 247.5
rain 381.5 247.6
rain 385.3 247.4
palm 393.4 247.5
palm 433.4 247.5
palm 473.4 247.5
rain 481.5 248.6
rain 486.3 247.4
palm 513.4 247.5
rain 545.3 247.4
rain 315.5 250.6
palm 319.4 250.5
rain 343.3 250.4
rain 11.3 256.4
palm 15.4 256.4
rain 19.5 256.6
palm 56.4 256.4
rain 79.5 256.6
palm 95.4 256.4
rain 99.5 256.6
rain 111.3 256.4
rain 131.3 256.4
palm 135.4 256.4
rain 140.5 256.6
rain 151.3 257.4
palm 155.4 256.4
rain 179.5 256.6
palm 215.4 256.4
rain 219.5 256.6
rain 311.3 256.4
palm 315.4 256.4
rain 340.5 256.6
rain 491.3 256.4
palm 1.4 259.4
rain 29.3 259.4
rain 50.3 259.4
rain 73.5 260.6
rain 109.3 259.4
palm 122.4 259.4
rain 129.3 259.4
rain 133.5 259.6
palm 161.4 259.4
palm 202.4 259.4
palm 302.4 259.4
rain 309.3 259.4
rain 313.5 259.6
palm 341.4 259.4
rain 349.3 259.4
rain 469.3 259.4
rain 473.5 259.6
palm 481.4 259.4
rain 489.3 259.4
rain 493.5 259.6
rain 513.5 259.6
rain 530.3 259.4
rain 550.3 259.4
palm 44.4 262.4
rain 135.3 262.4
palm 143.4 263.4
rain 151.5 263.6
rain 155.3 262.4
rain 216.3 262.4
palm 264.4 262.4
rain 275.3 262.4
palm 303.4 262.4
rain 311.5 262.6
rain 315.3 262.4
palm 343.4 262.4
rain 435.3 263.4
palm 443.4 263.4
rain 471.5 262.6
palm 483.4 262.4
rain 491.5 262.6
palm 544.4 263.4
rain 305.5 265.6
palm 309.4 265.4
rain 313.3 265.4
palm 550.4 265.4
rain 1.3 271.4
palm 6.4 271.4
palm 25.4 271.4
rain 42.3 271.4
palm 45.4 271.4
palm 65.4 271.4
rain 69.5 271.6
rain 81.3 271.4
palm 125.4 272.4
rain 142.3 271.4
palm 145.4 271.4
rain 149.5 271.6
rain 161.3 271.4
palm 165.4 271.4
rain 169.5 271.6
rain 181.3 272.4
rain 202.3 271.4
palm 205.4 271.4
rain 209.5 271.6
rain 241.3 271.4
palm 245.4 271.4
rain 249.5 271.6
rain 261.3 271.4
rain 281.3 271.4
rain 302.3 271.4
palm 305.4 271.4
rain 309.5 271.6
palm 425.4 271.4
rain 442.3 271.4
rain 461.3 271.4
rain 469.5 271.6
rain 550.5 271.6
palm 12.4 274.4
rain 19.3 274.4
palm 31.4 274.4
rain 43.5 274.6
palm 51.4 274.4
rain 83.5 274.6
rain 99.3 275.4
rain 143.5 274.6
rain 159.3 274.4
rain 163.5 274.6
rain 180.3 275.4
rain 183.5 275.6
rain 303.5 274.6
rain 360.3 274.4
rain 424.5 274.6
rain 443.5 274.6
palm 491.4 274.4
rain 1.5 277.6
rain 6.3 277.4
palm 13.4 277.4
rain 26.3 277.4
palm 73.4 278.4
rain 82.5 278.6
rain 241.5 278.6
rain 261.5 277.6
rain 282.5 277.6
rain 302.5 277.6
rain 305.3 277.4
palm 354.4 278.4
palm 373.4 278.4
rain 385.3 278.4
rain 425.3 277.4
rain 442.5 277.6
rain 461.5 277.6
palm 473.4 277.4
rain 481.5 277.6
rain 485.3 278.4
palm 493.4 277.4
palm 513.4 277.4
rain 51.3 286.4
rain 71.3 286.4
palm 75.4 286.4
rain 79.5 286.6
rain 91.3 286.4
palm 95.4 286.4
rain 99.5 286.6
palm 116.4 286.4
palm 155.4 286.4
rain 171.3 286.4
palm 175.4 286.4
rain 179.5 286.6
rain 191.3 286.4
palm 195.4 286.4
rain 220.5 286.6
rain 251.3 286.4
palm 255.4 286.4
rain 331.3 286.4
rain 371.3 286.4
palm 395.4 286.4
rain 412.3 286.4
rain 471.3 286.4
palm 1.4 289.4
rain 9.3 290.4
rain 13.5 290.6
palm 22.4 290.4
rain 50.3 289.4
rain 53.5 289.6
rain 73.5 289.6
rain 129.3 290.4
palm 161.4 289.4
rain 169.3 289.4
palm 202.4 289.4
palm 221.4 289.4
palm 241.4 289.4
rain 249.3 289.4
palm 302.4 289.4
rain 329.3 289.4
rain 354.5 289.6
rain 390.3 289.4
rain 434.5 289.6
palm 441.4 289.4
rain 469.3 289.4
rain 489.3 289.4
rain 513.5 289.6
rain 530.3 289.4
rain 550.3 289.4
palm 23.4 293.4
rain 31.5 292.6
palm 43.4 292.4
rain 51.5 292.6
rain 71.5 292.6
rain 95.3 292.4
rain 132.5 292.6
rain 135.3 292.4
rain 155.3 292.4
rain 171.5 293.6
rain 192.5 293.6
rain 195.3 293.4
palm 203.4 292.4
palm 223.4 292.4
palm 243.4 292.4
rain 275.3 293.4
palm 303.4 292.4
rain 331.5 292.6
rain 371.5 292.6
rain 395.3 292.4
rain 412.5 292.6
palm 443.4 292.4
rain 455.3 292.4
rain 471.5 292.6
rain 6.5 295.6
rain 26.5 295.6
palm 29.4 295.4
rain 33.3 295.4
rain 45.5 295.6
palm 50.4 295.4
rain 53.3 295.4
rain 65.5 295.6
rain 73.3 295.4
rain 85.5 295.6
rain 93.3 295.4
palm 129.4 295.4
rain 133.3 295.4
rain 174.3 295.4
rain 205.5 295.6
palm 249.4 295.4
rain 265.5 295.6
rain 326.5 295.6
palm 329.4 295.4
palm 550.4 295.4
rain 1.3 301.4
palm 6.4 301.4
palm 26.4 301.4
palm 45.4 301.4
palm 65.4 301.4
rain 69.5 301.6
rain 81.3 301.4
palm 105.4 301.4
rain 121.3 301.4
rain 129.5 301.6
rain 149.5 301.6
rain 161.3 301.4
palm 165.4 301.4
rain 169.5 301.6
rain 190.5 301.6
rain 202.3 301.4
palm 205.4 301.4
rain 209.5 301.6
rain 221.3 301.4
palm 225.4 301.4
rain 241.3 301.4
palm 245.4 301.4
rain 249.5 301.6
rain 281.3 301.4
palm 285.4 301.4
rain 289.5 301.6
palm 325.4 301.4
rain 329.5 301.6
rain 389.5 301.6
rain 430.5 301.6
rain 469.5 301.6
palm 486.4 301.4
rain 489.5 301.6
palm 506.4 301.4
rain 530.5 301.6
palm 545.4 301.4
rain 550.5 301.6
rain 19.3 304.4
palm 31.4 305.4
rain 44.5 304.6
rain 84.5 304.6
rain 120.3 304.4
palm 131.4 304.4
rain 139.3 305.4
rain 179.3 304.4
rain 203.5 304.6
palm 211.4 304.4
rain 219.3 304.4
rain 239.3 304.4
rain 243.5 304.6
palm 251.4 304.4
rain 259.3 304.4
rain 279.3 304.4
rain 283.5 304.6
palm 291.4 304.4
rain 323.5 304.6
palm 331.4 304.4
palm 471.4 304.4
rain 544.5 304.6
rain 1.5 307.6
rain 6.3 307.4
palm 13.4 307.4
rain 45.3 307.4
rain 85.3 307.4
rain 105.3 307.4
palm 114.4 307.4
rain 121.5 307.6
rain 202.5 307.6
rain 205.3 307.4
palm 213.4 307.4
rain 221.5 307.6
rain 241.5 307.6
rain 245.3 307.4
palm 253.4 307.4
rain 281.5 307.6
rain 285.3 307.4
palm 293.4 307.4
rain 302.5 307.6
rain 322.5 307.6
rain 325.3 307.4
palm 373.4 307.4
rain 385.3 307.4
palm 393.4 308.4
rain 506.3 307.4
palm 513.4 307.4
rain 545.3 307.4
palm 20.4 310.4
rain 44.3 310.4
rain 64.3 310.4
rain 75.5 310.6
rain 83.3 310.4
rain 95.5 310.6
rain 115.5 310.6
rain 155.5 310.6
rain 164.3 310.4
rain 175.5 310.6
palm 179.4 310.4
rain 196.5 310.6
rain 203.3 310.4
rain 215.5 310.6
palm 219.4 310.4
palm 239.4 310.4
rain 243.3 310.4
rain 255.5 310.6
palm 259.4 310.4
rain 276.5 310.6
palm 279.4 310.4
rain 283.3 310.4
rain 295.5 310.6
rain 323.3 310.4
rain 375.5 310.6
rain 384.3 310.4
palm 479.4 310.4
rain 544.3 310.4
`);
