// Hand-designed map: Resort town, metropolis size (more than 2,000 founders). Drawn as rows of neighbourhoods in tools/map-plans.py and
// measured by tools/draw-maps.py: change the plan there and run it again, not this file. How to read it: js/data/town-maps.js.
//
// The idea: a holiday town on a broad water. The promenade follows both banks: restaurants, lounges and spas, cinemas and bowling,
// food courts and parks look onto the river from north to south, with the malls by the middle bridge. Behind them stand the condos
// and the villas on the eastern hills with the golf club; the people who work here live in terraces, flats and kampungs in the west,
// near the station.
LES.TownMaps.add('resort', 'metropolis', `
size 512 317
river 22  0:358 63:328 127:287 190:282 254:317 317:358
centre 198 171

# streets: kind, h (east-west) or v (north-south), x, y, length, width
trunk h 0 155 512 4
street h 3 16 337 2
street h 3 31 506 2
street h 3 47 319 2
street h 3 62 319 2
street h 3 78 297 2
street h 3 93 506 2
street h 3 109 275 2
street h 3 124 506 2
street h 3 140 275 2
street h 3 173 262 2
street h 3 188 506 2
street h 3 204 262 2
street h 3 219 506 2
street h 3 235 287 2
street h 3 250 307 2
street h 3 266 307 2
street h 3 281 506 2
street h 3 297 328 2
street h 3 312 328 2
street h 383 15 126 2
street h 363 46 146 2
street h 363 62 146 2
street h 345 77 164 2
street h 323 108 186 2
street h 323 139 186 2
street h 323 172 186 2
street h 323 203 186 2
street h 336 234 173 2
street h 352 250 157 2
street h 352 265 157 2
street h 375 296 134 2
street h 388 312 121 2
street v 42 16 17 2
street v 233 16 17 2
street v 267 16 17 2
street v 302 16 17 2
main v 337 16 17 3
street v 129 16 33 2
street v 55 31 18 2
street v 216 31 18 2
street v 254 31 18 2
street v 287 31 18 2
main v 319 31 33 3
street v 273 47 17 2
street v 39 47 33 2
street v 152 47 33 2
street v 121 62 18 2
street v 230 62 18 2
main v 297 62 33 3
street v 134 78 17 2
street v 215 78 17 2
street v 261 78 17 2
street v 40 93 18 2
street v 60 109 17 2
street v 229 109 17 2
street v 3 16 126 2
main v 275 93 49 3
street v 132 109 33 2
street v 16 140 19 2
street v 217 140 19 2
street v 47 124 51 2
street v 234 155 20 2
street v 128 155 35 2
street v 221 173 17 2
street v 38 188 18 2
street v 151 188 18 2
main v 262 140 81 3
street v 128 204 17 2
street v 231 204 17 2
street v 54 219 18 2
street v 218 219 18 2
main v 287 219 33 3
street v 38 235 17 2
street v 145 235 17 2
street v 253 235 17 2
street v 240 250 18 2
street v 132 250 33 2
street v 272 250 33 2
main v 307 250 33 3
street v 57 266 17 2
street v 224 266 33 2
street v 147 281 18 2
main v 93 16 301 3
main v 184 16 301 3
street v 3 155 159 2
street v 44 281 33 2
street v 285 281 33 2
main v 328 281 33 3
street v 134 297 17 2
street v 243 297 17 2
street v 383 15 33 2
street v 424 15 33 2
street v 465 15 33 2
street v 411 46 18 2
street v 452 46 18 2
street v 363 46 33 2
street v 465 62 17 2
street v 425 77 18 2
street v 345 77 33 2
street v 399 93 17 2
street v 472 93 17 2
street v 417 108 18 2
street v 451 108 18 2
street v 358 108 33 2
street v 402 124 17 2
street v 435 124 17 2
street v 466 124 17 2
street v 375 139 20 2
street v 453 139 20 2
street v 351 155 19 2
street v 396 155 19 2
street v 430 155 19 2
street v 469 155 19 2
street v 323 108 97 2
street v 409 188 17 2
street v 460 188 17 2
street v 474 203 18 2
street v 376 188 48 2
street v 336 203 33 2
street v 424 203 33 2
street v 455 219 17 2
street v 469 234 18 2
street v 352 234 33 2
street v 400 234 33 2
street v 450 250 17 2
street v 416 265 18 2
street v 375 265 33 2
street v 507 15 299 2
street v 470 265 49 2
street v 433 281 33 2
street v 388 296 18 2

# neighbourhoods: name | district letter | x y w h, then what stands in it
place Station Road | N | 0 147 14 8
rail 0 147 s 14x2
station 3 149 s
place Works | W | 7 6 14 9
construction 7 11 s
workshop 7 6 s
warehouse 15 6 s
place Works 2 | W | 22 6 14 9
construction 22 6 s
workshop 30 11 s
warehouse 22 11 s
place Factory | I | 37 7 12 8
factory 37 7 s
place Works 3 | W | 50 6 14 9
construction 50 11 s
workshop 50 6 s
warehouse 58 6 s
place Works 4 | W | 65 6 14 9
construction 65 6 s
workshop 73 11 s
warehouse 65 11 s
place Wood | f | 84 3 14 11
forest 84 3 s
place Works 5 | W | 100 6 14 9
construction 100 11 s
workshop 100 6 s
warehouse 108 6 s
place Factory 2 | I | 120 5 14 10
factory 121 6 s
place Wood 2 | f | 136 3 14 11
forest 136 3 s
place Works 6 | W | 152 6 14 9
construction 152 6 s
workshop 160 11 s
warehouse 152 11 s
place Works 7 | W | 171 6 14 9
construction 171 11 s
workshop 171 6 s
warehouse 179 6 s
place Factory 3 | I | 187 7 12 8
factory 187 7 s
place Works 8 | W | 205 6 14 9
construction 205 6 s
workshop 213 11 s
warehouse 205 11 s
place Factory 4 | I | 221 3 14 10
factory 222 4 s
place Works 9 | W | 237 6 14 9
construction 237 11 s
workshop 237 6 s
warehouse 245 6 s
place Works 10 | W | 256 6 14 9
construction 256 6 s
workshop 264 11 s
warehouse 256 11 s
place Factory 5 | I | 272 7 12 8
factory 272 7 s
place Works 11 | W | 290 6 14 9
construction 290 11 s
workshop 290 6 s
warehouse 298 6 s
place Factory 6 | I | 306 3 14 10
factory 307 4 s
place Works 12 | W | 322 6 14 9
construction 322 6 s
workshop 330 11 s
warehouse 322 11 s
place Factory 7 | I | 9 22 12 8
factory 9 22 s
place Works 13 | W | 25 19 14 9
construction 25 24 s
workshop 25 19 s
warehouse 33 19 s
place Works 14 | W | 47 19 14 9
construction 47 19 s
workshop 55 24 s
warehouse 47 24 s
place Flats | F | 64 19 9 11
flat 64 19 s*
flat 64 25 s*
place Works 15 | W | 76 19 14 9
construction 76 24 s
workshop 76 19 s
warehouse 84 19 s
place Works 16 | W | 99 21 14 9
construction 99 21 s
workshop 107 26 s
warehouse 99 26 s
place Flats 2 | F | 115 19 12 10
flat 115 20 s
flat 122 19 s
place Works 17 | W | 133 19 14 9
construction 133 24 s
workshop 133 19 s
warehouse 141 19 s
place Flats 3 | F | 148 21 15 9
flat 148 21 e*
flat 154 24 s*
place Flats 4 | F | 164 19 9 11
flat 164 19 s*
flat 164 25 s*
place Flats 5 | F | 174 19 9 11
flat 174 19 s*
flat 174 25 s*
place Lake | k | 189 19 14 11
lake 189 19 s
place Food Court | D | 205 19 13 10
mamak 205 19 s
hawker 211 19 s
mamak 207 25 s
place School and Clinic | Q | 219 22 13 8
hospital 219 22 s
school 227 22 s
place Condos | C | 237 19 13 10
condo 237 19 s
condo 242 20 s
condo 247 19 s
place Lake 2 | k | 252 19 14 11
lake 252 19 s
place Park | P | 271 19 14 11
park 271 19 s
gym 280 21 s
place Lake 3 | k | 287 19 14 11
lake 287 19 s
place Night Out | V | 322 19 13 11
cinema 322 19 s
karaoke 329 19 s
bowling 322 26 s
futsal 329 25 s
place Wood 3 | f | 8 35 14 11
forest 8 35 s
place Wood 4 | f | 25 34 14 11
forest 25 34 s
place Flats 6 | F | 41 36 12 10
flat 41 37 s
flat 48 36 s
place Wood 5 | f | 60 34 14 11
forest 60 34 s
place Wood 6 | f | 77 35 14 11
forest 77 35 s
place Factory 8 | I | 97 36 14 10
factory 98 37 s
place School and Clinic 2 | Q | 112 37 16 9
school 112 38 s*
hospital 121 37 s
place Campus | U | 134 37 13 9
university 134 37 s
place Campus 2 | U | 167 34 15 10
university 168 35 s
place College and Library | E | 188 36 13 10
kolej 188 36 s
library 195 36 s
hall 191 42 s
place College and Library 2 | E | 202 34 13 10
hall 202 34 s
library 202 39 s
kolej 209 37 s
place Condos 2 | C | 234 35 9 11
condo 234 35 s*
condo 234 39 s*
condo 234 43 s*
place Condos 3 | C | 244 34 9 11
condo 244 34 s*
condo 244 38 s*
condo 244 42 s*
place Condos 4 | C | 272 37 14 9
condo 272 37 s
condo 277 37 s*
condo 277 42 s*
place Night Out 2 | V | 290 34 13 11
futsal 290 34 s
bowling 297 35 s
cinema 297 40 s
karaoke 290 41 s
place Park 2 | P | 304 35 14 11
gym 304 39 s
park 310 35 s
place Flats 7 | F | 8 52 15 9
flat 8 52 e*
flat 14 55 s*
place Factory 9 | I | 25 53 12 8
factory 25 53 s
place Justice Quarter | j | 43 50 15 11
police 43 50 s
jail 48 50 s
court 52 50 s
prison 43 55 s
rehab 54 55 s
place Justice Quarter 2 | j | 60 50 15 11
prison 66 50 s
rehab 60 50 s
police 60 57 s
jail 65 57 s
court 69 57 s
place Campus 3 | U | 98 52 13 9
university 98 52 s
place Flats 8 | F | 113 55 20 6
flat 113 55 s*
flat 124 56 s*
place Campus 4 | U | 135 51 15 10
university 136 52 s
place Flats 9 | F | 173 50 9 11
flat 173 50 s*
flat 173 56 s*
place Flats 10 | F | 189 51 12 10
flat 189 52 s
flat 196 51 s
place Worship Row | J | 203 50 19 10
masjid 203 50 s
tokong 211 50 s
kuil 211 56 s
gereja 217 53 s
place Shophouses | S | 224 51 12 10
shoplot 224 51 s
shoplot 228 51 s
shoplot 232 51 s
shoplot 224 58 s
shoplot 228 58 s
shoplot 232 58 s
place Condos 5 | C | 238 50 13 10
condo 238 50 s
condo 243 51 s
condo 248 50 s
place Worship Row 2 | J | 253 52 19 9
tokong 253 52 s
gereja 253 58 s
masjid 259 52 s
kuil 267 55 s
place Condos 6 | C | 278 50 9 11
condo 278 50 s*
condo 278 54 s*
condo 278 58 s*
place Food Court 2 | D | 289 52 14 9
hawker 289 56 s
mamak 297 52 s
mamak 298 57 s
place Dining Corner | Y | 305 50 12 10
finedine 305 50 s
spa 305 56 s
lounge 313 50 s
place Justice Quarter 3 | j | 7 66 15 11
police 7 66 s
jail 12 66 s
court 16 66 s
prison 7 71 s
rehab 18 71 s
place Flats 11 | F | 23 68 15 9
flat 23 68 e*
flat 29 71 s*
place Worship Row 3 | J | 43 68 25 9
tokong 43 73 s
masjid 49 68 s
kuil 57 73 s
gereja 63 74 s
place Flats 12 | F | 69 66 9 11
flat 69 66 s*
flat 69 72 s*
place College and Library 3 | E | 79 65 13 10
kolej 79 65 s
library 86 65 s
hall 82 71 s
place Flats 13 | F | 97 66 9 11
flat 97 66 s*
flat 97 72 s*
place College and Library 4 | E | 107 65 13 10
hall 107 65 s
library 107 70 s
kolej 114 68 s
place Flats 14 | F | 125 65 12 10
flat 125 66 s
flat 132 65 s
place College and Library 5 | E | 138 67 13 10
kolej 138 67 s
library 145 67 s
hall 141 73 s
place Flats 15 | F | 156 68 15 9
flat 156 68 e*
flat 162 71 s*
place Flats 16 | F | 173 65 9 11
flat 173 65 s*
flat 173 71 s*
place Shophouses 2 | S | 189 65 12 10
shoplot 189 65 s
shoplot 193 65 s
shoplot 197 65 s
shoplot 189 72 s
shoplot 193 72 s
shoplot 197 72 s
place School and Clinic 3 | Q | 203 68 13 9
school 203 69 s
hospital 209 68 s
place Food Court 3 | D | 217 65 12 11
hawker 217 65 s
mamak 217 72 s
mamak 225 66 e
place Park 3 | P | 234 66 14 11
park 234 66 s
gym 243 68 s
place Park 4 | P | 250 65 14 11
gym 250 69 s
park 256 65 s
place Shophouses 3 | S | 266 66 15 11
shoplot 278 66 e
shoplot 278 70 e
shoplot 266 74 s
shoplot 270 74 s
shoplot 274 74 s
shoplot 270 67 s
place Park 5 | P | 282 65 14 11
park 282 65 s
gym 291 67 s
place Flats 17 | F | 8 81 9 11
flat 8 81 s*
flat 8 87 s*
place Flats 18 | F | 20 81 12 10
flat 20 82 s
flat 27 81 s
place Taman | T | 35 82 13 10
terrace 35 82 s
terrace 36 86 s
terrace 35 90 s
place Flats 19 | F | 50 81 15 9
flat 50 81 e*
flat 56 84 s*
place School and Clinic 4 | Q | 67 84 13 8
hospital 67 84 s
school 75 84 s
place Flats 20 | F | 82 81 9 11
flat 82 81 s*
flat 82 87 s*
place College and Library 6 | E | 100 81 13 10
hall 100 81 s
library 100 86 s
kolej 107 84 s
place College and Library 7 | E | 138 82 13 10
kolej 138 82 s
library 145 82 s
hall 141 88 s
place Flats 21 | F | 153 81 9 11
flat 153 81 s*
flat 153 87 s*
place Shophouses 4 | S | 163 84 20 8
shoplot 163 89 s
shoplot 167 89 s
shoplot 171 89 s
shoplot 175 89 s
shoplot 179 89 s
shoplot 171 84 s
place Flats 22 | F | 188 81 12 10
flat 188 82 s
flat 195 81 s
place Food Court 4 | D | 201 82 13 10
mamak 201 82 s
hawker 207 82 s
mamak 203 88 s
place Shophouses 5 | S | 233 81 12 10
shoplot 233 81 s
shoplot 237 81 s
shoplot 241 81 s
shoplot 233 88 s
shoplot 237 88 s
shoplot 241 88 s
place Food Court 5 | D | 246 83 14 9
hawker 246 87 s
mamak 254 83 s
mamak 255 88 s
place Night Out 3 | V | 264 81 20 10
cinema 264 86 s
karaoke 271 87 s
bowling 278 86 s
futsal 272 81 s
place Dining Corner 2 | Y | 285 82 11 10
lounge 285 82 s
finedine 290 82 s
spa 290 88 s
place School and Clinic 5 | Q | 8 99 16 9
school 8 100 s*
hospital 17 99 s
place Taman 2 | T | 26 96 12 11
terrace 26 96 s
terrace 26 101 s
terrace 26 105 s
place Welfare Home | R | 61 99 13 9
welfare 61 100 s
flat 69 99 s
place Flats 23 | F | 76 99 15 9
flat 76 99 e*
flat 82 102 s*
place Flats 24 | F | 98 97 9 11
flat 98 97 s*
flat 98 103 s*
place Taman 3 | T | 109 96 12 11
terrace 109 96 s
terrace 109 101 s
terrace 109 105 s
place Taman 4 | T | 123 98 16 10
terrace 123 98 s
terrace 127 102 s
terrace 124 106 s
place Flats 25 | F | 141 96 9 11
flat 141 96 s*
flat 141 102 s*
place Flats 26 | F | 152 98 12 10
flat 152 99 s
flat 159 98 s
place Shophouses 6 | S | 166 96 16 10
shoplot 166 103 s
shoplot 170 103 s
shoplot 174 103 s
shoplot 178 103 s
shoplot 168 97 s
shoplot 175 97 s
place Shophouses 7 | S | 190 96 15 11
shoplot 202 96 e
shoplot 202 100 e
shoplot 190 104 s
shoplot 194 104 s
shoplot 198 104 s
shoplot 194 97 s
place Food Court 6 | D | 208 97 12 11
hawker 208 97 s
mamak 208 104 s
mamak 216 98 e
place Park 6 | P | 223 96 14 11
gym 223 100 s
park 229 96 s
place School and Clinic 6 | Q | 239 99 13 9
school 239 100 s
hospital 245 99 s
place Worship Row 4 | J | 254 96 19 10
masjid 254 96 s
tokong 262 96 s
kuil 262 102 s
gereja 268 99 s
place Flats 27 | F | 7 114 15 9
flat 7 114 e*
flat 13 117 s*
place Welfare Home 2 | R | 24 112 10 9
flat 24 116 s*
welfare 26 112 s
place Flats 28 | F | 36 112 9 11
flat 36 112 s*
flat 36 118 s*
place Taman 5 | T | 46 112 13 10
terrace 46 112 s
terrace 47 116 s
terrace 46 120 s
place Welfare Home 3 | R | 64 112 13 9
welfare 64 113 s
flat 72 112 s
place Taman 6 | T | 79 112 12 11
terrace 79 112 s
terrace 79 117 s
terrace 79 121 s
place School and Clinic 7 | Q | 99 115 13 8
hospital 99 115 s
school 107 115 s
place Taman 7 | T | 114 112 16 10
terrace 114 112 s
terrace 118 116 s
terrace 115 120 s
place Offices | O | 152 112 13 11
office 152 112 s
bank 158 112 s
bursa 158 118 s
place Offices 2 | O | 167 112 15 10
office 167 112 s*
office 167 118 s*
bank 178 115 s
place Shophouses 8 | S | 189 113 12 10
shoplot 189 113 s
shoplot 193 113 s
shoplot 197 113 s
shoplot 189 120 s
shoplot 193 120 s
shoplot 197 120 s
place Dining Corner 3 | Y | 203 112 12 10
finedine 203 112 s
spa 203 118 s
lounge 211 112 s
place Mall | M | 217 114 11 9
mall 217 114 s
shoplot 224 114 s
shoplot 224 120 s
place Food Court 7 | D | 233 112 13 10
mamak 233 112 s
hawker 239 112 s
mamak 235 118 s
place Dining Corner 4 | Y | 248 113 11 10
lounge 248 113 s
finedine 253 113 s
spa 253 119 s
place Night Out 4 | V | 261 112 13 11
cinema 261 112 s
karaoke 268 112 s
bowling 261 119 s
futsal 268 118 s
place Flats 29 | F | 6 128 9 11
flat 6 128 s*
flat 6 134 s*
place Taman 8 | T | 16 127 17 12
terrace 16 127 e
terrace 21 128 s
terrace 21 134 s
place Flats 30 | F | 34 129 12 10
flat 34 130 s
flat 41 129 s
place Taman 9 | T | 51 127 16 10
terrace 51 127 s
terrace 55 131 s
terrace 52 135 s
place Flats 31 | F | 69 128 9 11
flat 69 128 s*
flat 69 134 s*
place Taman 10 | T | 80 127 12 11
terrace 80 127 s
terrace 80 132 s
terrace 80 136 s
place Flats 32 | F | 97 133 20 6
flat 97 133 s*
flat 108 134 s*
place Taman 11 | T | 118 127 13 10
terrace 118 127 s
terrace 119 131 s
terrace 118 135 s
place Worship Row 5 | J | 136 130 19 9
tokong 136 130 s
gereja 136 136 s
masjid 142 130 s
kuil 150 133 s
place Tech Corner | H | 157 129 13 10
techhub 157 129 s
shoplot 162 129 s
shoplot 166 129 s
shoplot 162 136 s
shoplot 166 136 s
place Shophouses 9 | S | 171 127 12 10
shoplot 171 127 s
shoplot 175 127 s
shoplot 179 127 s
shoplot 171 134 s
shoplot 175 134 s
shoplot 179 134 s
place Food Court 8 | D | 190 130 14 9
hawker 190 134 s
mamak 198 130 s
mamak 199 135 s
place Park 7 | P | 207 127 14 11
park 207 127 s
gym 216 129 s
place Park 8 | P | 224 128 14 11
gym 224 132 s
park 230 128 s
place Shophouses 10 | S | 241 127 16 10
shoplot 241 134 s
shoplot 245 134 s
shoplot 249 134 s
shoplot 253 134 s
shoplot 243 128 s
shoplot 250 128 s
place Dining Corner 5 | Y | 260 129 12 10
finedine 260 129 s
spa 260 135 s
lounge 268 129 s
place Taman 12 | T | 21 143 12 11
terrace 21 143 s
terrace 21 148 s
terrace 21 152 s
place Flats 33 | F | 36 143 9 11
flat 36 143 s*
flat 36 149 s*
place Flats 34 | F | 52 143 12 10
flat 52 144 s
flat 59 143 s
place Welfare Home 4 | R | 66 145 10 9
flat 66 149 s*
welfare 68 145 s
place Taman 13 | T | 78 143 13 10
terrace 78 143 s
terrace 79 147 s
terrace 78 151 s
place Flats 35 | F | 98 145 15 9
flat 98 145 e*
flat 104 148 s*
place Offices 3 | O | 115 143 16 11
office 115 143 s
office 121 144 s
bank 127 148 s
place Flats 36 | F | 133 143 9 11
flat 133 143 s*
flat 133 149 s*
place Flats 37 | F | 144 143 9 11
flat 144 143 s*
flat 144 149 s*
place Shophouses 11 | S | 155 143 15 11
shoplot 167 143 e
shoplot 167 147 e
shoplot 155 151 s
shoplot 159 151 s
shoplot 163 151 s
shoplot 159 144 s
place Food Court 9 | D | 171 143 12 11
hawker 171 143 s
mamak 171 150 s
mamak 179 144 e
place Park 9 | P | 189 143 14 11
park 189 143 s
gym 198 145 s
place Shophouses 12 | S | 204 144 12 10
shoplot 204 144 s
shoplot 208 144 s
shoplot 212 144 s
shoplot 204 151 s
shoplot 208 151 s
shoplot 212 151 s
place Food Court 10 | D | 221 144 13 10
mamak 221 144 s
hawker 227 144 s
mamak 223 150 s
place Night Out 5 | V | 236 143 13 11
futsal 236 143 s
bowling 243 144 s
cinema 243 149 s
karaoke 236 150 s
place Dining Corner 6 | Y | 250 144 11 10
lounge 250 144 s
finedine 255 144 s
spa 255 150 s
place Worship Row 6 | J | 8 162 19 10
masjid 8 162 s
tokong 16 162 s
kuil 16 168 s
gereja 22 165 s
place Taman 14 | T | 29 160 16 10
terrace 29 160 s
terrace 33 164 s
terrace 30 168 s
place School and Clinic 8 | Q | 50 163 16 9
school 50 164 s*
hospital 59 163 s
place Flats 38 | F | 67 162 12 10
flat 67 163 s
flat 74 162 s
place Taman 15 | T | 80 160 12 11
terrace 80 160 s
terrace 80 165 s
terrace 80 169 s
place Flats 39 | F | 98 163 15 9
flat 98 163 e*
flat 104 166 s*
place Taman 16 | T | 114 160 13 10
terrace 114 160 s
terrace 115 164 s
terrace 114 168 s
place Offices 4 | O | 132 160 15 10
office 132 160 s*
office 132 166 s*
bank 143 163 s
place Padang | g | 148 163 20 9
townhall 148 163 s
padang 157 163 s 11x9
place Tech Corner 2 | H | 169 160 14 10
techhub 179 160 s
shoplot 169 161 s
shoplot 174 161 s
shoplot 169 167 s
shoplot 173 167 s
place School and Clinic 9 | Q | 188 163 13 9
school 188 164 s
hospital 194 163 s
place Offices 5 | O | 202 160 16 11
office 202 160 s
office 208 161 s
bank 214 165 s
place Food Court 11 | D | 237 160 12 11
hawker 237 160 s
mamak 237 167 s
mamak 245 161 e
place Dining Corner 7 | Y | 250 162 11 10
lounge 250 162 s
finedine 255 162 s
spa 255 168 s
place Gateway Square | G | 26 179 13 8
depot 26 181 s
memorial 33 179 s
place Taman 17 | T | 42 176 12 11
terrace 42 176 s
terrace 42 181 s
terrace 42 185 s
place Taman 18 | T | 57 176 16 10
terrace 57 176 s
terrace 61 180 s
terrace 58 184 s
place Taman 19 | T | 114 176 12 11
terrace 114 176 s
terrace 114 181 s
terrace 114 185 s
place Offices 6 | O | 133 177 15 10
office 133 177 s*
office 133 183 s*
bank 144 180 s
place Offices 7 | O | 151 176 16 11
office 151 176 s
office 157 177 s
bank 163 181 s
place Shophouses 13 | S | 170 177 12 10
shoplot 170 177 s
shoplot 174 177 s
shoplot 178 177 s
shoplot 170 184 s
shoplot 174 184 s
shoplot 178 184 s
place Worship Row 7 | J | 188 176 19 10
masjid 188 176 s
tokong 196 176 s
kuil 196 182 s
gereja 202 179 s
place Shophouses 14 | S | 208 177 12 10
shoplot 208 177 s
shoplot 212 177 s
shoplot 216 177 s
shoplot 208 184 s
shoplot 212 184 s
shoplot 216 184 s
place Mall 2 | M | 225 177 9 10
mall 225 177 s*
shoplot 225 184 s
shoplot 229 184 s
place Dining Corner 8 | Y | 236 176 11 10
lounge 236 176 s
finedine 241 176 s
spa 241 182 s
place Food Court 12 | D | 249 176 12 11
hawker 249 176 s
mamak 249 183 s
mamak 257 177 e
place Taman 20 | T | 7 193 13 10
terrace 7 193 s
terrace 8 197 s
terrace 7 201 s
place Taman 21 | T | 42 191 12 11
terrace 42 191 s
terrace 42 196 s
terrace 42 200 s
place Taman 22 | T | 56 191 17 12
terrace 56 191 e
terrace 61 192 s
terrace 61 198 s
place Taman 23 | T | 75 191 16 10
terrace 75 191 s
terrace 79 195 s
terrace 76 199 s
place School and Clinic 10 | Q | 97 195 13 8
hospital 97 195 s
school 105 195 s
place Taman 24 | T | 111 197 25 6
terrace 111 197 s
terrace 124 197 s
terrace 117 201 s
place Taman 25 | T | 137 193 13 10
terrace 137 193 s
terrace 138 197 s
terrace 137 201 s
place Tech Corner 3 | H | 154 191 13 10
techhub 154 191 s
shoplot 159 191 s
shoplot 163 191 s
shoplot 159 198 s
shoplot 163 198 s
place Shophouses 15 | S | 168 192 15 11
shoplot 180 192 e
shoplot 180 196 e
shoplot 168 200 s
shoplot 172 200 s
shoplot 176 200 s
shoplot 172 193 s
place Food Court 13 | D | 189 192 12 11
hawker 189 192 s
mamak 189 199 s
mamak 197 193 e
place Offices 8 | O | 203 191 15 10
office 203 191 s*
office 203 197 s*
bank 214 194 s
place Park 10 | P | 220 192 14 11
gym 220 196 s
park 226 192 s
place Park 11 | P | 235 191 14 11
park 235 191 s
gym 244 193 s
place Dining Corner 9 | Y | 250 193 11 10
lounge 250 193 s
finedine 255 193 s
spa 255 199 s
place Taman 26 | T | 7 207 12 11
terrace 7 207 s
terrace 7 212 s
terrace 7 216 s
place Taman 27 | T | 21 207 16 10
terrace 21 207 s
terrace 25 211 s
terrace 22 215 s
place Worship Row 8 | J | 39 209 19 9
tokong 39 209 s
gereja 39 215 s
masjid 45 209 s
kuil 53 212 s
place Taman 28 | T | 59 207 12 11
terrace 59 207 s
terrace 59 212 s
terrace 59 216 s
place Flats 40 | F | 72 212 20 6
flat 72 212 s*
flat 83 213 s*
place Taman 29 | T | 99 207 13 10
terrace 99 207 s
terrace 100 211 s
terrace 99 215 s
place Taman 30 | T | 114 207 12 11
terrace 114 207 s
terrace 114 212 s
terrace 114 216 s
place Tech Corner 4 | H | 132 208 14 10
techhub 142 208 s
shoplot 132 209 s
shoplot 137 209 s
shoplot 132 215 s
shoplot 136 215 s
place Taman 31 | T | 148 207 16 10
terrace 148 207 s
terrace 152 211 s
terrace 149 215 s
place Offices 9 | O | 166 207 16 11
office 166 207 s
office 172 208 s
bank 178 212 s
place Tech Corner 5 | H | 189 207 13 10
techhub 189 207 s
shoplot 194 207 s
shoplot 198 207 s
shoplot 194 214 s
shoplot 198 214 s
place Park 12 | P | 203 207 14 11
gym 203 211 s
park 209 207 s
place Shophouses 16 | S | 218 207 12 10
shoplot 218 207 s
shoplot 222 207 s
shoplot 226 207 s
shoplot 218 214 s
shoplot 222 214 s
shoplot 226 214 s
place Food Court 14 | D | 235 209 14 9
hawker 235 213 s
mamak 243 209 s
mamak 244 214 s
place Dining Corner 10 | Y | 250 207 11 10
lounge 250 207 s
finedine 255 207 s
spa 255 213 s
place Taman 32 | T | 7 223 12 11
terrace 7 223 s
terrace 7 228 s
terrace 7 232 s
place Taman 33 | T | 21 222 17 12
terrace 21 222 e
terrace 26 223 s
terrace 26 229 s
place Kampung | K | 39 224 14 10
kampung 39 225 s
kampung 44 224 s
kampung 50 225 s
kampung 40 231 s
kampung 45 230 s
kampung 50 231 s
place School and Clinic 11 | Q | 58 225 16 9
school 58 226 s*
hospital 67 225 s
place Taman 34 | T | 76 224 16 10
terrace 76 224 s
terrace 80 228 s
terrace 77 232 s
place Taman 35 | T | 114 228 25 6
terrace 114 228 s
terrace 127 228 s
terrace 120 232 s
place Taman 36 | T | 141 224 13 10
terrace 141 224 s
terrace 142 228 s
terrace 141 232 s
place Offices 10 | O | 155 222 15 10
office 155 222 s*
office 155 228 s*
bank 166 225 s
place Taman 37 | T | 171 223 12 11
terrace 171 223 s
terrace 171 228 s
terrace 171 232 s
place Tech Corner 6 | H | 189 222 14 10
techhub 199 222 s
shoplot 189 223 s
shoplot 194 223 s
shoplot 189 229 s
shoplot 193 229 s
place Shophouses 17 | S | 205 224 12 10
shoplot 205 224 s
shoplot 209 224 s
shoplot 213 224 s
shoplot 205 231 s
shoplot 209 231 s
shoplot 213 231 s
place Shophouses 18 | S | 240 222 16 10
shoplot 240 229 s
shoplot 244 229 s
shoplot 248 229 s
shoplot 252 229 s
shoplot 242 223 s
shoplot 249 223 s
place Mall 3 | M | 258 225 11 9
mall 258 225 s
shoplot 265 225 s
shoplot 265 231 s
place Park 13 | P | 271 222 14 11
park 271 222 s
gym 280 224 s
place Kampung 2 | K | 6 240 17 9
kampung 6 240 e
kampung 6 245 s
kampung 12 241 s
kampung 13 246 s
kampung 19 240 s
kampung 19 245 e
place Kampung 3 | K | 24 238 13 11
kampung 24 238 s
kampung 29 238 s
kampung 34 239 s
kampung 24 245 e
kampung 29 246 s
kampung 34 245 s
place Padi Fields | A | 41 238 14 11
padi 41 238 s 14x6
kampung 41 246 s
kampung 46 245 s
kampung 52 246 s
place Kampung 4 | K | 56 242 19 7
kampung 56 242 s
kampung 61 243 s
kampung 66 242 s
kampung 71 243 s
kampung 58 246 s
kampung 68 246 s
place Taman 38 | T | 76 238 16 10
terrace 76 238 s
terrace 80 242 s
terrace 77 246 s
place Taman 39 | T | 99 238 12 11
terrace 99 238 s
terrace 99 243 s
terrace 99 247 s
place Taman 40 | T | 114 238 13 10
terrace 114 238 s
terrace 115 242 s
terrace 114 246 s
place Taman 41 | T | 150 238 12 11
terrace 150 238 s
terrace 150 243 s
terrace 150 247 s
place Taman 42 | T | 165 239 16 10
terrace 165 239 s
terrace 169 243 s
terrace 166 247 s
place Shophouses 19 | S | 189 239 12 10
shoplot 189 239 s
shoplot 193 239 s
shoplot 197 239 s
shoplot 189 246 s
shoplot 193 246 s
shoplot 197 246 s
place School and Clinic 12 | Q | 203 238 13 9
school 203 239 s
hospital 209 238 s
place Mall 4 | M | 217 239 9 10
mall 217 239 s*
shoplot 217 246 s
shoplot 221 246 s
place Food Court 15 | D | 227 238 12 11
hawker 227 238 s
mamak 227 245 s
mamak 235 239 e
place Dining Corner 11 | Y | 240 239 12 10
finedine 240 239 s
spa 240 245 s
lounge 248 239 s
place Food Court 16 | D | 257 238 13 10
mamak 257 238 s
hawker 263 238 s
mamak 259 244 s
place Night Out 6 | V | 272 238 13 11
cinema 272 238 s
karaoke 279 238 s
bowling 272 245 s
futsal 279 244 s
place Kampung 5 | K | 7 255 14 10
kampung 7 256 s
kampung 12 255 s
kampung 18 256 s
kampung 8 262 s
kampung 13 261 s
kampung 18 262 s
place Kampung 6 | K | 23 256 17 9
kampung 23 256 e
kampung 23 261 s
kampung 29 257 s
kampung 30 262 s
kampung 36 256 s
kampung 36 261 e
place Padi Fields 2 | A | 42 254 15 11
padi 42 259 s 15x6
kampung 42 254 s
kampung 48 255 s
kampung 54 254 s
place Kampung 7 | K | 59 253 13 11
kampung 59 253 s
kampung 64 253 s
kampung 69 254 s
kampung 59 260 e
kampung 64 261 s
kampung 69 260 s
place Taman 43 | T | 74 253 17 12
terrace 74 253 e
terrace 79 254 s
terrace 79 260 s
place Taman 44 | T | 114 255 16 10
terrace 114 255 s
terrace 118 259 s
terrace 115 263 s
place Worship Row 9 | J | 138 256 25 9
tokong 138 261 s
masjid 144 256 s
kuil 152 261 s
gereja 158 262 s
place School and Clinic 13 | Q | 167 257 13 8
hospital 167 257 s
school 175 257 s
place Food Court 17 | D | 189 256 14 9
hawker 189 260 s
mamak 197 256 s
mamak 198 261 s
place Shophouses 20 | S | 204 257 20 8
shoplot 204 262 s
shoplot 208 262 s
shoplot 212 262 s
shoplot 216 262 s
shoplot 220 262 s
shoplot 212 257 s
place Park 14 | P | 225 253 14 11
gym 225 257 s
park 231 253 s
place Night Out 7 | V | 244 254 13 11
cinema 244 254 s
karaoke 251 254 s
bowling 244 261 s
futsal 251 260 s
place Night Out 8 | V | 258 253 13 11
futsal 258 253 s
bowling 265 254 s
cinema 265 259 s
karaoke 258 260 s
place Park 15 | P | 276 253 14 11
park 276 253 s
gym 285 255 s
place Hill | m | 7 269 14 11
hill 7 269 s
place Kampung 8 | K | 22 273 19 7
kampung 22 273 s
kampung 27 274 s
kampung 32 273 s
kampung 37 274 s
kampung 24 277 s
kampung 34 277 s
place Kampung 9 | K | 42 270 14 10
kampung 42 271 s
kampung 47 270 s
kampung 53 271 s
kampung 43 277 s
kampung 48 276 s
kampung 53 277 s
place Taman 45 | T | 61 269 13 10
terrace 61 269 s
terrace 62 273 s
terrace 61 277 s
place Kampung 10 | K | 75 271 17 9
kampung 75 271 e
kampung 75 276 s
kampung 81 272 s
kampung 82 277 s
kampung 88 271 s
kampung 88 276 e
place Kampung 11 | K | 98 269 13 11
kampung 98 269 s
kampung 103 269 s
kampung 108 270 s
kampung 98 276 e
kampung 103 277 s
kampung 108 276 s
place Kampung 12 | K | 112 273 19 7
kampung 112 273 s
kampung 117 274 s
kampung 122 273 s
kampung 127 274 s
kampung 114 277 s
kampung 124 277 s
place Taman 46 | T | 137 269 12 11
terrace 137 269 s
terrace 137 274 s
terrace 137 278 s
place Taman 47 | T | 152 270 16 10
terrace 152 270 s
terrace 156 274 s
terrace 153 278 s
place Taman 48 | T | 170 269 12 11
terrace 170 269 s
terrace 170 274 s
terrace 170 278 s
place Worship Row 10 | J | 204 269 19 10
masjid 204 269 s
tokong 212 269 s
kuil 212 275 s
gereja 218 272 s
place Park 16 | P | 228 269 14 11
gym 228 273 s
park 234 269 s
place Food Court 18 | D | 244 269 12 11
hawker 244 269 s
mamak 244 276 s
mamak 252 270 e
place Dining Corner 12 | Y | 276 270 11 10
lounge 276 270 s
finedine 281 270 s
spa 281 276 s
place School and Clinic 14 | Q | 289 269 16 9
school 289 270 s*
hospital 298 269 s
place Padi Fields 3 | A | 8 286 18 10
padi 13 286 s 13x6
kampung 8 286 s
kampung 8 291 s
kampung 17 293 s
place Hill 2 | m | 28 284 14 11
hill 28 284 s
place Padi Fields 4 | A | 53 284 14 11
padi 53 284 s 14x6
kampung 53 292 s
kampung 58 291 s
kampung 64 292 s
place Kampung 13 | K | 73 286 14 10
kampung 73 287 s
kampung 78 286 s
kampung 84 287 s
kampung 74 293 s
kampung 79 292 s
kampung 84 293 s
place Kampung 14 | K | 98 287 17 9
kampung 98 287 e
kampung 98 292 s
kampung 104 288 s
kampung 105 293 s
kampung 111 287 s
kampung 111 292 e
place Kampung 15 | K | 116 284 13 11
kampung 116 284 s
kampung 121 284 s
kampung 126 285 s
kampung 116 291 e
kampung 121 292 s
kampung 126 291 s
place Taman 49 | T | 130 286 16 10
terrace 130 286 s
terrace 134 290 s
terrace 131 294 s
place Kampung 16 | K | 151 289 19 7
kampung 151 289 s
kampung 156 290 s
kampung 161 289 s
kampung 166 290 s
kampung 153 293 s
kampung 163 293 s
place Taman 50 | T | 171 285 12 11
terrace 171 285 s
terrace 171 290 s
terrace 171 294 s
place Shophouses 21 | S | 191 286 12 10
shoplot 191 286 s
shoplot 195 286 s
shoplot 199 286 s
shoplot 191 293 s
shoplot 195 293 s
shoplot 199 293 s
place School and Clinic 15 | Q | 207 287 13 9
school 207 288 s
hospital 213 287 s
place Park 17 | P | 229 284 14 11
park 229 284 s
gym 238 286 s
place Lake 4 | k | 246 285 14 11
lake 246 285 s
place Night Out 9 | V | 263 284 20 10
cinema 263 289 s
karaoke 270 290 s
bowling 277 289 s
futsal 271 284 s
place Worship Row 11 | J | 307 287 19 9
tokong 307 287 s
gereja 307 293 s
masjid 313 287 s
kuil 321 290 s
place Hill 3 | m | 9 300 14 11
hill 9 300 s
place Kampung 17 | K | 27 300 14 10
kampung 27 301 s
kampung 32 300 s
kampung 38 301 s
kampung 28 307 s
kampung 33 306 s
kampung 38 307 s
place Kampung 18 | K | 52 300 17 9
kampung 52 300 e
kampung 52 305 s
kampung 58 301 s
kampung 59 306 s
kampung 65 300 s
kampung 65 305 e
place Kampung 19 | K | 75 300 13 11
kampung 75 300 s
kampung 80 300 s
kampung 85 301 s
kampung 75 307 e
kampung 80 308 s
kampung 85 307 s
place Kampung 20 | K | 98 304 19 7
kampung 98 304 s
kampung 103 305 s
kampung 108 304 s
kampung 113 305 s
kampung 100 308 s
kampung 110 308 s
place Padi Fields 5 | A | 118 300 15 11
padi 118 305 s 15x6
kampung 118 300 s
kampung 124 301 s
kampung 130 300 s
place Kampung 21 | K | 142 300 14 10
kampung 142 301 s
kampung 147 300 s
kampung 153 301 s
kampung 143 307 s
kampung 148 306 s
kampung 153 307 s
place Kampung 22 | K | 162 302 17 9
kampung 162 302 e
kampung 162 307 s
kampung 168 303 s
kampung 169 308 s
kampung 175 302 s
kampung 175 307 e
place Lake 5 | k | 209 300 14 11
lake 209 300 s
place Lake 6 | k | 226 300 14 11
lake 226 300 s
place Night Out 10 | V | 250 300 13 11
cinema 250 300 s
karaoke 257 300 s
bowling 250 307 s
futsal 257 306 s
place Lake 7 | k | 267 300 14 11
lake 267 300 s
place Lake 8 | k | 292 300 14 11
lake 292 300 s
place Park 18 | P | 310 300 14 11
gym 310 304 s
park 316 300 s
place Lake 9 | k | 417 3 14 11
lake 417 3 s
place Hill 4 | m | 462 3 14 11
hill 462 3 s
place Park 19 | P | 389 19 14 11
park 389 19 s
gym 398 21 s
place Lake 10 | k | 407 18 14 11
lake 407 18 s
place Hill 5 | m | 430 18 14 11
hill 430 18 s
place Hill 6 | m | 448 19 14 11
hill 448 19 s
place Hill 7 | m | 471 19 14 11
hill 471 19 s
place Hill 8 | m | 489 18 14 11
hill 489 18 s
place Lake 11 | k | 389 34 14 11
lake 389 34 s
place Lake 12 | k | 407 34 14 11
lake 407 34 s
place Condos 7 | C | 430 34 14 10
condo 430 34 e*
condo 435 35 e*
condo 440 34 e*
place Lake 13 | k | 448 34 14 11
lake 448 34 s
place Hill 9 | m | 471 34 14 11
hill 471 34 s
place Hill 10 | m | 489 34 14 11
hill 489 34 s
place School and Clinic 16 | Q | 367 53 13 8
hospital 367 53 s
school 375 53 s
place Park 20 | P | 396 50 14 11
gym 396 54 s
park 402 50 s
place School and Clinic 17 | Q | 416 52 16 9
school 416 53 s*
hospital 425 52 s
place Condos 8 | C | 435 52 14 9
condo 435 52 s
condo 440 52 s*
condo 440 57 s*
place Worship Row 12 | J | 459 52 25 9
tokong 459 57 s
masjid 465 52 s
kuil 473 57 s
gereja 479 58 s
place Worship Row 13 | J | 368 66 19 10
masjid 368 66 s
tokong 376 66 s
kuil 376 72 s
gereja 382 69 s
place Night Out 11 | V | 390 65 13 11
futsal 390 65 s
bowling 397 66 s
cinema 397 71 s
karaoke 390 72 s
place Park 21 | P | 406 65 14 11
park 406 65 s
gym 415 67 s
place Night Out 12 | V | 423 65 20 10
cinema 423 70 s
karaoke 430 71 s
bowling 437 70 s
futsal 431 65 s
place Shophouses 22 | S | 446 66 16 10
shoplot 446 73 s
shoplot 450 73 s
shoplot 454 73 s
shoplot 458 73 s
shoplot 448 67 s
shoplot 455 67 s
place Food Court 19 | D | 469 65 13 10
mamak 469 65 s
hawker 475 65 s
mamak 471 71 s
place Condos 9 | C | 483 66 13 10
condo 483 66 s
condo 488 67 s
condo 493 66 s
place Condos 10 | C | 497 65 9 11
condo 497 65 s*
condo 497 69 s*
condo 497 73 s*
place School and Clinic 18 | Q | 365 83 13 9
school 365 84 s
hospital 371 83 s
place Night Out 13 | V | 380 81 13 11
cinema 380 81 s
karaoke 387 81 s
bowling 380 88 s
futsal 387 87 s
place Night Out 14 | V | 395 80 13 11
futsal 395 80 s
bowling 402 81 s
cinema 402 86 s
karaoke 395 87 s
place Food Court 20 | D | 410 83 14 9
hawker 410 87 s
mamak 418 83 s
mamak 419 88 s
place Park 22 | P | 445 81 14 11
gym 445 85 s
park 451 81 s
place Condos 11 | C | 461 80 14 10
condo 461 80 e*
condo 466 81 e*
condo 471 80 e*
place Condos 12 | C | 477 83 14 9
condo 477 83 s
condo 482 83 s*
condo 482 88 s*
place Condos 13 | C | 493 80 13 10
condo 493 80 s
condo 498 81 s
condo 503 80 s
place Night Out 15 | V | 349 97 20 10
cinema 349 102 s
karaoke 356 103 s
bowling 363 102 s
futsal 357 97 s
place Night Out 16 | V | 370 96 13 11
cinema 370 96 s
karaoke 377 96 s
bowling 370 103 s
futsal 377 102 s
place Park 23 | P | 384 96 14 11
park 384 96 s
gym 393 98 s
place Food Court 21 | D | 403 96 12 11
hawker 403 96 s
mamak 403 103 s
mamak 411 97 e
place Food Court 22 | D | 417 97 13 10
mamak 417 97 s
hawker 423 97 s
mamak 419 103 s
place Park 24 | P | 431 96 14 11
gym 431 100 s
park 437 96 s
place Shophouses 23 | S | 446 96 15 11
shoplot 458 96 e
shoplot 458 100 e
shoplot 446 104 s
shoplot 450 104 s
shoplot 454 104 s
shoplot 450 97 s
place Condos 14 | C | 462 96 9 11
condo 462 96 s*
condo 462 100 s*
condo 462 104 s*
place Golf Club | Z | 492 96 14 11
golf 492 96 s
place Night Out 17 | V | 343 111 13 11
futsal 343 111 s
bowling 350 112 s
cinema 350 117 s
karaoke 343 118 s
place Night Out 18 | V | 362 111 20 10
cinema 362 116 s
karaoke 369 117 s
bowling 376 116 s
futsal 370 111 s
place School and Clinic 19 | Q | 383 115 13 8
hospital 383 115 s
school 391 115 s
place Worship Row 14 | J | 397 114 19 9
tokong 397 114 s
gereja 397 120 s
masjid 403 114 s
kuil 411 117 s
place Condos 15 | C | 421 113 14 10
condo 421 113 e*
condo 426 114 e*
condo 431 113 e*
place Food Court 23 | D | 436 114 14 9
hawker 436 118 s
mamak 444 114 s
mamak 445 119 s
place Shophouses 24 | S | 455 111 12 10
shoplot 455 111 s
shoplot 459 111 s
shoplot 463 111 s
shoplot 455 118 s
shoplot 459 118 s
shoplot 463 118 s
place Condos 16 | C | 468 114 14 9
condo 468 114 s
condo 473 114 s*
condo 473 119 s*
place Condos 17 | C | 483 111 13 10
condo 483 111 s
condo 488 112 s
condo 493 111 s
place Condos 18 | C | 497 112 9 11
condo 497 112 s*
condo 497 116 s*
condo 497 120 s*
place Night Out 19 | V | 361 127 13 11
cinema 361 127 s
karaoke 368 127 s
bowling 361 134 s
futsal 368 133 s
place Night Out 20 | V | 375 127 13 11
futsal 375 127 s
bowling 382 128 s
cinema 382 133 s
karaoke 375 134 s
place Shophouses 25 | S | 389 127 12 10
shoplot 389 127 s
shoplot 393 127 s
shoplot 397 127 s
shoplot 389 134 s
shoplot 393 134 s
shoplot 397 134 s
place Park 25 | P | 420 127 14 11
park 420 127 s
gym 429 129 s
place Condos 19 | C | 438 127 14 10
condo 438 127 e*
condo 443 128 e*
condo 448 127 e*
place Food Court 24 | D | 453 127 12 11
hawker 453 127 s
mamak 453 134 s
mamak 461 128 e
place School and Clinic 20 | Q | 470 129 16 9
school 470 130 s*
hospital 479 129 s
place Worship Row 15 | J | 487 127 19 10
masjid 487 127 s
tokong 495 127 s
kuil 495 133 s
gereja 501 130 s
place Park 26 | P | 327 143 14 11
gym 327 147 s
park 333 143 s
place Worship Row 16 | J | 343 142 19 10
masjid 343 142 s
tokong 351 142 s
kuil 351 148 s
gereja 357 145 s
place Mall 5 | M | 363 145 11 9
mall 363 145 s
shoplot 370 145 s
shoplot 370 151 s
place Night Out 21 | V | 379 142 13 11
cinema 379 142 s
karaoke 386 142 s
bowling 379 149 s
futsal 386 148 s
place Park 27 | P | 394 143 14 11
park 394 143 s
gym 403 145 s
place Food Court 25 | D | 409 142 13 10
mamak 409 142 s
hawker 415 142 s
mamak 411 148 s
place Park 28 | P | 423 143 14 11
gym 423 147 s
park 429 143 s
place Food Court 26 | D | 438 145 14 9
hawker 438 149 s
mamak 446 145 s
mamak 447 150 s
place Condos 20 | C | 457 143 9 11
condo 457 143 s*
condo 457 147 s*
condo 457 151 s*
place Shophouses 26 | S | 468 142 12 10
shoplot 468 142 s
shoplot 472 142 s
shoplot 476 142 s
shoplot 468 149 s
shoplot 472 149 s
shoplot 476 149 s
place Condos 21 | C | 482 143 9 11
condo 482 143 s*
condo 482 147 s*
condo 482 151 s*
place Mall 6 | M | 326 161 9 10
mall 326 161 s*
shoplot 326 168 s
shoplot 330 168 s
place School and Clinic 21 | Q | 354 160 13 9
school 354 161 s
hospital 360 160 s
place Night Out 22 | V | 368 160 13 11
cinema 368 160 s
karaoke 375 160 s
bowling 368 167 s
futsal 375 166 s
place Night Out 23 | V | 382 160 13 11
futsal 382 160 s
bowling 389 161 s
cinema 389 166 s
karaoke 382 167 s
place Shophouses 27 | S | 400 160 15 11
shoplot 412 160 e
shoplot 412 164 e
shoplot 400 168 s
shoplot 404 168 s
shoplot 408 168 s
shoplot 404 161 s
place Night Out 24 | V | 416 160 13 11
cinema 416 160 s
karaoke 423 160 s
bowling 416 167 s
futsal 423 166 s
place Condos 22 | C | 434 160 9 11
condo 434 160 s*
condo 434 164 s*
condo 434 168 s*
place Condos 23 | C | 444 160 9 11
condo 444 160 s*
condo 444 164 s*
condo 444 168 s*
place Condos 24 | C | 473 160 9 11
condo 473 160 s*
condo 473 164 s*
condo 473 168 s*
place Condos 25 | C | 483 160 9 11
condo 483 160 s*
condo 483 164 s*
condo 483 168 s*
place School and Clinic 22 | Q | 493 163 13 8
hospital 493 163 s
school 501 163 s
place Mall 7 | M | 327 178 11 9
mall 327 178 s
shoplot 334 178 s
shoplot 334 184 s
place Night Out 25 | V | 356 176 13 11
cinema 356 176 s
karaoke 363 176 s
bowling 356 183 s
futsal 363 182 s
place Park 29 | P | 387 176 14 11
park 387 176 s
gym 396 178 s
place Night Out 26 | V | 403 175 13 11
futsal 403 175 s
bowling 410 176 s
cinema 410 181 s
karaoke 403 182 s
place Food Court 27 | D | 418 176 12 11
hawker 418 176 s
mamak 418 183 s
mamak 426 177 e
place School and Clinic 23 | Q | 432 178 16 9
school 432 179 s*
hospital 441 178 s
place Food Court 28 | D | 450 177 13 10
mamak 450 177 s
hawker 456 177 s
mamak 452 183 s
place Condos 26 | C | 465 175 9 11
condo 465 175 s*
condo 465 179 s*
condo 465 183 s*
place Bungalow Hill | B | 476 177 13 10
bungalow 476 177 s
bungalow 483 178 s
bungalow 477 183 s
bungalow 484 183 s
place Golf Club 2 | Z | 491 175 14 11
golf 491 175 s
place School and Clinic 24 | Q | 326 193 13 9
school 326 194 s
hospital 332 193 s
place Night Out 27 | V | 340 191 20 10
cinema 340 196 s
karaoke 347 197 s
bowling 354 196 s
futsal 348 191 s
place Park 30 | P | 361 191 14 11
gym 361 195 s
park 367 191 s
place Food Court 29 | D | 379 191 14 9
hawker 379 195 s
mamak 387 191 s
mamak 388 196 s
place Park 31 | P | 394 191 14 11
park 394 191 s
gym 403 193 s
place Shophouses 28 | S | 412 192 12 10
shoplot 412 192 s
shoplot 416 192 s
shoplot 420 192 s
shoplot 412 199 s
shoplot 416 199 s
shoplot 420 199 s
place Worship Row 17 | J | 425 191 19 9
tokong 425 191 s
gereja 425 197 s
masjid 431 191 s
kuil 439 194 s
place Condos 27 | C | 445 192 14 10
condo 445 192 e*
condo 450 193 e*
condo 455 192 e*
place Condos 28 | C | 464 191 14 9
condo 464 191 s
condo 469 191 s*
condo 469 196 s*
place Bungalow Hill 2 | B | 479 191 12 11
bungalow 479 191 e
bungalow 485 191 s
bungalow 479 198 s
bungalow 486 197 e
place Worship Row 18 | J | 340 208 19 10
masjid 340 208 s
tokong 348 208 s
kuil 348 214 s
gereja 354 211 s
place Night Out 28 | V | 361 206 13 11
cinema 361 206 s
karaoke 368 206 s
bowling 361 213 s
futsal 368 212 s
place Park 32 | P | 395 207 14 11
gym 395 211 s
park 401 207 s
place Condos 29 | C | 410 206 13 10
condo 410 206 s
condo 415 207 s
condo 420 206 s
place Food Court 30 | D | 428 207 12 11
hawker 428 207 s
mamak 428 214 s
mamak 436 208 e
place Condos 30 | C | 441 206 9 11
condo 441 206 s*
condo 441 210 s*
condo 441 214 s*
place Condos 31 | C | 451 207 9 11
condo 451 207 s*
condo 451 211 s*
condo 451 215 s*
place Bungalow Hill 3 | B | 461 206 12 11
bungalow 461 206 e
bungalow 467 206 s
bungalow 461 213 s
bungalow 468 212 e
place Bungalow Hill 4 | B | 493 208 13 10
bungalow 493 208 s
bungalow 500 209 s
bungalow 494 214 s
bungalow 501 214 s
place Night Out 29 | V | 340 222 13 11
futsal 340 222 s
bowling 347 223 s
cinema 347 228 s
karaoke 340 229 s
place Night Out 30 | V | 355 222 20 10
cinema 355 227 s
karaoke 362 228 s
bowling 369 227 s
futsal 363 222 s
place Food Court 31 | D | 380 222 13 10
mamak 380 222 s
hawker 386 222 s
mamak 382 228 s
place Shophouses 29 | S | 395 223 12 10
shoplot 395 223 s
shoplot 399 223 s
shoplot 403 223 s
shoplot 395 230 s
shoplot 399 230 s
shoplot 403 230 s
place School and Clinic 25 | Q | 409 225 13 8
hospital 409 225 s
school 417 225 s
place Condos 32 | C | 427 224 14 9
condo 427 224 s
condo 432 224 s*
condo 432 229 s*
place Bungalow Hill 5 | B | 442 222 12 11
bungalow 442 222 e
bungalow 448 222 s
bungalow 442 229 s
bungalow 449 228 e
place Golf Club 3 | Z | 458 222 14 11
golf 458 222 s
place Bungalow Hill 6 | B | 473 224 19 9
bungalow 473 224 s
bungalow 480 224 s
bungalow 487 225 s
bungalow 477 229 s
place Bungalow Hill 7 | B | 493 222 13 10
bungalow 493 222 s
bungalow 500 223 s
bungalow 494 228 s
bungalow 501 228 s
place Night Out 31 | V | 356 238 13 11
cinema 356 238 s
karaoke 363 238 s
bowling 356 245 s
futsal 363 244 s
place Night Out 32 | V | 386 238 13 11
futsal 386 238 s
bowling 393 239 s
cinema 393 244 s
karaoke 386 245 s
place Park 33 | P | 404 237 14 11
park 404 237 s
gym 413 239 s
place Food Court 32 | D | 420 240 14 9
hawker 420 244 s
mamak 428 240 s
mamak 429 245 s
place Worship Row 19 | J | 435 237 19 10
masjid 435 237 s
tokong 443 237 s
kuil 443 243 s
gereja 449 240 s
place Condos 33 | C | 455 239 13 10
condo 455 239 s
condo 460 240 s
condo 465 239 s
place Bungalow Hill 8 | B | 473 238 12 11
bungalow 473 238 e
bungalow 479 238 s
bungalow 473 245 s
bungalow 480 244 e
place Bungalow Hill 9 | B | 487 240 19 9
bungalow 487 240 s
bungalow 494 240 s
bungalow 501 241 s
bungalow 491 245 s
place Park 34 | P | 360 253 14 11
gym 360 257 s
park 366 253 s
place Bungalow Hill 10 | B | 405 253 13 10
bungalow 405 253 s
bungalow 412 254 s
bungalow 406 259 s
bungalow 413 259 s
place Bungalow Hill 11 | B | 420 253 12 11
bungalow 420 253 e
bungalow 426 253 s
bungalow 420 260 s
bungalow 427 259 e
place Hill 11 | m | 434 253 14 11
hill 434 253 s
place Bungalow Hill 12 | B | 455 255 19 9
bungalow 455 255 s
bungalow 462 255 s
bungalow 469 256 s
bungalow 459 260 s
place Bungalow Hill 13 | B | 476 253 13 10
bungalow 476 253 s
bungalow 483 254 s
bungalow 477 259 s
bungalow 484 259 s
place Hill 12 | m | 491 253 14 11
hill 491 253 s
place Lake 14 | k | 380 269 14 11
lake 380 269 s
place School and Clinic 26 | Q | 397 271 16 9
school 397 272 s*
hospital 406 271 s
place Park 35 | P | 421 268 14 11
park 421 268 s
gym 430 270 s
place Lake 15 | k | 438 269 14 11
lake 438 269 s
place Lake 16 | k | 454 268 14 11
lake 454 268 s
place Bungalow Hill 14 | B | 475 269 12 11
bungalow 475 269 e
bungalow 481 269 s
bungalow 475 276 s
bungalow 482 275 e
place Hill 13 | m | 490 268 14 11
hill 490 268 s
place Lake 17 | k | 380 284 14 11
lake 380 284 s
place Lake 18 | k | 396 284 14 11
lake 396 284 s
place Bungalow Hill 15 | B | 412 286 19 9
bungalow 412 286 s
bungalow 419 286 s
bungalow 426 287 s
bungalow 416 291 s
place Bungalow Hill 16 | B | 438 284 13 10
bungalow 438 284 s
bungalow 445 285 s
bungalow 439 290 s
bungalow 446 290 s
place Hill 14 | m | 454 284 14 11
hill 454 284 s
place Bungalow Hill 17 | B | 475 284 12 11
bungalow 475 284 e
bungalow 481 284 s
bungalow 475 291 s
bungalow 482 290 e
place Hill 15 | m | 490 284 14 11
hill 490 284 s
place Wood 7 | f | 395 300 14 11
forest 395 300 s
place Wood 8 | f | 414 299 14 11
forest 414 299 s
place Hill 16 | m | 438 299 14 11
hill 438 299 s
place Wood 9 | f | 454 300 14 11
forest 454 300 s
place Wood 10 | f | 475 300 14 11
forest 475 300 s
place Wood 11 | f | 491 299 14 11
forest 491 299 s

# plots the town grows on, in the order they are built
grow 219 161 palm
grow 223 223 scrub
grow 98 176 forest
grow 189 269 palm
grow 136 112 scrub
grow 218 81 forest
grow 76 176 palm
grow 129 238 scrub
grow 191 300 forest
grow 157 50 palm
grow 98 223 scrub
grow 336 160 forest
grow 340 175 palm
grow 117 81 scrub
grow 219 34 forest
grow 257 269 palm
grow 150 35 scrub
grow 327 127 forest
grow 98 253 palm
grow 292 254 scrub
grow 371 175 forest
grow 327 112 palm
grow 343 127 scrub
grow 9 176 forest
grow 22 191 palm
grow 257 35 scrub
grow 45 96 forest
grow 290 285 palm
grow 380 206 scrub
grow 77 50 forest
grow 349 81 palm
grow 371 237 scrub
grow 405 127 forest
grow 306 19 palm
grow 454 160 scrub
grow 380 253 forest
grow 381 49 palm
grow 429 80 scrub
grow 492 142 forest
grow 492 191 palm
grow 478 206 scrub
grow 476 96 forest
grow 489 49 palm

# trees
palm 381.4 5.4
bush 353.4 6.4
bush 380.4 9.4
palm 351.4 11.4
palm 378.4 14.4
bush 350.4 15.4
bush 376.4 18.4
palm 348.4 20.4
palm 374.4 23.4
bush 346.4 24.4
bush 372.4 27.4
palm 343.4 29.4
bush 368.4 36.4
palm 339.4 38.4
palm 365.4 41.4
bush 336.4 42.4
palm 334.4 47.4
palm 360.4 50.4
bush 331.4 51.4
bush 358.4 54.4
palm 328.4 56.4
palm 355.4 59.4
bush 326.4 60.4
bush 353.4 63.4
palm 323.4 65.4
palm 350.4 68.4
bush 321.4 69.4
bush 347.4 72.4
palm 318.4 74.4
bush 315.4 78.4
bush 341.4 81.4
palm 311.4 83.4
palm 337.4 86.4
bush 308.4 87.4
bush 334.4 90.4
bush 302.4 96.4
bush 328.4 99.4
palm 298.4 101.4
palm 324.4 104.4
bush 295.4 105.4
palm 292.4 110.4
palm 318.4 113.4
bush 290.4 114.4
bush 316.4 117.4
palm 287.4 119.4
palm 314.4 122.4
palm 283.4 128.4
palm 310.4 131.4
bush 282.4 132.4
bush 309.4 135.4
palm 280.4 137.4
palm 307.4 140.4
bush 306.4 144.4
palm 278.4 146.4
palm 306.4 149.4
bush 277.4 150.4
bush 305.4 153.4
bush 304.4 162.4
palm 276.4 164.4
palm 304.4 167.4
bush 276.4 168.4
bush 304.4 171.4
palm 276.4 173.4
palm 304.4 176.4
bush 276.4 177.4
bush 305.4 180.4
palm 277.4 182.4
palm 305.4 185.4
bush 278.4 186.4
palm 279.4 191.4
palm 308.4 194.4
bush 280.4 195.4
bush 309.4 198.4
palm 282.4 200.4
palm 311.4 203.4
bush 283.4 204.4
bush 313.4 207.4
palm 286.4 209.4
palm 315.4 212.4
bush 288.4 213.4
bush 318.4 216.4
bush 293.4 222.4
bush 323.4 225.4
palm 296.4 227.4
palm 326.4 230.4
bush 299.4 231.4
bush 329.4 234.4
palm 302.4 236.4
palm 332.4 239.4
bush 305.4 240.4
bush 335.4 243.4
palm 308.4 245.4
palm 338.4 248.4
bush 340.4 252.4
palm 314.4 254.4
palm 343.4 257.4
bush 316.4 258.4
bush 346.4 261.4
palm 319.4 263.4
bush 322.4 267.4
bush 352.4 270.4
palm 326.4 272.4
palm 356.4 275.4
bush 329.4 276.4
bush 359.4 279.4
palm 363.4 284.4
bush 336.4 285.4
bush 366.4 288.4
palm 339.4 290.4
palm 370.4 293.4
bush 342.4 294.4
bush 372.4 297.4
palm 346.4 299.4
palm 375.4 302.4
bush 348.4 303.4
bush 378.4 306.4
palm 351.4 308.4
palm 380.4 311.4
bush 353.4 312.4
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
rain 382.3 2.3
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
rain 99.3 4.3
rain 103.5 4.5
palm 111.4 4.5
rain 119.3 4.3
rain 123.5 4.5
palm 131.4 4.5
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
rain 283.5 4.5
palm 291.4 4.5
rain 299.3 4.3
rain 303.5 4.5
rain 320.3 4.3
rain 323.5 4.5
palm 331.4 4.5
rain 339.3 4.3
rain 343.5 4.5
rain 384.5 5.5
palm 391.4 4.5
rain 399.3 4.3
rain 403.5 4.5
palm 411.4 4.5
palm 432.4 4.5
rain 439.3 4.3
rain 443.5 4.5
palm 451.4 4.5
rain 459.3 4.3
rain 479.3 4.3
rain 483.5 4.5
palm 491.4 4.5
rain 499.3 4.3
rain 503.5 4.5
rain 1.5 7.5
rain 5.3 7.3
rain 81.5 7.5
palm 134.4 7.5
rain 201.5 7.5
palm 253.4 7.5
rain 285.3 7.3
rain 305.3 7.3
rain 341.5 7.5
rain 345.3 7.3
rain 385.3 8.4
palm 393.4 7.5
rain 401.5 7.5
rain 405.3 7.3
palm 413.4 7.5
palm 433.4 7.5
rain 441.5 7.5
rain 445.3 7.3
palm 453.4 7.5
rain 481.5 7.5
rain 485.3 7.3
palm 493.4 7.5
rain 501.5 7.5
rain 505.3 7.3
rain 3.3 10.4
palm 80.4 10.5
rain 115.5 10.6
palm 119.4 10.5
palm 200.4 10.5
rain 203.3 10.4
palm 220.4 10.5
rain 235.5 10.6
palm 320.4 10.5
palm 339.4 10.5
rain 343.3 10.4
rain 383.3 11.4
rain 395.5 10.6
palm 399.4 10.5
rain 403.3 10.4
rain 415.5 10.6
rain 435.5 10.6
palm 439.4 10.5
rain 443.3 10.4
rain 455.5 10.6
palm 459.4 10.5
palm 479.4 10.5
rain 483.3 10.4
rain 495.5 10.6
palm 499.4 10.5
rain 503.3 10.4
rain 379.5 17.6
palm 1.4 19.4
rain 9.3 19.4
rain 13.5 19.6
palm 21.4 19.4
palm 62.4 19.4
rain 74.5 19.6
palm 101.4 19.4
rain 109.3 19.4
rain 113.5 19.6
rain 149.3 19.4
rain 153.5 19.6
palm 161.4 19.4
palm 221.4 19.4
rain 229.3 19.4
palm 281.4 19.4
palm 341.4 19.4
palm 381.4 20.4
palm 401.4 19.4
palm 422.4 19.4
rain 469.3 19.4
rain 510.3 19.4
palm 23.4 22.4
rain 91.5 22.6
rain 155.3 22.4
palm 343.4 22.4
palm 404.4 22.4
palm 463.4 22.4
palm 504.4 22.4
rain 6.5 25.6
rain 45.5 25.6
rain 74.3 25.4
rain 205.5 25.6
rain 213.3 26.4
rain 386.5 25.6
rain 405.5 25.6
rain 445.5 25.6
palm 469.4 25.4
rain 486.5 25.6
rain 505.5 25.6
palm 510.4 25.4
rain 1.3 31.4
rain 510.5 31.6
rain 23.5 34.5
rain 40.3 34.3
rain 43.5 34.5
palm 51.4 34.4
rain 99.3 34.3
rain 103.5 34.5
palm 111.4 34.4
rain 119.3 34.3
rain 123.5 34.5
palm 132.4 34.4
rain 139.3 34.3
rain 143.5 34.5
palm 191.4 34.4
rain 199.3 34.3
palm 211.4 34.4
palm 272.4 34.4
rain 279.3 34.3
rain 283.5 34.5
rain 304.5 34.5
rain 323.5 34.5
palm 331.4 34.4
rain 339.3 34.3
palm 371.4 34.4
rain 379.3 34.3
rain 404.5 34.5
rain 444.5 34.5
rain 463.5 34.5
rain 504.5 34.5
rain 1.5 37.5
rain 6.3 37.3
rain 165.3 37.3
rain 182.5 37.5
rain 305.3 37.3
rain 325.3 37.3
palm 333.4 37.4
palm 373.4 37.4
rain 381.5 37.5
rain 386.3 37.3
rain 405.3 37.3
rain 422.5 37.5
rain 445.3 37.3
rain 486.3 37.3
rain 505.3 37.3
rain 23.3 40.3
rain 75.5 40.5
rain 323.3 40.3
rain 375.5 40.5
palm 379.4 40.4
rain 404.3 40.3
rain 444.3 40.3
rain 463.3 40.3
rain 504.3 40.3
rain 331.3 46.3
palm 1.4 49.4
rain 9.3 50.3
rain 13.5 50.5
palm 21.4 50.4
rain 29.3 50.3
rain 33.5 50.5
palm 101.4 50.4
rain 109.3 50.3
rain 113.5 50.5
palm 121.4 50.4
rain 129.3 50.3
rain 133.5 50.5
palm 141.4 50.4
rain 149.3 50.3
rain 189.3 50.3
rain 193.5 50.5
palm 221.4 50.4
rain 253.5 50.5
palm 261.4 50.4
rain 269.3 50.3
rain 289.3 50.3
rain 293.5 50.5
palm 301.4 50.4
rain 369.3 49.3
rain 373.5 49.5
rain 414.5 49.5
palm 421.4 49.4
rain 429.3 49.3
rain 433.5 49.5
palm 441.4 49.4
rain 449.3 49.3
palm 461.4 49.4
rain 469.3 49.3
rain 473.5 49.5
palm 481.4 49.4
rain 510.3 49.3
rain 16.3 52.3
palm 23.4 53.4
rain 112.5 53.5
rain 116.3 52.3
palm 124.4 52.4
rain 131.5 53.5
rain 155.3 52.3
rain 271.5 53.5
rain 276.3 52.3
rain 291.5 53.5
rain 295.3 53.3
palm 303.4 53.4
palm 323.4 52.4
rain 396.3 52.3
rain 455.3 52.3
palm 463.4 52.4
rain 475.3 52.3
palm 483.4 52.4
palm 504.4 52.4
rain 6.5 55.5
rain 134.3 55.3
palm 150.4 55.4
rain 225.5 56.5
palm 229.4 56.4
rain 233.3 56.3
rain 325.5 55.5
rain 414.3 55.3
rain 433.3 55.3
palm 450.4 55.4
rain 473.3 55.3
rain 485.5 55.5
rain 505.5 55.5
palm 510.4 55.4
rain 1.3 61.3
rain 361.3 61.3
rain 510.5 61.5
rain 23.5 65.5
palm 31.4 65.5
rain 43.5 65.5
palm 51.4 65.5
rain 59.3 65.3
rain 63.5 65.5
rain 119.3 65.3
rain 139.3 65.3
rain 143.5 65.5
rain 159.3 65.3
rain 163.5 65.5
palm 171.4 65.5
rain 203.5 65.5
palm 211.4 65.5
rain 243.5 65.5
palm 251.4 65.5
palm 271.4 65.5
palm 291.4 65.5
rain 303.5 65.5
palm 311.4 65.5
rain 319.3 65.3
rain 359.3 64.3
rain 383.5 65.5
rain 404.5 65.5
rain 419.3 65.3
rain 423.5 65.5
rain 439.3 65.3
rain 443.5 65.5
palm 451.4 65.5
rain 459.3 65.3
rain 463.5 65.5
palm 491.4 65.5
rain 1.5 67.5
palm 34.4 67.5
rain 42.5 68.5
rain 46.3 67.3
rain 61.5 68.5
rain 66.3 67.3
rain 162.5 68.5
rain 166.3 67.3
rain 206.3 67.3
palm 254.4 67.5
rain 265.3 67.3
rain 301.5 68.5
rain 306.3 67.3
palm 314.4 67.5
palm 353.4 67.5
rain 361.5 67.5
rain 366.3 67.3
rain 386.3 67.3
rain 421.5 68.5
rain 426.3 67.3
rain 441.5 68.5
rain 446.3 67.3
palm 453.4 68.5
rain 461.5 68.5
rain 43.3 71.3
palm 59.4 71.5
rain 64.3 70.3
palm 79.4 71.5
rain 195.5 70.5
palm 199.4 70.5
rain 223.3 71.3
rain 275.5 70.5
rain 304.3 70.3
rain 315.5 70.5
rain 355.5 70.5
palm 359.4 70.5
rain 404.3 70.3
rain 444.3 70.3
palm 459.4 71.5
rain 463.3 71.3
palm 480.4 71.5
rain 79.5 76.5
rain 91.3 76.3
rain 112.3 76.3
palm 115.4 76.5
rain 119.5 76.5
rain 131.3 76.3
palm 135.4 76.5
rain 139.5 76.5
rain 279.5 76.5
rain 291.3 76.3
palm 295.4 76.5
rain 311.3 76.3
palm 1.4 79.5
palm 301.4 79.5
rain 309.3 79.3
rain 369.3 80.3
rain 373.5 80.5
rain 409.3 80.3
rain 413.5 80.5
palm 421.4 80.5
rain 449.3 80.3
palm 481.4 80.5
rain 489.3 80.3
rain 510.3 79.3
rain 56.3 82.3
palm 63.4 82.5
rain 71.5 82.5
rain 75.3 82.3
rain 111.5 82.5
rain 115.3 82.3
rain 132.5 82.5
palm 163.4 82.5
rain 171.5 82.5
rain 175.3 82.3
rain 251.5 82.5
palm 264.4 82.5
palm 283.4 82.5
palm 303.4 82.5
palm 364.4 82.5
rain 411.5 83.5
rain 416.3 82.3
palm 444.4 82.5
rain 6.5 85.5
rain 33.3 85.3
rain 114.3 85.3
rain 165.5 85.5
palm 169.4 85.5
rain 233.3 86.3
rain 245.5 85.5
palm 249.4 85.5
rain 305.5 85.5
rain 414.3 85.3
palm 510.4 85.5
rain 1.3 91.3
palm 6.4 91.5
palm 26.4 91.5
rain 49.5 91.5
rain 61.3 91.3
palm 65.4 91.5
rain 109.5 91.5
rain 149.5 91.5
rain 201.3 91.3
rain 209.5 91.5
rain 301.3 91.3
palm 305.4 91.5
rain 341.3 91.3
rain 461.3 91.3
palm 465.4 91.5
rain 469.5 91.5
rain 501.3 91.3
palm 505.4 91.5
rain 510.5 91.5
rain 1.5 97.5
rain 6.3 97.3
palm 13.4 97.5
rain 21.5 97.5
rain 61.5 97.5
rain 65.3 97.3
palm 73.4 97.5
rain 81.5 97.5
rain 85.3 97.3
palm 153.4 97.5
rain 165.3 97.3
palm 173.4 97.5
rain 181.5 97.5
rain 221.5 97.5
rain 225.3 97.3
rain 241.5 97.5
rain 245.3 97.3
palm 273.4 97.5
rain 281.5 97.5
rain 285.3 97.3
palm 293.4 97.5
palm 333.4 97.5
rain 341.5 97.5
palm 353.4 97.5
rain 365.3 97.3
palm 433.4 97.5
rain 446.3 97.3
rain 43.3 100.3
rain 83.3 100.3
rain 123.3 101.3
rain 136.5 100.5
palm 139.4 100.5
palm 180.4 100.5
palm 199.4 100.5
palm 279.4 100.5
rain 283.3 100.3
rain 295.5 100.5
rain 335.5 100.5
palm 339.4 100.5
rain 343.3 100.3
rain 355.5 100.5
rain 364.3 100.3
rain 455.5 100.5
rain 11.3 107.3
palm 15.4 106.5
rain 60.5 106.5
rain 139.5 106.5
palm 215.4 106.5
rain 219.5 106.5
palm 255.4 107.5
rain 259.5 106.5
rain 271.3 106.3
rain 279.5 106.5
rain 291.3 106.3
rain 331.3 106.3
palm 335.4 106.5
rain 339.5 106.5
palm 395.4 106.5
rain 411.3 106.3
palm 415.4 106.5
rain 459.5 106.5
palm 1.4 109.5
palm 281.4 109.5
rain 289.3 109.3
palm 321.4 109.5
rain 510.3 109.3
rain 11.5 112.5
rain 15.3 112.3
palm 23.4 112.5
palm 103.4 112.5
rain 111.5 112.5
palm 163.4 112.5
rain 216.3 112.3
palm 223.4 112.5
palm 283.4 112.5
palm 363.4 112.5
palm 383.4 112.5
rain 391.5 112.5
rain 395.3 112.3
palm 403.4 112.5
rain 411.5 112.5
rain 415.3 112.3
rain 435.3 112.3
palm 443.4 112.5
rain 471.5 112.5
rain 475.3 112.3
rain 13.3 115.3
rain 34.3 115.3
palm 89.4 115.5
rain 113.3 115.3
rain 165.5 115.5
rain 285.5 115.5
rain 413.3 115.3
rain 454.3 115.3
rain 465.5 116.5
palm 510.4 115.5
rain 1.3 121.3
palm 25.4 122.5
rain 30.5 122.5
palm 65.4 121.5
rain 69.5 121.5
rain 129.5 121.5
rain 181.3 121.3
rain 241.3 121.3
palm 245.4 121.5
rain 281.3 121.3
palm 285.4 122.5
rain 321.3 121.3
rain 361.3 122.3
rain 369.5 122.5
rain 381.3 121.3
palm 486.4 121.5
rain 510.5 121.5
rain 1.5 127.5
palm 34.4 127.5
rain 41.5 127.5
rain 45.3 127.3
rain 65.3 127.3
rain 101.5 127.5
rain 105.3 127.3
palm 113.4 127.5
rain 141.5 127.5
rain 145.3 127.3
palm 153.4 127.5
rain 161.5 127.5
rain 165.3 127.3
palm 193.4 127.5
rain 201.5 127.5
rain 205.3 127.3
rain 221.5 127.5
rain 225.3 127.3
rain 241.5 127.5
rain 261.5 127.5
rain 265.3 127.3
palm 273.4 127.5
palm 313.4 127.5
rain 321.5 127.5
palm 433.4 127.5
palm 473.4 127.5
rain 481.5 127.5
rain 485.3 127.3
rain 501.5 127.5
rain 505.3 127.3
palm 19.4 130.5
rain 23.3 131.4
palm 79.4 130.5
rain 83.3 130.4
palm 99.4 130.5
rain 103.3 130.4
rain 115.5 130.6
rain 155.5 130.6
rain 195.5 130.6
rain 204.3 130.4
rain 223.3 130.4
palm 239.4 130.5
rain 255.5 130.6
palm 279.4 130.5
rain 315.5 130.6
palm 319.4 130.5
rain 19.5 136.6
rain 31.3 137.4
palm 216.4 137.5
rain 220.5 136.6
rain 239.5 136.6
rain 312.3 136.4
palm 315.4 136.5
rain 319.5 136.6
rain 431.3 137.4
rain 439.5 137.6
rain 451.3 137.4
rain 459.5 136.6
rain 471.3 136.4
palm 476.4 136.5
rain 492.3 137.4
palm 1.4 139.5
rain 310.3 139.4
rain 313.5 139.6
palm 321.4 139.5
rain 510.3 139.4
palm 3.4 143.5
rain 11.5 143.6
rain 71.5 143.6
rain 75.3 143.4
rain 91.5 143.6
palm 103.4 143.5
rain 111.5 143.6
rain 131.5 143.6
rain 155.3 143.4
palm 164.4 143.5
rain 271.5 143.6
rain 275.3 143.4
rain 311.5 142.6
rain 315.3 142.4
rain 331.5 142.6
palm 363.4 142.5
rain 371.5 142.6
palm 403.4 142.5
palm 423.4 142.5
palm 443.4 142.5
rain 451.5 142.6
rain 6.5 145.6
rain 14.3 145.4
palm 29.4 146.5
rain 34.3 145.4
palm 50.4 145.5
rain 65.5 145.6
rain 106.5 145.6
palm 109.4 146.5
rain 113.3 146.4
rain 126.5 145.6
palm 129.4 146.5
rain 154.3 146.4
rain 165.5 146.6
rain 266.5 145.6
palm 269.4 146.5
rain 273.3 146.4
palm 309.4 145.5
rain 313.3 145.4
rain 326.5 145.6
palm 329.4 145.5
rain 425.5 145.6
palm 510.4 145.5
rain 1.3 151.4
rain 50.5 151.6
rain 169.5 152.6
rain 181.3 151.4
rain 202.3 152.4
rain 221.3 151.4
rain 229.5 151.6
palm 266.4 151.5
rain 269.5 151.6
rain 309.5 151.6
rain 321.3 151.4
rain 342.3 152.4
rain 349.5 152.6
rain 361.3 151.4
rain 409.5 151.6
rain 421.3 151.4
rain 510.5 151.6
rain 15.5 160.6
palm 19.4 160.5
rain 23.3 160.4
rain 43.3 160.4
rain 55.5 160.6
palm 59.4 160.5
rain 63.3 160.4
rain 75.5 160.6
palm 99.4 160.5
rain 103.3 160.4
rain 143.3 160.4
rain 155.5 160.6
palm 159.4 160.5
rain 163.3 160.4
rain 195.5 160.6
palm 199.4 160.5
rain 215.5 160.6
rain 255.5 160.6
palm 259.4 160.5
rain 275.5 160.6
rain 315.5 160.6
palm 319.4 160.5
palm 399.4 160.5
rain 495.5 160.6
palm 499.4 160.5
rain 503.3 160.4
rain 31.3 166.4
rain 271.3 166.4
rain 311.3 166.4
palm 315.4 166.5
rain 319.5 166.6
rain 399.5 166.6
palm 1.4 169.5
palm 22.4 170.5
rain 50.3 170.4
rain 213.5 170.6
rain 269.3 169.4
rain 273.5 169.6
rain 309.3 169.4
rain 313.5 169.6
palm 321.4 169.5
palm 361.4 170.5
rain 413.5 169.6
rain 510.3 169.4
rain 271.5 172.6
rain 311.5 172.6
rain 315.3 172.4
rain 6.5 176.6
rain 25.5 176.6
palm 29.4 176.5
rain 33.3 176.4
palm 70.4 176.5
rain 73.3 176.4
rain 145.5 176.6
palm 149.4 176.5
rain 165.5 176.6
rain 205.5 176.6
rain 266.5 175.6
palm 269.4 175.5
rain 273.3 175.4
palm 309.4 175.5
rain 313.3 175.4
rain 326.5 175.6
palm 329.4 175.5
rain 333.3 175.4
rain 426.5 175.6
palm 429.4 175.5
rain 433.3 175.4
rain 445.5 175.6
palm 449.4 175.5
rain 453.3 175.4
rain 485.5 175.6
palm 489.4 175.5
palm 510.4 175.5
rain 1.3 181.4
palm 6.4 181.5
rain 149.5 181.6
rain 169.5 181.6
rain 182.3 181.4
rain 209.5 182.6
palm 266.4 181.5
rain 269.5 181.6
rain 309.5 181.6
rain 321.3 181.4
rain 449.5 182.6
rain 489.5 181.6
rain 510.5 181.6
rain 24.5 184.6
rain 40.3 184.4
palm 71.4 184.5
palm 91.4 184.5
palm 131.4 184.5
rain 203.5 184.6
rain 259.3 184.4
palm 271.4 184.5
palm 311.4 184.5
rain 319.3 184.4
rain 400.3 185.4
rain 424.5 184.6
palm 431.4 185.5
rain 439.3 185.4
rain 459.3 184.4
rain 463.5 184.6
rain 1.5 187.6
rain 15.5 191.6
palm 19.4 191.5
palm 59.4 191.5
palm 99.4 191.5
rain 103.3 191.4
rain 115.5 191.6
palm 119.4 191.5
rain 123.3 191.4
rain 135.5 191.6
palm 139.4 191.5
rain 143.3 191.4
rain 175.5 191.6
palm 199.4 191.5
rain 215.5 191.6
palm 219.4 191.5
rain 223.3 191.4
rain 244.3 191.4
rain 255.5 191.6
palm 259.4 191.5
rain 275.5 191.6
rain 315.5 191.6
palm 319.4 191.5
rain 335.5 191.6
palm 339.4 191.5
rain 343.3 191.4
rain 355.5 191.6
palm 359.4 191.5
rain 363.3 191.4
palm 379.4 191.5
rain 383.3 191.4
rain 403.3 191.4
palm 439.4 191.5
rain 443.3 191.4
rain 60.5 196.6
rain 71.3 196.4
palm 75.4 196.5
rain 159.5 196.6
rain 171.3 197.4
palm 176.4 197.5
rain 271.3 196.4
palm 275.4 196.5
rain 312.3 196.4
palm 315.4 196.5
rain 319.5 196.6
rain 412.3 197.4
palm 415.4 197.5
rain 419.5 197.6
palm 1.4 199.5
rain 74.5 199.6
rain 89.3 199.4
rain 113.5 200.6
rain 133.5 200.6
palm 201.4 199.5
rain 214.5 200.6
rain 269.3 199.4
rain 273.5 199.6
rain 313.5 199.6
palm 321.4 199.5
palm 441.4 200.5
rain 469.3 200.4
rain 510.3 199.4
palm 63.4 202.5
rain 71.5 202.6
rain 75.3 202.4
palm 84.4 202.5
rain 91.5 202.6
rain 195.3 202.4
palm 203.4 202.5
rain 211.5 202.6
palm 244.4 202.5
rain 271.5 202.6
rain 275.3 202.4
rain 315.3 202.4
rain 266.5 205.6
palm 269.4 205.5
rain 273.3 205.4
rain 325.5 206.6
palm 329.4 206.5
rain 333.3 206.4
rain 345.5 206.6
palm 349.4 206.5
rain 353.3 206.4
rain 493.3 206.4
rain 505.5 206.6
palm 510.4 205.5
rain 1.3 211.4
rain 21.3 211.4
rain 82.3 211.4
palm 85.4 211.5
rain 89.5 211.6
rain 149.5 211.6
rain 201.3 212.4
rain 221.3 212.4
palm 225.4 212.5
rain 229.5 212.6
rain 241.3 211.4
palm 266.4 211.5
rain 269.5 211.6
rain 281.3 211.4
palm 285.4 212.5
rain 321.3 211.4
palm 325.4 211.5
rain 329.5 211.6
palm 466.4 211.5
rain 510.5 211.6
rain 20.3 214.4
palm 112.4 214.5
rain 163.5 214.6
palm 271.4 214.5
rain 279.3 214.4
rain 283.5 215.6
rain 323.5 214.6
palm 331.4 214.5
rain 359.3 215.4
rain 439.3 214.4
rain 1.5 217.6
rain 162.5 217.6
rain 182.5 217.6
rain 266.3 217.4
palm 273.4 217.5
rain 286.3 217.4
rain 321.5 217.6
rain 325.3 217.4
palm 333.4 217.5
palm 354.4 217.5
palm 413.4 217.5
rain 421.5 217.6
palm 434.4 217.5
palm 15.4 226.5
rain 19.5 226.6
rain 31.3 227.4
palm 35.4 226.5
palm 75.4 227.5
rain 91.3 226.4
palm 115.4 226.5
rain 119.5 226.6
rain 131.3 226.4
palm 135.4 226.5
rain 139.5 226.6
rain 171.3 226.4
rain 179.5 226.6
rain 239.5 226.6
palm 255.4 226.5
rain 291.3 226.4
rain 331.3 226.4
rain 379.5 227.6
palm 1.4 229.5
palm 42.4 229.5
rain 209.3 229.4
rain 213.5 229.6
palm 221.4 229.5
rain 269.3 229.4
rain 293.5 229.6
rain 329.3 229.4
rain 333.5 229.6
rain 389.3 229.4
rain 393.5 229.6
rain 473.5 230.6
rain 510.3 229.4
palm 24.4 232.5
rain 31.5 233.6
rain 35.3 232.4
palm 64.4 232.5
rain 75.3 232.4
rain 91.5 232.6
rain 115.3 232.4
rain 135.3 232.4
rain 155.3 233.4
palm 163.4 233.5
palm 203.4 233.5
rain 256.3 233.4
palm 283.4 232.5
rain 291.5 232.6
rain 295.3 232.4
rain 332.5 232.6
rain 391.5 232.6
palm 483.4 232.5
rain 491.5 232.6
rain 293.3 235.4
rain 333.3 235.4
palm 510.4 235.5
rain 1.3 241.4
rain 61.3 241.4
rain 70.5 241.6
rain 101.3 241.4
rain 109.5 241.6
rain 149.5 241.6
rain 161.3 241.4
palm 165.4 242.5
rain 181.3 241.4
rain 301.3 241.4
rain 341.3 241.4
palm 345.4 241.5
rain 349.5 241.6
rain 421.3 241.4
palm 425.4 241.5
palm 485.4 241.5
rain 510.5 241.6
palm 31.4 244.5
palm 91.4 245.5
palm 112.4 244.5
rain 163.5 245.6
palm 191.4 244.5
rain 199.3 244.4
palm 291.4 244.5
rain 299.3 244.4
rain 303.5 244.6
rain 339.3 244.4
rain 343.5 244.6
palm 451.4 245.5
rain 499.3 245.4
rain 1.5 247.6
rain 62.5 248.6
rain 65.3 247.4
palm 74.4 247.5
rain 181.5 247.6
rain 202.5 248.6
palm 214.4 247.5
palm 233.4 247.5
rain 265.3 247.4
palm 293.4 247.5
rain 301.5 247.6
rain 305.3 247.4
rain 341.5 247.6
rain 345.3 247.4
palm 413.4 247.5
rain 441.5 247.6
palm 453.4 248.5
rain 486.3 247.4
rain 502.5 247.6
rain 505.3 247.4
rain 343.3 250.4
palm 16.4 256.4
rain 40.5 256.6
rain 52.3 256.4
rain 79.5 257.6
rain 91.3 257.4
palm 135.4 256.4
rain 139.5 256.6
rain 152.3 256.4
palm 155.4 256.4
rain 159.5 256.6
rain 191.3 256.4
palm 195.4 256.4
rain 219.5 256.6
rain 311.3 256.4
palm 355.4 256.4
palm 375.4 256.4
palm 395.4 256.4
rain 432.3 256.4
palm 1.4 259.4
rain 10.3 260.4
palm 21.4 260.4
rain 33.5 259.6
rain 113.5 259.6
palm 141.4 259.4
rain 153.5 259.6
palm 161.4 259.4
palm 181.4 259.4
rain 209.3 259.4
palm 221.4 259.4
rain 313.5 259.6
rain 349.3 259.4
rain 453.5 259.6
rain 510.3 259.4
rain 91.5 263.6
rain 135.3 262.4
palm 164.4 262.4
rain 311.5 262.6
rain 315.3 262.4
rain 355.3 262.4
rain 375.3 262.4
rain 395.3 262.4
palm 403.4 262.4
rain 432.5 263.6
rain 455.3 262.4
rain 471.5 262.6
rain 475.3 262.4
rain 313.3 265.4
palm 350.4 265.4
palm 510.4 265.4
rain 1.3 271.4
rain 22.3 271.4
palm 25.4 271.4
rain 29.5 271.6
palm 85.4 271.4
rain 121.3 271.4
palm 125.4 271.4
rain 129.5 271.6
palm 145.4 272.4
rain 150.5 271.6
palm 165.4 271.4
rain 169.5 272.6
rain 181.3 272.4
rain 229.5 271.6
rain 321.3 271.4
rain 361.3 271.4
palm 365.4 271.4
rain 369.5 271.6
palm 505.4 271.4
rain 510.5 271.6
palm 51.4 274.4
rain 60.3 274.4
rain 79.3 274.4
rain 99.3 274.4
rain 103.5 274.6
palm 151.4 274.4
palm 311.4 274.4
rain 319.3 274.4
rain 323.5 274.6
rain 359.3 274.4
rain 363.5 274.6
palm 371.4 274.4
rain 419.3 274.4
rain 480.3 274.4
rain 1.5 277.6
rain 22.5 278.6
rain 41.5 277.6
rain 86.3 277.4
rain 121.5 278.6
rain 166.3 277.4
rain 221.5 277.6
palm 253.4 277.4
palm 293.4 277.4
rain 305.3 278.4
palm 313.4 277.4
rain 321.5 277.6
rain 325.3 277.4
rain 362.5 277.6
rain 365.3 277.4
palm 373.4 277.4
palm 414.4 277.4
palm 434.4 277.4
palm 473.4 277.4
rain 505.3 277.4
rain 51.3 286.4
rain 71.3 286.4
rain 91.3 286.4
rain 151.3 286.4
palm 155.4 286.4
rain 159.5 286.6
rain 211.3 286.4
rain 279.5 286.6
rain 332.3 286.4
rain 371.3 286.4
palm 436.4 286.4
rain 451.3 286.4
palm 1.4 289.4
rain 49.3 289.4
rain 69.3 289.4
palm 82.4 289.4
rain 89.3 289.4
palm 102.4 290.4
rain 109.3 289.4
palm 121.4 289.4
rain 129.3 289.4
rain 189.3 289.4
palm 221.4 289.4
palm 261.4 289.4
rain 333.5 289.6
rain 369.3 289.4
rain 373.5 289.6
rain 473.5 289.6
rain 510.3 289.4
rain 12.5 293.6
rain 15.3 293.4
palm 23.4 293.4
rain 51.5 292.6
rain 71.5 292.6
rain 91.5 292.6
palm 103.4 293.4
rain 131.5 292.6
palm 144.4 293.4
palm 204.4 292.4
palm 244.4 292.4
rain 332.5 292.6
rain 335.3 292.4
rain 411.5 292.6
palm 423.4 292.4
rain 431.5 292.6
rain 436.3 292.4
rain 452.5 292.6
rain 6.5 295.6
rain 26.5 295.6
palm 49.4 295.4
palm 69.4 295.4
palm 89.4 295.4
palm 109.4 295.4
palm 129.4 295.4
palm 150.4 295.4
palm 169.4 295.4
palm 189.4 295.4
rain 205.5 295.6
palm 269.4 295.4
rain 305.5 295.6
rain 325.5 295.6
rain 333.3 295.4
palm 510.4 295.4
rain 1.3 301.4
palm 6.4 301.4
palm 25.4 301.4
rain 42.3 301.4
rain 49.5 301.6
rain 62.3 301.4
rain 69.5 301.6
rain 89.5 301.6
rain 101.3 301.4
palm 105.4 301.4
rain 109.5 301.6
rain 122.3 301.4
rain 169.5 301.6
rain 181.3 301.4
rain 189.5 301.6
palm 206.4 301.4
rain 241.3 301.4
palm 246.4 301.4
palm 265.4 301.4
rain 282.3 301.4
rain 289.5 301.6
rain 309.5 301.6
palm 325.4 301.4
rain 341.3 301.4
palm 345.4 302.4
rain 381.3 301.4
palm 385.4 301.4
rain 410.5 301.6
rain 429.5 301.6
rain 510.5 301.6
rain 24.5 304.6
palm 31.4 305.4
rain 63.5 304.6
palm 71.4 304.4
rain 79.3 305.4
rain 83.5 304.6
palm 91.4 304.4
rain 139.3 304.4
palm 151.4 304.4
rain 159.3 304.4
palm 172.4 304.4
rain 179.3 304.4
rain 224.5 304.6
rain 264.5 304.6
rain 283.5 304.6
palm 332.4 304.4
rain 339.3 304.4
rain 343.5 305.6
rain 383.5 304.6
palm 391.4 304.4
palm 411.4 304.4
palm 431.4 304.4
rain 1.5 307.6
rain 6.3 307.4
rain 25.3 307.4
rain 42.5 307.6
palm 73.4 307.4
rain 141.5 307.6
rain 166.3 307.4
palm 173.4 307.4
rain 181.5 307.6
rain 206.3 307.4
rain 241.5 307.6
rain 246.3 307.4
rain 265.3 307.4
rain 282.5 307.6
rain 325.3 307.4
palm 333.4 307.4
rain 341.5 308.6
rain 346.3 307.4
rain 381.5 307.6
rain 385.3 307.4
palm 393.4 307.4
palm 473.4 307.4
rain 24.3 310.4
rain 36.5 310.6
rain 55.5 310.6
rain 63.3 310.4
rain 104.3 310.4
rain 115.5 310.6
palm 139.4 310.4
palm 159.4 310.4
palm 179.4 310.4
rain 224.3 310.4
rain 264.3 310.4
rain 283.3 310.4
rain 335.5 310.6
palm 339.4 311.4
rain 344.3 310.4
rain 383.3 310.4
rain 436.5 310.6
`);
