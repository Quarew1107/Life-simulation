// Hand-designed map: Farming town, metropolis size (more than 2,000 founders). Drawn as rows of neighbourhoods in tools/map-plans.py and
// measured by tools/draw-maps.py: change the plan there and run it again, not this file. How to read it: js/data/town-maps.js.
//
// The idea: a market town among its fields. Padi and kampung houses lie all around, up and down the small river, with woods
// and hills at the edges and lakes for the water. The town itself is close together where the station road meets the bridge: the
// padang, two or three streets of shophouses, the food courts and the school, with a few terraces and flats behind. The rice mills
// and works stand beside the railway in the west.
LES.TownMaps.add('farming', 'metropolis', `
size 500 317
river 7  0:280 79:215 143:245 203:265 260:230 317:190
centre 229 158

# streets: kind, h (east-west) or v (north-south), x, y, length, width
trunk h 0 155 500 4
street h 3 16 253 2
street h 3 31 494 2
street h 3 47 214 2
street h 3 62 214 2
street h 3 78 201 2
street h 3 93 494 2
street h 3 109 201 2
street h 3 124 494 2
street h 3 140 226 2
street h 3 173 244 2
street h 3 188 494 2
street h 3 204 244 2
street h 3 219 494 2
street h 3 235 227 2
street h 3 250 227 2
street h 3 266 203 2
street h 3 281 494 2
street h 3 297 184 2
street h 3 312 184 2
street h 290 15 207 2
street h 250 46 247 2
street h 236 62 261 2
street h 236 77 261 2
street h 236 108 261 2
street h 255 139 242 2
street h 274 172 223 2
street h 287 203 210 2
street h 260 234 237 2
street h 260 250 237 2
street h 237 265 260 2
street h 213 296 284 2
street h 213 312 284 2
main v 243 16 17 3
street v 51 16 33 2
street v 125 31 18 2
street v 173 31 18 2
main v 214 31 33 3
street v 160 47 17 2
street v 38 47 33 2
street v 55 78 17 2
street v 124 78 17 2
street v 170 78 17 2
street v 40 93 18 2
street v 137 93 18 2
main v 201 62 64 3
street v 123 109 17 2
street v 164 109 17 2
street v 3 16 126 2
street v 53 109 50 2
main v 226 124 35 3
street v 16 140 19 2
street v 145 140 19 2
street v 184 140 19 2
street v 40 155 20 2
street v 120 155 20 2
street v 164 155 20 2
street v 197 155 20 2
street v 62 173 17 2
street v 37 188 18 2
street v 137 188 18 2
street v 169 188 18 2
street v 215 188 18 2
main v 244 155 66 3
street v 182 204 17 2
street v 124 204 33 2
main v 227 219 33 3
street v 130 250 18 2
street v 168 219 64 2
main v 203 250 33 3
street v 150 281 18 2
main v 92 16 301 3
street v 3 155 159 2
street v 50 219 95 2
main v 184 281 33 3
street v 137 297 17 2
street v 290 15 18 2
street v 324 15 18 2
street v 449 15 18 2
street v 357 15 33 2
street v 266 31 17 2
street v 303 31 33 2
street v 436 31 33 2
street v 250 46 18 2
street v 336 46 18 2
street v 270 62 17 2
street v 320 62 17 2
street v 349 62 17 2
street v 307 77 18 2
street v 423 77 18 2
street v 236 62 48 2
street v 456 62 48 2
street v 282 93 17 2
street v 355 93 17 2
street v 443 108 18 2
street v 255 108 33 2
street v 332 108 33 2
street v 426 124 17 2
street v 457 124 35 2
street v 319 139 20 2
street v 366 139 35 2
street v 306 155 19 2
street v 442 155 19 2
street v 274 139 51 2
street v 319 172 18 2
street v 426 172 18 2
street v 462 172 18 2
street v 335 188 17 2
street v 364 188 17 2
street v 287 188 48 2
street v 446 188 48 2
street v 363 219 17 2
street v 316 219 33 2
street v 433 234 18 2
street v 260 234 33 2
street v 295 250 17 2
street v 343 250 17 2
street v 452 250 17 2
street v 277 265 18 2
street v 330 265 18 2
street v 237 265 33 2
street v 439 265 33 2
street v 291 281 17 2
street v 359 281 17 2
main v 395 15 302 3
street v 495 15 299 2
street v 213 296 18 2
street v 267 296 18 2
street v 335 296 18 2
street v 455 296 18 2

# neighbourhoods: name | district letter | x y w h, then what stands in it
place Station Road | N | 0 147 14 8
rail 0 147 s 14x2
station 3 149 s
place Kampung | K | 7 5 14 10
kampung 7 6 s
kampung 12 5 s
kampung 18 6 s
kampung 8 12 s
kampung 13 11 s
kampung 18 12 s
place Padi Fields | A | 23 3 14 11
padi 23 3 s 14x6
kampung 23 11 s
kampung 28 10 s
kampung 34 11 s
place Kampung 2 | K | 42 6 17 9
kampung 42 6 e
kampung 42 11 s
kampung 48 7 s
kampung 49 12 s
kampung 55 6 s
kampung 55 11 e
place School and Clinic | Q | 61 7 13 8
hospital 61 7 s
school 69 7 s
place Padi Fields 2 | A | 76 3 15 11
padi 76 8 s 15x6
kampung 76 3 s
kampung 82 4 s
kampung 88 3 s
place Kampung 3 | K | 111 3 13 11
kampung 111 3 s
kampung 116 3 s
kampung 121 4 s
kampung 111 10 e
kampung 116 11 s
kampung 121 10 s
place Kampung 4 | K | 129 8 19 7
kampung 129 8 s
kampung 134 9 s
kampung 139 8 s
kampung 144 9 s
kampung 131 12 s
kampung 141 12 s
place Padi Fields 3 | A | 164 3 18 10
padi 169 3 s 13x6
kampung 164 3 s
kampung 164 8 s
kampung 173 10 s
place Worship Row | J | 187 5 19 10
masjid 187 5 s
tokong 195 5 s
kuil 195 11 s
gereja 201 8 s
place School and Clinic 2 | Q | 207 6 16 9
school 207 7 s*
hospital 216 6 s
place Padi Fields 4 | A | 243 4 14 11
padi 243 4 s 14x6
kampung 243 12 s
kampung 248 11 s
kampung 254 12 s
place Padi Fields 5 | A | 10 19 15 11
padi 10 24 s 15x6
kampung 10 19 s
kampung 16 20 s
kampung 22 19 s
place Padi Fields 6 | A | 29 19 18 10
padi 34 19 s 13x6
kampung 29 19 s
kampung 29 24 s
kampung 38 26 s
place Kampung 5 | K | 57 19 14 10
kampung 57 20 s
kampung 62 19 s
kampung 68 20 s
kampung 58 26 s
kampung 63 25 s
kampung 68 26 s
place Padi Fields 7 | A | 75 19 14 11
padi 75 19 s 14x6
kampung 75 27 s
kampung 80 26 s
kampung 86 27 s
place Kampung 6 | K | 98 21 17 9
kampung 98 21 e
kampung 98 26 s
kampung 104 22 s
kampung 105 27 s
kampung 111 21 s
kampung 111 26 e
place Justice Quarter | j | 117 19 15 11
police 117 19 s
jail 122 19 s
court 126 19 s
prison 117 24 s
rehab 128 24 s
place Kampung 7 | K | 134 19 13 11
kampung 134 19 s
kampung 139 19 s
kampung 144 20 s
kampung 134 26 e
kampung 139 27 s
kampung 144 26 s
place Welfare Home | R | 165 21 13 9
welfare 165 22 s
flat 173 21 s
place Kampung 8 | K | 180 23 19 7
kampung 180 23 s
kampung 185 24 s
kampung 190 23 s
kampung 195 24 s
kampung 182 27 s
kampung 192 27 s
place Flats | F | 201 19 9 11
flat 201 19 s*
flat 201 25 s*
place School and Clinic 3 | Q | 212 19 13 9
school 212 20 s
hospital 218 19 s
place Kampung 9 | K | 10 36 14 10
kampung 10 37 s
kampung 15 36 s
kampung 21 37 s
kampung 11 43 s
kampung 16 42 s
kampung 21 43 s
place Kampung 10 | K | 29 37 17 9
kampung 29 37 e
kampung 29 42 s
kampung 35 38 s
kampung 36 43 s
kampung 42 37 s
kampung 42 42 e
place Padi Fields 8 | A | 74 35 15 11
padi 74 40 s 15x6
kampung 74 35 s
kampung 80 36 s
kampung 86 35 s
place Justice Quarter 2 | j | 96 35 15 11
prison 102 35 s
rehab 96 35 s
police 96 42 s
jail 101 42 s
court 105 42 s
place Flats 2 | F | 112 34 12 10
flat 112 35 s
flat 119 34 s
place Welfare Home 2 | R | 128 37 10 9
flat 128 41 s*
welfare 130 37 s
place Food Court | D | 139 36 13 10
mamak 139 36 s
hawker 145 36 s
mamak 141 42 s
place Worship Row 2 | J | 153 37 19 9
tokong 153 37 s
gereja 153 43 s
masjid 159 37 s
kuil 167 40 s
place Flats 3 | F | 176 35 9 11
flat 176 35 s*
flat 176 41 s*
place Food Court 2 | D | 186 37 14 9
hawker 186 41 s
mamak 194 37 s
mamak 195 42 s
place Shophouses | S | 201 36 12 10
shoplot 201 36 s
shoplot 205 36 s
shoplot 209 36 s
shoplot 201 43 s
shoplot 205 43 s
shoplot 209 43 s
place Works | W | 7 52 14 9
construction 7 57 s
workshop 7 52 s
warehouse 15 52 s
place Works 2 | W | 23 50 14 9
construction 23 50 s
workshop 31 55 s
warehouse 23 55 s
place Worship Row 3 | J | 45 50 25 9
tokong 45 55 s
masjid 51 50 s
kuil 59 55 s
gereja 65 56 s
place Kampung 11 | K | 75 50 13 11
kampung 75 50 s
kampung 80 50 s
kampung 85 51 s
kampung 75 57 e
kampung 80 58 s
kampung 85 57 s
place Welfare Home 3 | R | 97 52 13 9
welfare 97 53 s
flat 105 52 s
place Flats 4 | F | 112 50 9 11
flat 112 50 s*
flat 112 56 s*
place Welfare Home 4 | R | 123 52 10 9
flat 123 56 s*
welfare 125 52 s
place Taman | T | 135 50 13 10
terrace 135 50 s
terrace 136 54 s
terrace 135 58 s
place Flats 5 | F | 150 50 9 11
flat 150 50 s*
flat 150 56 s*
place Shophouses 2 | S | 182 51 16 10
shoplot 182 58 s
shoplot 186 58 s
shoplot 190 58 s
shoplot 194 58 s
shoplot 184 52 s
shoplot 191 52 s
place Food Court 3 | D | 200 50 12 11
hawker 200 50 s
mamak 200 57 s
mamak 208 51 e
place Factory | I | 8 69 12 8
factory 8 69 s
place Works 3 | W | 22 68 14 9
construction 22 73 s
workshop 22 68 s
warehouse 30 68 s
place Justice Quarter 3 | j | 43 65 15 11
police 43 65 s
jail 48 65 s
court 52 65 s
prison 43 70 s
rehab 54 70 s
place School and Clinic 4 | Q | 61 69 13 8
hospital 61 69 s
school 69 69 s
place Flats 6 | F | 77 65 12 10
flat 77 66 s
flat 84 65 s
place Kampung 12 | K | 97 66 13 11
kampung 97 66 s
kampung 102 66 s
kampung 107 67 s
kampung 97 73 e
kampung 102 74 s
kampung 107 73 s
place Flats 7 | F | 112 68 15 9
flat 112 68 e*
flat 118 71 s*
place Taman 2 | T | 145 65 12 11
terrace 145 65 s
terrace 145 70 s
terrace 145 74 s
place Flats 8 | F | 159 66 9 11
flat 159 66 s*
flat 159 72 s*
place Park | P | 170 65 14 11
park 170 65 s
gym 179 67 s
place Shophouses 3 | S | 185 66 15 11
shoplot 197 66 e
shoplot 197 70 e
shoplot 185 74 s
shoplot 189 74 s
shoplot 193 74 s
shoplot 189 67 s
place School and Clinic 5 | Q | 7 83 16 9
school 7 84 s*
hospital 16 83 s
place Factory 2 | I | 25 81 14 10
factory 26 82 s
place Factory 3 | I | 41 84 12 8
factory 41 84 s
place Works 4 | W | 60 81 14 9
construction 60 81 s
workshop 68 86 s
warehouse 60 86 s
place Factory 4 | I | 76 82 14 10
factory 77 83 s
place Taman 3 | T | 97 82 16 10
terrace 97 82 s
terrace 101 86 s
terrace 98 90 s
place Flats 9 | F | 114 81 9 11
flat 114 81 s*
flat 114 87 s*
place Park 2 | P | 128 81 14 11
gym 128 85 s
park 134 81 s
place Food Court 4 | D | 143 82 13 10
mamak 143 82 s
hawker 149 82 s
mamak 145 88 s
place Flats 10 | F | 157 81 12 10
flat 157 82 s
flat 164 81 s
place Shophouses 4 | S | 174 82 12 10
shoplot 174 82 s
shoplot 178 82 s
shoplot 182 82 s
shoplot 174 89 s
shoplot 178 89 s
shoplot 182 89 s
place Taman 4 | T | 188 81 12 11
terrace 188 81 s
terrace 188 86 s
terrace 188 90 s
place Factory 5 | I | 8 100 12 8
factory 8 100 s
place Works 5 | W | 23 99 14 9
construction 23 104 s
workshop 23 99 s
warehouse 31 99 s
place Factory 6 | I | 45 96 14 10
factory 46 97 s
place Factory 7 | I | 62 100 12 8
factory 62 100 s
place Works 6 | W | 76 99 14 9
construction 76 99 s
workshop 84 104 s
warehouse 76 104 s
place Taman 5 | T | 97 98 13 10
terrace 97 98 s
terrace 98 102 s
terrace 97 106 s
place Flats 11 | F | 112 96 9 11
flat 112 96 s*
flat 112 102 s*
place Shophouses 5 | S | 123 98 12 10
shoplot 123 98 s
shoplot 127 98 s
shoplot 131 98 s
shoplot 123 105 s
shoplot 127 105 s
shoplot 131 105 s
place Taman 6 | T | 140 96 12 11
terrace 140 96 s
terrace 140 101 s
terrace 140 105 s
place Shophouses 6 | S | 153 98 16 10
shoplot 153 105 s
shoplot 157 105 s
shoplot 161 105 s
shoplot 165 105 s
shoplot 155 99 s
shoplot 162 99 s
place Food Court 5 | D | 170 99 14 9
hawker 170 103 s
mamak 178 99 s
mamak 179 104 s
place Shophouses 7 | S | 185 97 15 11
shoplot 197 97 e
shoplot 197 101 e
shoplot 185 105 s
shoplot 189 105 s
shoplot 193 105 s
shoplot 189 98 s
place Works 7 | W | 12 114 14 9
construction 12 119 s
workshop 12 114 s
warehouse 20 114 s
place Works 8 | W | 58 112 14 9
construction 58 112 s
workshop 66 117 s
warehouse 58 117 s
place Works 9 | W | 75 114 14 9
construction 75 119 s
workshop 75 114 s
warehouse 83 114 s
place Food Court 6 | D | 96 112 12 11
hawker 96 112 s
mamak 96 119 s
mamak 104 113 e
place School and Clinic 6 | Q | 109 112 13 9
school 109 113 s
hospital 115 112 s
place Taman 7 | T | 126 112 12 11
terrace 126 112 s
terrace 126 117 s
terrace 126 121 s
place Park 3 | P | 139 112 14 11
park 139 112 s
gym 148 114 s
place Flats 12 | F | 154 112 9 11
flat 154 112 s*
flat 154 118 s*
place Shophouses 8 | S | 168 113 12 10
shoplot 168 113 s
shoplot 172 113 s
shoplot 176 113 s
shoplot 168 120 s
shoplot 172 120 s
shoplot 176 120 s
place Flats 13 | F | 181 112 9 11
flat 181 112 s*
flat 181 118 s*
place Flats 14 | F | 191 112 9 11
flat 191 112 s*
flat 191 118 s*
place Works 10 | W | 7 130 14 9
construction 7 130 s
workshop 15 135 s
warehouse 7 135 s
place Works 11 | W | 23 130 14 9
construction 23 135 s
workshop 23 130 s
warehouse 31 130 s
place Factory 8 | I | 38 129 14 10
factory 39 130 s
place Works 12 | W | 58 130 14 9
construction 58 130 s
workshop 66 135 s
warehouse 58 135 s
place Flats 15 | F | 75 130 15 9
flat 75 130 e*
flat 81 133 s*
place Park 4 | P | 97 128 14 11
gym 97 132 s
park 103 128 s
place Shophouses 9 | S | 129 129 12 10
shoplot 129 129 s
shoplot 133 129 s
shoplot 137 129 s
shoplot 129 136 s
shoplot 133 136 s
shoplot 137 136 s
place Taman 8 | T | 143 127 17 12
terrace 143 127 e
terrace 148 128 s
terrace 148 134 s
place Mall | M | 162 130 11 9
mall 162 130 s
shoplot 169 130 s
shoplot 169 136 s
place Taman 9 | T | 175 127 16 10
terrace 175 127 s
terrace 179 131 s
terrace 176 135 s
place Shophouses 10 | S | 193 129 16 10
shoplot 193 136 s
shoplot 197 136 s
shoplot 201 136 s
shoplot 205 136 s
shoplot 195 130 s
shoplot 202 130 s
place Offices | O | 211 127 13 11
office 211 127 s
bank 217 127 s
bursa 217 133 s
place Factory 9 | I | 38 146 12 8
factory 38 146 s
place Works 13 | W | 58 143 14 9
construction 58 148 s
workshop 58 143 s
warehouse 66 143 s
place Works 14 | W | 75 145 14 9
construction 75 145 s
workshop 83 150 s
warehouse 75 150 s
place Worship Row 4 | J | 96 144 19 10
masjid 96 144 s
tokong 104 144 s
kuil 104 150 s
gereja 110 147 s
place Taman 10 | T | 116 143 12 11
terrace 116 143 s
terrace 116 148 s
terrace 116 152 s
place Offices 2 | O | 129 144 15 10
office 129 144 s*
office 129 150 s*
bank 140 147 s
place Padang | g | 148 143 20 9
townhall 148 143 s
padang 157 143 s 11x9
place Park 5 | P | 169 143 14 11
park 169 143 s
gym 178 145 s
place Flats 16 | F | 187 143 9 11
flat 187 143 s*
flat 187 149 s*
place Dining Corner | Y | 197 143 12 10
finedine 197 143 s
spa 197 149 s
lounge 205 143 s
place Shophouses 11 | S | 210 143 15 11
shoplot 222 143 e
shoplot 222 147 e
shoplot 210 151 s
shoplot 214 151 s
shoplot 218 151 s
shoplot 214 144 s
place Gateway Square | G | 8 164 13 8
depot 8 166 s
memorial 15 164 s
place Factory 10 | I | 24 160 14 10
factory 25 161 s
place Factory 11 | I | 45 164 12 8
factory 45 164 s
place Works 15 | W | 60 163 14 9
construction 60 168 s
workshop 60 163 s
warehouse 68 163 s
place Factory 12 | I | 76 160 14 10
factory 77 161 s
place Flats 17 | F | 96 161 9 11
flat 96 161 s*
flat 96 167 s*
place Taman 11 | T | 106 160 13 10
terrace 106 160 s
terrace 107 164 s
terrace 106 168 s
place Flats 18 | F | 124 160 12 10
flat 124 161 s
flat 131 160 s
place Food Court 7 | D | 137 162 13 10
mamak 137 162 s
hawker 143 162 s
mamak 139 168 s
place Shophouses 12 | S | 151 160 12 10
shoplot 151 160 s
shoplot 155 160 s
shoplot 159 160 s
shoplot 151 167 s
shoplot 155 167 s
shoplot 159 167 s
place Flats 19 | F | 168 163 15 9
flat 168 163 e*
flat 174 166 s*
place Shophouses 13 | S | 184 160 12 10
shoplot 184 160 s
shoplot 188 160 s
shoplot 192 160 s
shoplot 184 167 s
shoplot 188 167 s
shoplot 192 167 s
place Food Court 8 | D | 201 163 14 9
hawker 201 167 s
mamak 209 163 s
mamak 210 168 s
place Tech Corner | H | 216 162 13 10
techhub 216 162 s
shoplot 221 162 s
shoplot 225 162 s
shoplot 221 169 s
shoplot 225 169 s
place Night Out | V | 230 160 13 11
cinema 230 160 s
karaoke 237 160 s
bowling 230 167 s
futsal 237 166 s
place Works 16 | W | 6 178 14 9
construction 6 178 s
workshop 14 183 s
warehouse 6 183 s
place Works 17 | W | 21 176 14 9
construction 21 181 s
workshop 21 176 s
warehouse 29 176 s
place Taman 12 | T | 36 181 25 6
terrace 36 181 s
terrace 49 181 s
terrace 42 185 s
place Taman 13 | T | 65 176 13 10
terrace 65 176 s
terrace 66 180 s
terrace 65 184 s
place Taman 14 | T | 79 176 12 11
terrace 79 176 s
terrace 79 181 s
terrace 79 185 s
place Taman 15 | T | 97 176 12 11
terrace 97 176 s
terrace 97 181 s
terrace 97 185 s
place Shophouses 14 | S | 111 176 12 10
shoplot 111 176 s
shoplot 115 176 s
shoplot 119 176 s
shoplot 111 183 s
shoplot 115 183 s
shoplot 119 183 s
place Tech Corner 2 | H | 125 177 14 10
techhub 135 177 s
shoplot 125 178 s
shoplot 130 178 s
shoplot 125 184 s
shoplot 129 184 s
place Shophouses 15 | S | 141 176 15 11
shoplot 153 176 e
shoplot 153 180 e
shoplot 141 184 s
shoplot 145 184 s
shoplot 149 184 s
shoplot 145 177 s
place Offices 3 | O | 158 176 16 11
office 158 176 s
office 164 177 s
bank 170 181 s
place Taman 16 | T | 176 176 12 11
terrace 176 176 s
terrace 176 181 s
terrace 176 185 s
place Mall 2 | M | 190 177 9 10
mall 190 177 s*
shoplot 190 184 s
shoplot 194 184 s
place Shophouses 16 | S | 201 176 12 10
shoplot 201 176 s
shoplot 205 176 s
shoplot 209 176 s
shoplot 201 183 s
shoplot 205 183 s
shoplot 209 183 s
place Offices 4 | O | 215 177 15 10
office 215 177 s*
office 215 183 s*
bank 226 180 s
place Food Court 9 | D | 231 176 12 11
hawker 231 176 s
mamak 231 183 s
mamak 239 177 e
place Wood | f | 7 192 14 11
forest 7 192 s
place Wood 2 | f | 22 191 14 11
forest 22 191 s
place School and Clinic 7 | Q | 41 195 13 8
hospital 41 195 s
school 49 195 s
place Flats 20 | F | 71 197 20 6
flat 71 197 s*
flat 82 198 s*
place Park 6 | P | 96 192 14 11
gym 96 196 s
park 102 192 s
place Taman 17 | T | 111 191 12 11
terrace 111 191 s
terrace 111 196 s
terrace 111 200 s
place Shophouses 17 | S | 124 193 12 10
shoplot 124 193 s
shoplot 128 193 s
shoplot 132 193 s
shoplot 124 200 s
shoplot 128 200 s
shoplot 132 200 s
place Food Court 10 | D | 155 193 13 10
mamak 155 193 s
hawker 161 193 s
mamak 157 199 s
place Shophouses 18 | S | 172 193 12 10
shoplot 172 193 s
shoplot 176 193 s
shoplot 180 193 s
shoplot 172 200 s
shoplot 176 200 s
shoplot 180 200 s
place Shophouses 19 | S | 185 191 15 11
shoplot 197 191 e
shoplot 197 195 e
shoplot 185 199 s
shoplot 189 199 s
shoplot 193 199 s
shoplot 189 192 s
place Night Out 2 | V | 201 192 13 11
futsal 201 192 s
bowling 208 193 s
cinema 208 198 s
karaoke 201 199 s
place Dining Corner 2 | Y | 218 191 11 10
lounge 218 191 s
finedine 223 191 s
spa 223 197 s
place College and Library | E | 230 193 13 10
kolej 230 193 s
library 237 193 s
hall 233 199 s
place Taman 18 | T | 25 207 16 10
terrace 25 207 s
terrace 29 211 s
terrace 26 215 s
place Taman 19 | T | 44 207 12 11
terrace 44 207 s
terrace 44 212 s
terrace 44 216 s
place School and Clinic 8 | Q | 59 207 16 9
school 59 208 s*
hospital 68 207 s
place Taman 20 | T | 77 208 13 10
terrace 77 208 s
terrace 78 212 s
terrace 77 216 s
place Taman 21 | T | 111 207 12 11
terrace 111 207 s
terrace 111 212 s
terrace 111 216 s
place Food Court 11 | D | 129 209 14 9
hawker 129 213 s
mamak 137 209 s
mamak 138 214 s
place Worship Row 5 | J | 146 207 19 9
tokong 146 207 s
gereja 146 213 s
masjid 152 207 s
kuil 160 210 s
place School and Clinic 9 | Q | 167 209 13 9
school 167 210 s
hospital 173 209 s
place Tech Corner 3 | H | 186 207 13 10
techhub 186 207 s
shoplot 191 207 s
shoplot 195 207 s
shoplot 191 214 s
shoplot 195 214 s
place Shophouses 20 | S | 201 208 12 10
shoplot 201 208 s
shoplot 205 208 s
shoplot 209 208 s
shoplot 201 215 s
shoplot 205 215 s
shoplot 209 215 s
place Tech Corner 4 | H | 214 207 14 10
techhub 224 207 s
shoplot 214 208 s
shoplot 219 208 s
shoplot 214 214 s
shoplot 218 214 s
place Park 7 | P | 229 207 14 11
park 229 207 s
gym 238 209 s
place Wood 3 | f | 7 223 14 11
forest 7 223 s
place Worship Row 6 | J | 23 225 25 9
tokong 23 230 s
masjid 29 225 s
kuil 37 230 s
gereja 43 231 s
place Worship Row 7 | J | 55 222 19 10
masjid 55 222 s
tokong 63 222 s
kuil 63 228 s
gereja 69 225 s
place Park 8 | P | 76 223 14 11
gym 76 227 s
park 82 223 s
place Taman 22 | T | 97 223 12 11
terrace 97 223 s
terrace 97 228 s
terrace 97 232 s
place Taman 23 | T | 111 222 12 11
terrace 111 222 s
terrace 111 227 s
terrace 111 231 s
place Park 9 | P | 127 222 14 11
park 127 222 s
gym 136 224 s
place Taman 24 | T | 142 223 12 11
terrace 142 223 s
terrace 142 228 s
terrace 142 232 s
place Shophouses 21 | S | 155 222 12 10
shoplot 155 222 s
shoplot 159 222 s
shoplot 163 222 s
shoplot 155 229 s
shoplot 159 229 s
shoplot 163 229 s
place Taman 25 | T | 172 224 13 10
terrace 172 224 s
terrace 173 228 s
terrace 172 232 s
place Food Court 12 | D | 201 223 12 11
hawker 201 223 s
mamak 201 230 s
mamak 209 224 e
place Dining Corner 3 | Y | 214 222 12 10
finedine 214 222 s
spa 214 228 s
lounge 222 222 s
place Wood 4 | f | 11 238 14 11
forest 11 238 s
place Kampung 13 | K | 31 238 14 10
kampung 31 239 s
kampung 36 238 s
kampung 42 239 s
kampung 32 245 s
kampung 37 244 s
kampung 42 245 s
place Kampung 14 | K | 55 238 17 9
kampung 55 238 e
kampung 55 243 s
kampung 61 239 s
kampung 62 244 s
kampung 68 238 s
kampung 68 243 e
place Kampung 15 | K | 96 238 13 11
kampung 96 238 s
kampung 101 238 s
kampung 106 239 s
kampung 96 245 e
kampung 101 246 s
kampung 106 245 s
place Park 10 | P | 110 238 14 11
gym 110 242 s
park 116 238 s
place Taman 26 | T | 125 238 12 11
terrace 125 238 s
terrace 125 243 s
terrace 125 247 s
place Lake | k | 138 238 14 11
lake 138 238 s
place Lake 2 | k | 153 238 14 11
lake 153 238 s
place Taman 27 | T | 174 238 16 10
terrace 174 238 s
terrace 178 242 s
terrace 175 246 s
place Lake 3 | k | 194 238 14 11
lake 194 238 s
place Mall 3 | M | 212 238 11 9
mall 212 238 s
shoplot 219 238 s
shoplot 219 244 s
place Wood 5 | f | 9 254 14 11
forest 9 254 s
place Kampung 16 | K | 27 258 19 7
kampung 27 258 s
kampung 32 259 s
kampung 37 258 s
kampung 42 259 s
kampung 29 262 s
kampung 39 262 s
place School and Clinic 10 | Q | 55 257 13 8
hospital 55 257 s
school 63 257 s
place Padi Fields 9 | A | 71 255 18 10
padi 76 255 s 13x6
kampung 71 255 s
kampung 71 260 s
kampung 80 262 s
place Park 11 | P | 98 254 14 11
park 98 254 s
gym 107 256 s
place Kampung 17 | K | 114 253 14 10
kampung 114 254 s
kampung 119 253 s
kampung 125 254 s
kampung 115 260 s
kampung 120 259 s
kampung 125 260 s
place Lake 4 | k | 135 253 14 11
lake 135 253 s
place Lake 5 | k | 152 254 14 11
lake 152 254 s
place Lake 6 | k | 188 253 14 11
lake 188 253 s
place Padi Fields 10 | A | 11 269 14 11
padi 11 269 s 14x6
kampung 11 277 s
kampung 16 276 s
kampung 22 277 s
place Wood 6 | f | 31 269 14 11
forest 31 269 s
place Kampung 18 | K | 55 269 17 9
kampung 55 269 e
kampung 55 274 s
kampung 61 270 s
kampung 62 275 s
kampung 68 269 s
kampung 68 274 e
place Padi Fields 11 | A | 75 269 15 11
padi 75 274 s 15x6
kampung 75 269 s
kampung 81 270 s
kampung 87 269 s
place Kampung 19 | K | 97 269 13 11
kampung 97 269 s
kampung 102 269 s
kampung 107 270 s
kampung 97 276 e
kampung 102 277 s
kampung 107 276 s
place Kampung 20 | K | 128 273 19 7
kampung 128 273 s
kampung 133 274 s
kampung 138 273 s
kampung 143 274 s
kampung 130 277 s
kampung 140 277 s
place Padi Fields 12 | A | 149 269 18 10
padi 154 269 s 13x6
kampung 149 269 s
kampung 149 274 s
kampung 158 276 s
place School and Clinic 11 | Q | 171 269 16 9
school 171 270 s*
hospital 180 269 s
place Park 12 | P | 188 269 14 11
gym 188 273 s
park 194 269 s
place Hill | m | 11 285 14 11
hill 11 285 s
place Hill 2 | m | 31 284 14 11
hill 31 284 s
place Padi Fields 13 | A | 56 284 14 11
padi 56 284 s 14x6
kampung 56 292 s
kampung 61 291 s
kampung 67 292 s
place Hill 3 | m | 74 285 14 11
hill 74 285 s
place Kampung 21 | K | 97 286 14 10
kampung 97 287 s
kampung 102 286 s
kampung 108 287 s
kampung 98 293 s
kampung 103 292 s
kampung 108 293 s
place Worship Row 8 | J | 112 287 19 9
tokong 112 287 s
gereja 112 293 s
masjid 118 287 s
kuil 126 290 s
place Kampung 22 | K | 132 287 17 9
kampung 132 287 e
kampung 132 292 s
kampung 138 288 s
kampung 139 293 s
kampung 145 287 s
kampung 145 292 e
place Lake 7 | k | 154 284 14 11
lake 154 284 s
place Hill 4 | m | 11 300 14 11
hill 11 300 s
place Hill 5 | m | 31 300 14 11
hill 31 300 s
place Padi Fields 14 | A | 56 300 15 11
padi 56 305 s 15x6
kampung 56 300 s
kampung 62 301 s
kampung 68 300 s
place Hill 6 | m | 75 300 14 11
hill 75 300 s
place Kampung 23 | K | 99 300 13 11
kampung 99 300 s
kampung 104 300 s
kampung 109 301 s
kampung 99 307 e
kampung 104 308 s
kampung 109 307 s
place Padi Fields 15 | A | 116 300 18 10
padi 121 300 s 13x6
kampung 116 300 s
kampung 116 305 s
kampung 125 307 s
place Kampung 24 | K | 143 304 19 7
kampung 143 304 s
kampung 148 305 s
kampung 153 304 s
kampung 158 305 s
kampung 145 308 s
kampung 155 308 s
place Padi Fields 16 | A | 166 300 14 11
padi 166 300 s 14x6
kampung 166 308 s
kampung 171 307 s
kampung 177 308 s
place Lake 8 | k | 311 3 14 11
lake 311 3 s
place Padi Fields 17 | A | 327 3 15 11
padi 327 8 s 15x6
kampung 327 3 s
kampung 333 4 s
kampung 339 3 s
place School and Clinic 12 | Q | 349 3 13 9
school 349 4 s
hospital 355 3 s
place Lake 9 | k | 365 3 14 11
lake 365 3 s
place Worship Row 9 | J | 387 5 25 9
tokong 387 10 s
masjid 393 5 s
kuil 401 10 s
gereja 407 11 s
place Kampung 25 | K | 432 4 14 10
kampung 432 5 s
kampung 437 4 s
kampung 443 5 s
kampung 433 11 s
kampung 438 10 s
kampung 443 11 s
place Padi Fields 18 | A | 455 3 18 10
padi 460 3 s 13x6
kampung 455 3 s
kampung 455 8 s
kampung 464 10 s
place Padi Fields 19 | A | 477 3 14 11
padi 477 3 s 14x6
kampung 477 11 s
kampung 482 10 s
kampung 488 11 s
place Lake 10 | k | 294 19 14 11
lake 294 19 s
place Lake 11 | k | 309 18 14 11
lake 309 18 s
place School and Clinic 13 | Q | 328 22 13 8
hospital 328 22 s
school 336 22 s
place Lake 12 | k | 342 19 14 11
lake 342 19 s
place Lake 13 | k | 361 19 14 11
lake 361 19 s
place Kampung 26 | K | 377 21 17 9
kampung 377 21 e
kampung 377 26 s
kampung 383 22 s
kampung 384 27 s
kampung 390 21 s
kampung 390 26 e
place Kampung 27 | K | 399 18 13 11
kampung 399 18 s
kampung 404 18 s
kampung 409 19 s
kampung 399 25 e
kampung 404 26 s
kampung 409 25 s
place Kampung 28 | K | 413 23 19 7
kampung 413 23 s
kampung 418 24 s
kampung 423 23 s
kampung 428 24 s
kampung 415 27 s
kampung 425 27 s
place Padi Fields 20 | A | 433 18 15 11
padi 433 23 s 15x6
kampung 433 18 s
kampung 439 19 s
kampung 445 18 s
place Padi Fields 21 | A | 455 20 18 10
padi 460 20 s 13x6
kampung 455 20 s
kampung 455 25 s
kampung 464 27 s
place Wood 7 | f | 477 18 14 11
forest 477 18 s
place Flats 21 | F | 272 34 9 11
flat 272 34 s*
flat 272 40 s*
place Lake 14 | k | 285 34 14 11
lake 285 34 s
place Lake 15 | k | 325 34 14 11
lake 325 34 s
place Kampung 29 | K | 341 34 14 10
kampung 341 35 s
kampung 346 34 s
kampung 352 35 s
kampung 342 41 s
kampung 347 40 s
kampung 352 41 s
place Lake 16 | k | 362 34 14 11
lake 362 34 s
place Padi Fields 22 | A | 401 34 14 11
padi 401 34 s 14x6
kampung 401 42 s
kampung 406 41 s
kampung 412 42 s
place Kampung 30 | K | 417 36 17 9
kampung 417 36 e
kampung 417 41 s
kampung 423 37 s
kampung 424 42 s
kampung 430 36 s
kampung 430 41 e
place Worship Row 10 | J | 441 35 19 10
masjid 441 35 s
tokong 449 35 s
kuil 449 41 s
gereja 455 38 s
place Kampung 31 | K | 463 34 13 11
kampung 463 34 s
kampung 468 34 s
kampung 473 35 s
kampung 463 41 e
kampung 468 42 s
kampung 473 41 s
place Padi Fields 23 | A | 478 34 15 11
padi 478 39 s 15x6
kampung 478 34 s
kampung 484 35 s
kampung 490 34 s
place Worship Row 11 | J | 254 52 19 9
tokong 254 52 s
gereja 254 58 s
masjid 260 52 s
kuil 268 55 s
place Food Court 13 | D | 275 49 13 10
mamak 275 49 s
hawker 281 49 s
mamak 277 55 s
place Night Out 3 | V | 289 50 13 11
cinema 289 50 s
karaoke 296 50 s
bowling 289 57 s
futsal 296 56 s
place Flats 22 | F | 307 49 12 10
flat 307 50 s
flat 314 49 s
place Food Court 14 | D | 321 52 14 9
hawker 321 56 s
mamak 329 52 s
mamak 330 57 s
place Night Out 4 | V | 340 50 13 11
cinema 340 50 s
karaoke 347 50 s
bowling 340 57 s
futsal 347 56 s
place Flats 23 | F | 355 52 15 9
flat 355 52 e*
flat 361 55 s*
place Flats 24 | F | 371 50 9 11
flat 371 50 s*
flat 371 56 s*
place Condos | C | 381 49 13 10
condo 381 49 s
condo 386 50 s
condo 391 49 s
place Kampung 32 | K | 399 54 19 7
kampung 399 54 s
kampung 404 55 s
kampung 409 54 s
kampung 414 55 s
kampung 401 58 s
kampung 411 58 s
place School and Clinic 14 | Q | 419 52 16 9
school 419 53 s*
hospital 428 52 s
place Kampung 33 | K | 460 49 14 10
kampung 460 50 s
kampung 465 49 s
kampung 471 50 s
kampung 461 56 s
kampung 466 55 s
kampung 471 56 s
place Wood 8 | f | 478 50 14 11
forest 478 50 s
place Night Out 5 | V | 240 65 13 11
futsal 240 65 s
bowling 247 66 s
cinema 247 71 s
karaoke 240 72 s
place School and Clinic 15 | Q | 274 65 13 9
school 274 66 s
hospital 280 65 s
place Flats 25 | F | 289 65 9 11
flat 289 65 s*
flat 289 71 s*
place Night Out 6 | V | 299 65 20 10
cinema 299 70 s
karaoke 306 71 s
bowling 313 70 s
futsal 307 65 s
place Night Out 7 | V | 324 65 13 11
cinema 324 65 s
karaoke 331 65 s
bowling 324 72 s
futsal 331 71 s
place Condos 2 | C | 339 65 9 11
condo 339 65 s*
condo 339 69 s*
condo 339 73 s*
place Flats 26 | F | 353 65 12 10
flat 353 66 s
flat 360 65 s
place Condos 3 | C | 366 66 14 10
condo 366 66 e*
condo 371 67 e*
condo 376 66 e*
place School and Clinic 16 | Q | 381 68 13 8
hospital 381 68 s
school 389 68 s
place Kampung 34 | K | 401 67 17 9
kampung 401 67 e
kampung 401 72 s
kampung 407 68 s
kampung 408 73 s
kampung 414 67 s
kampung 414 72 e
place Padi Fields 24 | A | 421 65 18 10
padi 426 65 s 13x6
kampung 421 65 s
kampung 421 70 s
kampung 430 72 s
place Kampung 35 | K | 441 65 13 11
kampung 441 65 s
kampung 446 65 s
kampung 451 66 s
kampung 441 72 e
kampung 446 73 s
kampung 451 72 s
place Wood 9 | f | 461 65 14 11
forest 461 65 s
place Wood 10 | f | 478 65 14 11
forest 478 65 s
place Flats 27 | F | 240 81 9 11
flat 240 81 s*
flat 240 87 s*
place Food Court 15 | D | 251 80 12 11
hawker 251 80 s
mamak 251 87 s
mamak 259 81 e
place Shophouses 22 | S | 264 82 12 10
shoplot 264 82 s
shoplot 268 82 s
shoplot 272 82 s
shoplot 264 89 s
shoplot 268 89 s
shoplot 272 89 s
place Shophouses 23 | S | 277 80 15 11
shoplot 289 80 e
shoplot 289 84 e
shoplot 277 88 s
shoplot 281 88 s
shoplot 285 88 s
shoplot 281 81 s
place Food Court 16 | D | 293 82 13 10
mamak 293 82 s
hawker 299 82 s
mamak 295 88 s
place Flats 28 | F | 311 80 9 11
flat 311 80 s*
flat 311 86 s*
place Taman 28 | T | 322 81 12 11
terrace 322 81 s
terrace 322 86 s
terrace 322 90 s
place Condos 4 | C | 336 80 9 11
condo 336 80 s*
condo 336 84 s*
condo 336 88 s*
place Night Out 8 | V | 347 81 13 11
futsal 347 81 s
bowling 354 82 s
cinema 354 87 s
karaoke 347 88 s
place Taman 29 | T | 362 80 16 10
terrace 362 80 s
terrace 366 84 s
terrace 363 88 s
place Condos 5 | C | 380 82 13 10
condo 380 82 s
condo 385 83 s
condo 390 82 s
place Flats 29 | F | 400 81 9 11
flat 400 81 s*
flat 400 87 s*
place Flats 30 | F | 410 80 12 10
flat 410 81 s
flat 417 80 s
place Campus | U | 427 83 13 9
university 427 83 s
place Kampung 36 | K | 460 85 19 7
kampung 460 85 s
kampung 465 86 s
kampung 470 85 s
kampung 475 86 s
kampung 462 89 s
kampung 472 89 s
place Kampung 37 | K | 480 80 14 10
kampung 480 81 s
kampung 485 80 s
kampung 491 81 s
kampung 481 87 s
kampung 486 86 s
kampung 491 87 s
place Flats 31 | F | 240 98 15 9
flat 240 98 e*
flat 246 101 s*
place Flats 32 | F | 257 96 9 11
flat 257 96 s*
flat 257 102 s*
place Park 13 | P | 267 96 14 11
park 267 96 s
gym 276 98 s
place Shophouses 24 | S | 286 96 12 10
shoplot 286 96 s
shoplot 290 96 s
shoplot 294 96 s
shoplot 286 103 s
shoplot 290 103 s
shoplot 294 103 s
place Park 14 | P | 300 96 14 11
gym 300 100 s
park 306 96 s
place Flats 33 | F | 315 96 9 11
flat 315 96 s*
flat 315 102 s*
place Food Court 17 | D | 325 98 14 9
hawker 325 102 s
mamak 333 98 s
mamak 334 103 s
place Flats 34 | F | 359 97 12 10
flat 359 98 s
flat 366 97 s
place Night Out 9 | V | 373 96 20 10
cinema 373 101 s
karaoke 380 102 s
bowling 387 101 s
futsal 381 96 s
place Worship Row 12 | J | 400 96 19 10
masjid 400 96 s
tokong 408 96 s
kuil 408 102 s
gereja 414 99 s
place Taman 30 | T | 421 96 12 11
terrace 421 96 s
terrace 421 101 s
terrace 421 105 s
place Condos 6 | C | 435 96 9 11
condo 435 96 s*
condo 435 100 s*
condo 435 104 s*
place Flats 35 | F | 446 96 9 11
flat 446 96 s*
flat 446 102 s*
place Condos 7 | C | 460 97 14 10
condo 460 97 e*
condo 465 98 e*
condo 470 97 e*
place Kampung 38 | K | 476 96 17 9
kampung 476 96 e
kampung 476 101 s
kampung 482 97 s
kampung 483 102 s
kampung 489 96 s
kampung 489 101 e
place Food Court 18 | D | 259 112 12 11
hawker 259 112 s
mamak 259 119 s
mamak 267 113 e
place Shophouses 25 | S | 273 111 12 10
shoplot 273 111 s
shoplot 277 111 s
shoplot 281 111 s
shoplot 273 118 s
shoplot 277 118 s
shoplot 281 118 s
place Night Out 10 | V | 287 112 13 11
cinema 287 112 s
karaoke 294 112 s
bowling 287 119 s
futsal 294 118 s
place Shophouses 26 | S | 301 111 16 10
shoplot 301 118 s
shoplot 305 118 s
shoplot 309 118 s
shoplot 313 118 s
shoplot 303 112 s
shoplot 310 112 s
place Night Out 11 | V | 318 112 13 11
futsal 318 112 s
bowling 325 113 s
cinema 325 118 s
karaoke 318 119 s
place Night Out 12 | V | 336 111 13 11
cinema 336 111 s
karaoke 343 111 s
bowling 336 118 s
futsal 343 117 s
place Taman 31 | T | 351 113 13 10
terrace 351 113 s
terrace 352 117 s
terrace 351 121 s
place Condos 8 | C | 366 114 14 9
condo 366 114 s
condo 371 114 s*
condo 371 119 s*
place Taman 32 | T | 382 112 12 11
terrace 382 112 s
terrace 382 117 s
terrace 382 121 s
place Campus 2 | U | 399 113 15 10
university 400 114 s
place Condos 9 | C | 415 111 13 10
condo 415 111 s
condo 420 112 s
condo 425 111 s
place Campus 3 | U | 429 114 13 9
university 429 114 s
place Campus 4 | U | 448 111 15 10
university 449 112 s
place Condos 10 | C | 466 112 9 11
condo 466 112 s*
condo 466 116 s*
condo 466 120 s*
place Wood 11 | f | 478 111 14 11
forest 478 111 s
place Tech Corner 5 | H | 260 128 13 10
techhub 260 128 s
shoplot 265 128 s
shoplot 269 128 s
shoplot 265 135 s
shoplot 269 135 s
place Flats 36 | F | 275 127 9 11
flat 275 127 s*
flat 275 133 s*
place Taman 33 | T | 286 128 13 10
terrace 286 128 s
terrace 287 132 s
terrace 286 136 s
place Condos 11 | C | 301 127 14 10
condo 301 127 e*
condo 306 128 e*
condo 311 127 e*
place Night Out 13 | V | 317 127 13 11
cinema 317 127 s
karaoke 324 127 s
bowling 317 134 s
futsal 324 133 s
place Condos 12 | C | 337 127 14 9
condo 337 127 s
condo 342 127 s*
condo 342 132 s*
place Night Out 14 | V | 354 127 13 11
futsal 354 127 s
bowling 361 128 s
cinema 361 133 s
karaoke 354 134 s
place Flats 37 | F | 370 127 9 11
flat 370 127 s*
flat 370 133 s*
place Taman 34 | T | 381 127 12 11
terrace 381 127 s
terrace 381 132 s
terrace 381 136 s
place Flats 38 | F | 400 128 12 10
flat 400 129 s
flat 407 128 s
place Taman 35 | T | 413 127 12 11
terrace 413 127 s
terrace 413 132 s
terrace 413 136 s
place Condos 13 | C | 430 127 13 10
condo 430 127 s
condo 435 128 s
condo 440 127 s
place Taman 36 | T | 444 127 12 11
terrace 444 127 s
terrace 444 132 s
terrace 444 136 s
place Taman 37 | T | 461 128 13 10
terrace 461 128 s
terrace 462 132 s
terrace 461 136 s
place Worship Row 13 | J | 475 127 19 10
masjid 475 127 s
tokong 483 127 s
kuil 483 133 s
gereja 489 130 s
place Shophouses 27 | S | 278 143 15 11
shoplot 290 143 e
shoplot 290 147 e
shoplot 278 151 s
shoplot 282 151 s
shoplot 286 151 s
shoplot 282 144 s
place Flats 39 | F | 309 143 9 11
flat 309 143 s*
flat 309 149 s*
place Mall 4 | M | 323 142 9 10
mall 323 142 s*
shoplot 323 149 s
shoplot 327 149 s
place Shophouses 28 | S | 333 144 12 10
shoplot 333 144 s
shoplot 337 144 s
shoplot 341 144 s
shoplot 333 151 s
shoplot 337 151 s
shoplot 341 151 s
place Flats 40 | F | 346 142 9 11
flat 346 142 s*
flat 346 148 s*
place Condos 14 | C | 356 143 9 11
condo 356 143 s*
condo 356 147 s*
condo 356 151 s*
place Condos 15 | C | 370 143 9 11
condo 370 143 s*
condo 370 147 s*
condo 370 151 s*
place Condos 16 | C | 380 145 14 9
condo 380 145 s
condo 385 145 s*
condo 385 150 s*
place Condos 17 | C | 400 142 13 10
condo 400 142 s
condo 405 143 s
condo 410 142 s
place Condos 18 | C | 430 142 9 11
condo 430 142 s*
condo 430 146 s*
condo 430 150 s*
place School and Clinic 17 | Q | 440 145 16 9
school 440 146 s*
hospital 449 145 s
place Kampung 39 | K | 462 143 13 11
kampung 462 143 s
kampung 467 143 s
kampung 472 144 s
kampung 462 150 e
kampung 467 151 s
kampung 472 150 s
place Mall 5 | M | 278 162 11 9
mall 278 162 s
shoplot 285 162 s
shoplot 285 168 s
place Park 15 | P | 291 160 14 11
park 291 160 s
gym 300 162 s
place School and Clinic 18 | Q | 312 160 13 9
school 312 161 s
hospital 318 160 s
place Worship Row 14 | J | 328 162 19 9
tokong 328 162 s
gereja 328 168 s
masjid 334 162 s
kuil 342 165 s
place Food Court 19 | D | 350 160 13 10
mamak 350 160 s
hawker 356 160 s
mamak 352 166 s
place Condos 19 | C | 370 161 14 10
condo 370 161 e*
condo 375 162 e*
condo 380 161 e*
place Flats 41 | F | 385 160 9 11
flat 385 160 s*
flat 385 166 s*
place Flats 42 | F | 399 160 12 10
flat 399 161 s
flat 406 160 s
place Taman 38 | T | 412 160 12 11
terrace 412 160 s
terrace 412 165 s
terrace 412 169 s
place Taman 39 | T | 425 160 16 10
terrace 425 160 s
terrace 429 164 s
terrace 426 168 s
place Bungalow Hill | B | 461 160 13 10
bungalow 461 160 s
bungalow 468 161 s
bungalow 462 166 s
bungalow 469 166 s
place Kampung 40 | K | 475 164 19 7
kampung 475 164 s
kampung 480 165 s
kampung 485 164 s
kampung 490 165 s
kampung 477 168 s
kampung 487 168 s
place Night Out 15 | V | 280 177 20 10
cinema 280 182 s
karaoke 287 183 s
bowling 294 182 s
futsal 288 177 s
place Taman 40 | T | 304 175 12 11
terrace 304 175 s
terrace 304 180 s
terrace 304 184 s
place Mall 6 | M | 323 175 9 10
mall 323 175 s*
shoplot 323 182 s
shoplot 327 182 s
place College and Library 2 | E | 334 177 13 10
hall 334 177 s
library 334 182 s
kolej 341 180 s
place Taman 41 | T | 349 175 13 10
terrace 349 175 s
terrace 350 179 s
terrace 349 183 s
place College and Library 3 | E | 364 177 13 10
kolej 364 177 s
library 371 177 s
hall 367 183 s
place Condos 20 | C | 379 178 14 9
condo 379 178 s
condo 384 178 s*
condo 384 183 s*
place Bungalow Hill 2 | B | 400 176 12 11
bungalow 400 176 e
bungalow 406 176 s
bungalow 400 183 s
bungalow 407 182 e
place Taman 42 | T | 413 175 12 11
terrace 413 175 s
terrace 413 180 s
terrace 413 184 s
place Condos 21 | C | 430 175 13 10
condo 430 175 s
condo 435 176 s
condo 440 175 s
place Taman 43 | T | 444 175 17 12
terrace 444 175 e
terrace 449 176 s
terrace 449 182 s
place Golf Club | Z | 466 176 14 11
golf 466 176 s
place School and Clinic 19 | Q | 481 179 13 8
hospital 481 179 s
school 489 179 s
place Shophouses 29 | S | 291 192 12 10
shoplot 291 192 s
shoplot 295 192 s
shoplot 299 192 s
shoplot 291 199 s
shoplot 295 199 s
shoplot 299 199 s
place Offices 5 | O | 304 191 16 11
office 304 191 s
office 310 192 s
bank 316 196 s
place Night Out 16 | V | 321 191 13 11
cinema 321 191 s
karaoke 328 191 s
bowling 321 198 s
futsal 328 197 s
place Flats 43 | F | 339 191 9 11
flat 339 191 s*
flat 339 197 s*
place Park 16 | P | 349 191 14 11
gym 349 195 s
park 355 191 s
place Taman 44 | T | 368 191 12 11
terrace 368 191 s
terrace 368 196 s
terrace 368 200 s
place Taman 45 | T | 381 191 13 10
terrace 381 191 s
terrace 382 195 s
terrace 381 199 s
place Worship Row 15 | J | 400 191 25 9
tokong 400 196 s
masjid 406 191 s
kuil 414 196 s
gereja 420 197 s
place Bungalow Hill 3 | B | 426 193 19 9
bungalow 426 193 s
bungalow 433 193 s
bungalow 440 194 s
bungalow 430 198 s
place Bungalow Hill 4 | B | 450 192 13 10
bungalow 450 192 s
bungalow 457 193 s
bungalow 451 198 s
bungalow 458 198 s
place Kampung 41 | K | 465 191 14 10
kampung 465 192 s
kampung 470 191 s
kampung 476 192 s
kampung 466 198 s
kampung 471 197 s
kampung 476 198 s
place Food Court 20 | D | 291 209 14 9
hawker 291 213 s
mamak 299 209 s
mamak 300 214 s
place Taman 46 | T | 307 206 12 11
terrace 307 206 s
terrace 307 211 s
terrace 307 215 s
place College and Library 4 | E | 321 208 13 10
hall 321 208 s
library 321 213 s
kolej 328 211 s
place Condos 22 | C | 336 206 9 11
condo 336 206 s*
condo 336 210 s*
condo 336 214 s*
place Taman 47 | T | 363 206 12 11
terrace 363 206 s
terrace 363 211 s
terrace 363 215 s
place School and Clinic 20 | Q | 377 209 16 9
school 377 210 s*
hospital 386 209 s
place Bungalow Hill 5 | B | 400 206 12 11
bungalow 400 206 e
bungalow 406 206 s
bungalow 400 213 s
bungalow 407 212 e
place Taman 48 | T | 414 208 16 10
terrace 414 208 s
terrace 418 212 s
terrace 415 216 s
place Bungalow Hill 6 | B | 432 206 12 11
bungalow 432 206 e
bungalow 438 206 s
bungalow 432 213 s
bungalow 439 212 e
place Bungalow Hill 7 | B | 450 208 13 10
bungalow 450 208 s
bungalow 457 209 s
bungalow 451 214 s
bungalow 458 214 s
place Kampung 42 | K | 464 209 17 9
kampung 464 209 e
kampung 464 214 s
kampung 470 210 s
kampung 471 215 s
kampung 477 209 s
kampung 477 214 e
place Bungalow Hill 8 | B | 482 207 12 11
bungalow 482 207 e
bungalow 488 207 s
bungalow 482 214 s
bungalow 489 213 e
place Food Court 21 | D | 291 222 12 11
hawker 291 222 s
mamak 291 229 s
mamak 299 223 e
place Mall 7 | M | 304 222 11 9
mall 304 222 s
shoplot 311 222 s
shoplot 311 228 s
place College and Library 5 | E | 335 223 13 10
kolej 335 223 s
library 342 223 s
hall 338 229 s
place School and Clinic 21 | Q | 349 222 13 9
school 349 223 s
hospital 355 222 s
place College and Library 6 | E | 367 223 13 10
hall 367 223 s
library 367 228 s
kolej 374 226 s
place Taman 49 | T | 381 222 13 10
terrace 381 222 s
terrace 382 226 s
terrace 381 230 s
place Taman 50 | T | 404 222 12 11
terrace 404 222 s
terrace 404 227 s
terrace 404 231 s
place Bungalow Hill 9 | B | 422 224 19 9
bungalow 422 224 s
bungalow 429 224 s
bungalow 436 225 s
bungalow 426 229 s
place Kampung 43 | K | 466 222 13 11
kampung 466 222 s
kampung 471 222 s
kampung 476 223 s
kampung 466 229 e
kampung 471 230 s
kampung 476 229 s
place Golf Club 2 | Z | 480 222 14 11
golf 480 222 s
place Taman 51 | T | 266 239 13 10
terrace 266 239 s
terrace 267 243 s
terrace 266 247 s
place Park 17 | P | 283 237 14 11
park 283 237 s
gym 292 239 s
place College and Library 7 | E | 300 239 13 10
kolej 300 239 s
library 307 239 s
hall 303 245 s
place Worship Row 16 | J | 321 237 19 10
masjid 321 237 s
tokong 329 237 s
kuil 329 243 s
gereja 335 240 s
place Taman 52 | T | 343 238 12 11
terrace 343 238 s
terrace 343 243 s
terrace 343 247 s
place Park 18 | P | 358 237 14 11
gym 358 241 s
park 364 237 s
place Taman 53 | T | 375 237 17 12
terrace 375 237 e
terrace 380 238 s
terrace 380 244 s
place Bungalow Hill 10 | B | 401 239 13 10
bungalow 401 239 s
bungalow 408 240 s
bungalow 402 245 s
bungalow 409 245 s
place School and Clinic 22 | Q | 417 241 13 8
hospital 417 241 s
school 425 241 s
place Kampung 44 | K | 439 242 19 7
kampung 439 242 s
kampung 444 243 s
kampung 449 242 s
kampung 454 243 s
kampung 441 246 s
kampung 451 246 s
place Kampung 45 | K | 461 239 14 10
kampung 461 240 s
kampung 466 239 s
kampung 472 240 s
kampung 462 246 s
kampung 467 245 s
kampung 472 246 s
place Golf Club 3 | Z | 478 237 14 11
golf 478 237 s
place Tech Corner 6 | H | 264 254 14 10
techhub 274 254 s
shoplot 264 255 s
shoplot 269 255 s
shoplot 264 261 s
shoplot 268 261 s
place Park 19 | P | 280 253 14 11
park 280 253 s
gym 289 255 s
place Park 20 | P | 315 253 14 11
gym 315 257 s
park 321 253 s
place Taman 54 | T | 330 253 12 11
terrace 330 253 s
terrace 330 258 s
terrace 330 262 s
place Bungalow Hill 11 | B | 363 253 12 11
bungalow 363 253 e
bungalow 369 253 s
bungalow 363 260 s
bungalow 370 259 e
place Kampung 46 | K | 377 255 17 9
kampung 377 255 e
kampung 377 260 s
kampung 383 256 s
kampung 384 261 s
kampung 390 255 s
kampung 390 260 e
place Kampung 47 | K | 400 253 13 11
kampung 400 253 s
kampung 405 253 s
kampung 410 254 s
kampung 400 260 e
kampung 405 261 s
kampung 410 260 s
place Worship Row 17 | J | 415 255 19 9
tokong 415 255 s
gereja 415 261 s
masjid 421 255 s
kuil 429 258 s
place Padi Fields 25 | A | 436 253 14 11
padi 436 253 s 14x6
kampung 436 261 s
kampung 441 260 s
kampung 447 261 s
place Kampung 48 | K | 457 257 19 7
kampung 457 257 s
kampung 462 258 s
kampung 467 257 s
kampung 472 258 s
kampung 459 261 s
kampung 469 261 s
place Padi Fields 26 | A | 478 253 15 11
padi 478 258 s 15x6
kampung 478 253 s
kampung 484 254 s
kampung 490 253 s
place School and Clinic 23 | Q | 242 271 16 9
school 242 272 s*
hospital 251 271 s
place Park 21 | P | 282 268 14 11
park 282 268 s
gym 291 270 s
place School and Clinic 24 | Q | 299 271 13 9
school 299 272 s
hospital 305 271 s
place Kampung 49 | K | 337 270 14 10
kampung 337 271 s
kampung 342 270 s
kampung 348 271 s
kampung 338 277 s
kampung 343 276 s
kampung 348 277 s
place Kampung 50 | K | 356 271 17 9
kampung 356 271 e
kampung 356 276 s
kampung 362 272 s
kampung 363 277 s
kampung 369 271 s
kampung 369 276 e
place Kampung 51 | K | 402 268 13 11
kampung 402 268 s
kampung 407 268 s
kampung 412 269 s
kampung 402 275 e
kampung 407 276 s
kampung 412 275 s
place Padi Fields 27 | A | 418 270 18 10
padi 423 270 s 13x6
kampung 418 270 s
kampung 418 275 s
kampung 427 277 s
place Hill 7 | m | 444 269 14 11
hill 444 269 s
place Hill 8 | m | 461 268 14 11
hill 461 268 s
place Hill 9 | m | 478 269 14 11
hill 478 269 s
place Lake 17 | k | 241 284 14 11
lake 241 284 s
place Park 22 | P | 256 284 14 11
gym 256 288 s
park 262 284 s
place Worship Row 18 | J | 271 285 19 10
masjid 271 285 s
tokong 279 285 s
kuil 279 291 s
gereja 285 288 s
place Park 23 | P | 295 284 14 11
park 295 284 s
gym 304 286 s
place Lake 18 | k | 310 284 14 11
lake 310 284 s
place Kampung 52 | K | 325 288 19 7
kampung 325 288 s
kampung 330 289 s
kampung 335 288 s
kampung 340 289 s
kampung 327 292 s
kampung 337 292 s
place School and Clinic 25 | Q | 345 287 13 8
hospital 345 287 s
school 353 287 s
place Padi Fields 28 | A | 363 284 14 11
padi 363 284 s 14x6
kampung 363 292 s
kampung 368 291 s
kampung 374 292 s
place Padi Fields 29 | A | 379 284 15 11
padi 379 289 s 15x6
kampung 379 284 s
kampung 385 285 s
kampung 391 284 s
place Kampung 53 | K | 401 284 14 10
kampung 401 285 s
kampung 406 284 s
kampung 412 285 s
kampung 402 291 s
kampung 407 290 s
kampung 412 291 s
place Padi Fields 30 | A | 418 285 18 10
padi 423 285 s 13x6
kampung 418 285 s
kampung 418 290 s
kampung 427 292 s
place Hill 10 | m | 444 284 14 11
hill 444 284 s
place Hill 11 | m | 461 284 14 11
hill 461 284 s
place Hill 12 | m | 478 284 14 11
hill 478 284 s
place School and Clinic 26 | Q | 244 302 16 9
school 244 303 s*
hospital 253 302 s
place Padi Fields 31 | A | 275 299 14 11
padi 275 299 s 14x6
kampung 275 307 s
kampung 280 306 s
kampung 286 307 s
place Padi Fields 32 | A | 315 299 15 11
padi 315 304 s 15x6
kampung 315 299 s
kampung 321 300 s
kampung 327 299 s
place Worship Row 19 | J | 345 301 19 10
masjid 345 301 s
tokong 353 301 s
kuil 353 307 s
gereja 359 304 s
place Kampung 54 | K | 371 302 17 9
kampung 371 302 e
kampung 371 307 s
kampung 377 303 s
kampung 378 308 s
kampung 384 302 s
kampung 384 307 e
place Padi Fields 33 | A | 401 299 18 10
padi 406 299 s 13x6
kampung 401 299 s
kampung 401 304 s
kampung 410 306 s
place Hill 13 | m | 422 300 14 11
hill 422 300 s
place Hill 14 | m | 439 299 14 11
hill 439 299 s
place Hill 15 | m | 461 300 14 11
hill 461 300 s
place Hill 16 | m | 478 299 14 11
hill 478 299 s

# plots the town grows on, in the order they are built
grow 294 142 palm
grow 186 222 scrub
grow 140 191 forest
grow 255 65 palm
grow 113 127 scrub
grow 227 19 forest
grow 223 300 palm
grow 172 254 scrub
grow 261 268 forest
grow 228 3 palm
grow 165 50 scrub
grow 320 222 forest
grow 340 96 palm
grow 299 253 scrub
grow 347 207 forest
grow 129 66 palm
grow 96 207 scrub
grow 169 285 forest
grow 415 143 palm
grow 56 192 scrub
grow 308 34 forest
grow 149 19 palm
grow 314 268 scrub
grow 21 143 forest
grow 295 300 palm
grow 149 4 scrub
grow 295 3 forest
grow 347 253 palm
grow 112 269 scrub
grow 33 112 forest
grow 446 160 palm
grow 75 238 scrub
grow 478 142 forest
grow 8 207 palm
grow 377 269 scrub
grow 96 4 forest
grow 379 34 palm
grow 57 34 scrub
grow 441 81 forest
grow 480 191 palm
grow 450 222 scrub
grow 442 50 forest
grow 415 3 palm

# trees
palm 287.4 5.4
bush 273.4 6.4
bush 284.4 9.4
palm 270.4 11.4
palm 281.4 14.4
bush 267.4 15.4
bush 277.4 18.4
palm 262.4 20.4
palm 272.4 23.4
bush 258.4 24.4
bush 268.4 27.4
palm 253.4 29.4
bush 259.4 36.4
palm 244.4 38.4
palm 254.4 41.4
bush 239.4 42.4
palm 234.4 47.4
palm 244.4 50.4
bush 230.4 51.4
bush 240.4 54.4
palm 225.4 56.4
palm 236.4 59.4
bush 222.4 60.4
bush 233.4 63.4
palm 218.4 65.4
palm 229.4 68.4
bush 216.4 69.4
bush 227.4 72.4
palm 213.4 74.4
palm 225.4 77.4
bush 212.4 78.4
bush 224.4 81.4
palm 211.4 83.4
palm 224.4 86.4
bush 211.4 87.4
bush 224.4 90.4
bush 213.4 96.4
bush 227.4 99.4
palm 215.4 101.4
palm 230.4 104.4
bush 217.4 105.4
bush 232.4 108.4
palm 221.4 110.4
palm 236.4 113.4
bush 223.4 114.4
bush 238.4 117.4
palm 227.4 119.4
palm 242.4 122.4
palm 233.4 128.4
palm 248.4 131.4
bush 236.4 132.4
bush 251.4 135.4
palm 239.4 137.4
bush 241.4 141.4
bush 255.4 144.4
palm 243.4 146.4
palm 257.4 149.4
bush 245.4 150.4
bush 259.4 153.4
bush 263.4 162.4
palm 251.4 164.4
palm 266.4 167.4
bush 253.4 168.4
bush 268.4 171.4
palm 256.4 173.4
palm 270.4 176.4
bush 257.4 177.4
bush 271.4 180.4
palm 259.4 182.4
bush 260.4 186.4
palm 261.4 191.4
palm 275.4 194.4
bush 262.4 195.4
bush 275.4 198.4
palm 262.4 200.4
palm 275.4 203.4
bush 261.4 204.4
bush 274.4 207.4
palm 260.4 209.4
palm 272.4 212.4
bush 259.4 213.4
bush 270.4 216.4
bush 254.4 222.4
bush 265.4 225.4
palm 251.4 227.4
palm 262.4 230.4
bush 248.4 231.4
palm 244.4 236.4
palm 255.4 239.4
bush 241.4 240.4
bush 252.4 243.4
palm 237.4 245.4
palm 248.4 248.4
bush 234.4 249.4
bush 245.4 252.4
palm 231.4 254.4
palm 242.4 257.4
bush 228.4 258.4
bush 239.4 261.4
palm 224.4 263.4
bush 222.4 267.4
bush 232.4 270.4
palm 218.4 272.4
palm 228.4 275.4
bush 215.4 276.4
bush 225.4 279.4
palm 221.4 284.4
bush 207.4 285.4
bush 218.4 288.4
palm 203.4 290.4
palm 214.4 293.4
bush 200.4 294.4
palm 196.4 299.4
palm 207.4 302.4
bush 194.4 303.4
bush 205.4 306.4
palm 191.4 308.4
palm 202.4 311.4
bush 189.4 312.4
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
rain 290.5 1.6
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
rain 481.3 1.4
palm 485.4 1.4
rain 489.5 1.6
rain 3.5 4.5
rain 19.3 4.3
rain 39.3 4.3
rain 43.5 4.5
palm 51.4 4.5
rain 59.3 4.3
rain 63.5 4.5
palm 71.4 4.5
rain 80.3 4.3
palm 92.4 4.5
palm 131.4 4.5
rain 139.3 4.3
rain 143.5 4.5
rain 183.5 4.5
rain 203.5 4.5
palm 211.4 4.5
rain 219.3 4.3
rain 223.5 4.5
rain 259.3 4.3
rain 263.5 4.5
palm 291.4 4.5
palm 331.4 4.5
rain 343.5 4.5
rain 363.5 4.5
rain 380.3 4.3
rain 383.5 4.5
palm 391.4 4.5
rain 403.5 4.5
palm 411.4 4.5
palm 451.4 4.5
palm 492.4 4.5
rain 1.5 7.5
rain 5.3 7.3
palm 53.4 7.5
palm 93.4 7.5
palm 114.4 7.5
rain 125.3 7.3
palm 133.4 7.5
rain 145.3 7.3
rain 185.3 7.3
rain 225.3 7.3
rain 261.5 7.5
rain 265.3 7.3
palm 293.4 7.5
rain 345.3 7.3
rain 381.5 7.5
rain 385.3 7.3
rain 401.5 7.5
rain 405.3 7.3
palm 413.4 7.5
rain 441.5 7.5
palm 453.4 7.5
palm 474.4 7.5
palm 493.4 7.5
rain 3.3 10.4
palm 39.4 10.5
palm 179.4 10.5
rain 183.3 10.4
rain 224.3 10.4
palm 259.4 10.5
rain 263.3 10.4
rain 343.3 10.4
rain 363.3 10.4
palm 380.4 10.5
rain 383.3 10.4
palm 459.4 10.5
rain 475.5 10.6
rain 495.5 10.6
rain 259.5 16.6
rain 280.5 17.6
palm 1.4 19.4
rain 14.5 19.6
rain 49.3 19.4
rain 54.5 19.6
rain 73.5 19.6
rain 90.3 19.4
palm 101.4 19.4
rain 109.3 19.4
rain 113.5 19.6
rain 169.3 19.4
rain 173.5 19.6
palm 181.4 19.4
rain 189.3 19.4
rain 193.5 19.6
rain 249.3 19.4
rain 253.5 19.6
palm 281.4 20.4
rain 329.3 19.4
rain 333.5 19.6
palm 381.4 19.4
rain 389.3 19.4
rain 393.5 19.6
rain 413.5 19.6
palm 421.4 19.4
rain 429.3 19.4
rain 453.5 19.6
rain 474.5 19.6
rain 493.5 19.6
rain 55.3 22.4
rain 72.5 22.6
rain 96.3 22.4
rain 115.3 22.4
palm 184.4 22.4
rain 195.3 22.4
rain 251.5 22.6
rain 255.3 22.4
rain 275.3 22.4
palm 284.4 22.4
palm 403.4 23.4
rain 431.5 22.6
rain 452.5 22.6
rain 475.3 22.4
rain 492.5 22.6
rain 6.5 25.6
rain 26.5 25.6
rain 33.3 26.4
rain 45.5 26.6
palm 49.4 25.4
rain 54.3 25.4
rain 73.3 25.4
palm 90.4 25.4
palm 109.4 25.4
rain 165.5 26.6
palm 170.4 26.4
palm 249.4 25.4
rain 253.3 25.4
rain 273.3 26.4
rain 285.5 25.6
rain 453.3 25.4
rain 474.3 25.4
rain 493.3 25.4
rain 1.3 31.4
palm 11.4 34.4
rain 19.3 34.3
rain 23.5 34.5
palm 31.4 34.4
rain 39.3 34.3
rain 43.5 34.5
palm 72.4 34.4
rain 79.3 34.3
rain 83.5 34.5
palm 131.4 34.4
rain 139.3 34.3
rain 143.5 34.5
palm 151.4 34.4
rain 159.3 34.3
rain 163.5 34.5
palm 171.4 34.4
palm 191.4 34.4
rain 199.3 34.3
rain 203.5 34.5
palm 211.4 34.4
rain 219.3 34.3
rain 223.5 34.5
palm 231.4 34.4
rain 239.3 34.3
rain 243.5 34.5
rain 263.5 34.5
rain 283.5 34.5
rain 300.3 34.3
rain 323.5 34.5
rain 360.3 34.3
rain 399.3 34.3
rain 419.3 34.3
rain 423.5 34.5
palm 431.4 34.4
rain 439.3 34.3
rain 459.3 34.3
rain 1.5 37.5
rain 6.3 37.3
rain 25.3 37.3
rain 46.3 37.3
palm 54.4 37.4
rain 186.3 37.3
rain 221.5 37.5
rain 225.3 37.3
palm 233.4 37.4
rain 241.5 37.5
rain 262.5 37.5
rain 282.5 37.5
rain 301.5 37.5
rain 306.3 37.3
palm 434.4 37.4
rain 461.5 37.5
rain 466.3 38.3
rain 482.5 37.5
palm 19.4 40.4
rain 24.3 41.3
palm 39.4 40.4
rain 55.5 40.5
palm 200.4 40.4
rain 203.3 41.3
palm 219.4 40.4
rain 223.3 40.3
rain 235.5 40.5
palm 259.4 40.4
rain 263.3 40.3
rain 283.3 40.3
palm 300.4 40.4
rain 323.3 40.3
palm 340.4 40.4
palm 360.4 40.4
palm 399.4 40.4
palm 439.4 40.4
rain 219.5 46.5
rain 231.3 46.3
palm 1.4 49.4
rain 9.3 50.3
rain 13.5 50.5
palm 21.4 50.4
palm 41.4 50.4
rain 49.3 50.3
palm 61.4 50.4
rain 69.3 50.3
rain 73.5 50.5
rain 89.3 50.3
palm 101.4 50.4
rain 109.3 50.3
palm 122.4 50.4
rain 129.3 50.3
rain 133.5 50.5
palm 181.4 50.4
rain 189.3 50.3
rain 193.5 50.5
palm 221.4 49.4
rain 253.5 49.5
palm 261.4 49.4
rain 269.3 49.3
rain 273.5 49.5
palm 321.4 49.4
rain 329.3 49.3
rain 333.5 49.5
rain 354.5 49.5
palm 361.4 49.4
rain 369.3 49.3
palm 401.4 49.4
rain 409.3 49.3
rain 413.5 49.5
palm 421.4 49.4
rain 429.3 49.3
rain 433.5 49.5
rain 469.3 49.3
rain 493.5 49.5
palm 44.4 52.4
palm 64.4 52.4
rain 71.5 53.5
palm 123.4 53.4
rain 132.5 53.5
palm 163.4 52.4
rain 196.3 52.3
palm 223.4 52.4
palm 243.4 53.4
rain 271.5 52.5
palm 323.4 52.4
palm 363.4 52.4
palm 403.4 52.4
rain 411.5 52.5
rain 415.3 52.3
rain 475.3 52.3
rain 74.3 55.3
palm 89.4 55.4
rain 133.3 56.3
palm 189.4 55.4
rain 206.5 56.5
rain 246.5 55.5
rain 274.3 55.3
rain 286.5 55.5
rain 493.3 55.3
rain 1.3 61.3
palm 11.4 65.5
rain 19.3 65.3
rain 23.5 65.5
palm 31.4 65.5
rain 59.3 65.3
rain 63.5 65.5
palm 71.4 65.5
palm 111.4 65.5
rain 119.3 65.3
rain 123.5 65.5
rain 179.3 65.3
rain 183.5 65.5
palm 191.4 65.5
palm 211.4 65.5
rain 299.3 65.3
rain 303.5 65.5
palm 371.4 65.5
rain 380.3 65.3
rain 383.5 65.5
palm 391.4 65.5
rain 399.3 65.3
rain 403.5 65.5
palm 411.4 65.5
rain 419.3 65.3
rain 459.3 65.3
rain 1.5 67.5
rain 6.3 67.3
palm 14.4 67.5
rain 41.5 67.5
rain 66.3 67.3
palm 74.4 67.5
rain 121.5 68.5
rain 126.3 67.3
rain 145.3 68.3
palm 153.4 68.5
rain 186.3 67.3
palm 194.4 67.5
rain 205.3 67.3
palm 213.4 68.5
palm 233.4 67.5
rain 301.5 68.5
rain 305.3 68.3
palm 314.4 67.5
palm 493.4 67.5
palm 59.4 70.5
rain 75.5 70.5
rain 96.5 71.5
palm 100.4 70.5
rain 103.3 71.3
rain 195.5 70.5
palm 399.4 70.5
palm 419.4 70.5
palm 440.4 70.5
rain 443.3 70.3
palm 459.4 70.5
rain 476.5 70.5
rain 59.5 76.5
palm 75.4 76.5
rain 179.5 76.5
rain 199.5 76.5
rain 231.3 76.3
palm 1.4 79.5
rain 209.3 79.3
rain 229.3 79.3
rain 233.5 79.5
rain 269.3 80.3
rain 273.5 80.5
rain 294.5 80.5
palm 301.4 80.5
rain 354.5 80.5
palm 381.4 80.5
rain 389.3 80.3
rain 393.5 80.5
rain 429.3 80.3
rain 433.5 80.5
palm 461.4 80.5
rain 469.3 80.3
rain 473.5 80.5
rain 489.3 80.3
rain 11.5 82.5
palm 24.4 82.5
palm 43.4 82.5
rain 51.5 82.5
rain 75.3 82.3
rain 111.5 82.5
rain 131.5 82.5
rain 231.5 82.5
palm 363.4 83.5
rain 375.3 82.3
palm 464.4 82.5
rain 471.5 83.5
rain 476.3 82.3
palm 90.4 85.5
rain 173.3 86.3
rain 186.5 86.5
rain 205.5 85.5
palm 229.4 85.5
rain 233.3 85.3
rain 285.5 85.5
rain 1.3 91.3
palm 6.4 91.5
rain 9.5 91.5
palm 25.4 91.5
rain 29.5 91.5
palm 65.4 91.5
rain 90.5 91.5
palm 205.4 91.5
rain 209.5 91.5
rain 229.5 91.5
rain 261.3 91.3
rain 290.5 91.5
rain 301.3 91.3
palm 305.4 91.5
rain 361.3 91.3
palm 365.4 91.5
rain 421.3 91.3
palm 466.4 91.5
rain 469.5 91.5
palm 485.4 91.5
rain 489.5 91.5
rain 1.5 97.5
rain 6.3 97.3
palm 13.4 97.5
rain 21.5 97.5
rain 25.3 97.3
palm 33.4 97.5
rain 61.5 97.5
rain 65.3 97.3
palm 73.4 97.5
rain 81.5 97.5
rain 85.3 97.3
palm 153.4 97.5
rain 161.5 97.5
rain 165.3 97.3
palm 173.4 97.5
rain 181.5 97.5
rain 185.3 97.3
palm 194.4 97.5
rain 205.3 97.3
palm 233.4 97.5
rain 246.3 97.3
palm 253.4 97.5
rain 301.5 97.5
rain 325.3 97.3
palm 373.4 97.5
palm 393.4 97.5
palm 414.4 97.5
palm 474.4 97.5
rain 486.3 97.3
palm 493.4 97.5
rain 43.3 100.3
palm 59.4 100.5
rain 96.5 101.5
palm 160.4 100.5
rain 175.5 100.5
rain 184.3 100.3
rain 195.5 100.5
rain 295.5 101.5
palm 480.4 100.5
rain 51.3 107.3
palm 55.4 106.5
rain 59.5 106.5
rain 199.5 106.5
rain 211.3 106.3
palm 276.4 106.5
rain 279.5 106.5
rain 392.3 106.3
rain 399.5 106.5
palm 415.4 106.5
rain 419.5 106.5
palm 475.4 106.5
rain 479.5 106.5
rain 491.3 106.3
palm 1.4 109.5
rain 209.3 109.3
rain 213.5 109.5
rain 11.5 112.5
rain 15.3 112.3
palm 23.4 112.5
rain 31.5 112.5
rain 51.5 112.5
rain 56.3 112.3
rain 75.3 112.3
palm 83.4 112.5
rain 151.5 112.5
rain 211.5 112.5
rain 215.3 112.3
palm 243.4 112.5
rain 251.5 112.5
rain 315.3 112.3
palm 364.4 112.5
rain 371.5 112.5
rain 375.3 112.3
palm 403.4 112.5
rain 411.5 112.5
rain 431.5 112.5
rain 435.3 112.3
palm 463.4 112.5
rain 476.3 112.3
rain 6.5 115.5
palm 9.4 115.5
palm 29.4 115.5
palm 49.4 115.5
rain 73.3 115.3
palm 90.4 115.5
rain 126.5 115.5
palm 129.4 115.5
rain 134.3 115.3
rain 205.5 115.5
palm 209.4 115.5
rain 213.3 115.3
rain 245.5 115.5
palm 249.4 115.5
rain 253.3 115.3
rain 273.3 116.3
rain 285.5 115.5
palm 309.4 116.5
rain 314.3 116.3
palm 350.4 116.5
rain 385.5 115.5
palm 390.4 115.5
rain 393.3 115.3
rain 446.5 115.5
rain 493.3 115.3
rain 1.3 121.3
palm 6.4 121.5
rain 9.5 121.5
rain 29.5 121.5
rain 49.5 121.5
palm 65.4 122.5
rain 90.5 121.5
rain 102.3 121.3
palm 105.4 121.5
rain 121.3 121.3
rain 149.5 122.5
palm 205.4 121.5
rain 209.5 121.5
rain 221.3 121.3
palm 225.4 122.5
palm 245.4 121.5
rain 249.5 121.5
palm 265.4 121.5
rain 269.5 121.5
palm 285.4 122.5
palm 425.4 122.5
palm 446.4 121.5
rain 449.5 122.5
rain 461.3 122.3
rain 1.5 127.5
rain 6.3 127.3
palm 13.4 127.5
rain 21.5 127.5
rain 25.3 127.3
palm 33.4 127.5
rain 41.5 127.5
rain 45.3 127.3
rain 61.5 127.5
rain 65.3 127.3
palm 73.4 127.5
rain 81.5 127.5
rain 85.3 127.3
rain 101.5 127.5
palm 133.4 127.5
rain 141.5 127.5
rain 146.3 127.3
rain 161.5 127.5
rain 165.3 127.3
palm 173.4 127.5
palm 193.4 127.5
rain 201.5 127.5
rain 205.3 127.3
rain 222.5 127.5
rain 246.3 127.3
palm 253.4 127.5
rain 401.5 127.5
rain 405.3 127.3
palm 493.4 127.5
rain 56.5 130.6
rain 83.3 130.4
rain 96.5 130.6
palm 99.4 130.5
rain 156.5 131.6
palm 159.4 131.5
rain 175.5 130.6
palm 200.4 130.5
rain 223.3 130.4
palm 299.4 130.5
rain 335.5 130.6
palm 380.4 130.5
rain 383.3 130.4
rain 415.5 130.6
rain 423.3 130.4
rain 444.3 130.4
rain 455.5 130.6
palm 460.4 131.5
palm 56.4 136.5
rain 151.3 137.4
palm 156.4 137.5
rain 159.5 137.6
rain 191.3 136.4
rain 231.3 136.4
palm 235.4 136.5
rain 299.5 136.6
rain 311.3 137.4
palm 315.4 136.5
palm 335.4 136.5
rain 340.5 137.6
rain 351.3 136.4
palm 475.4 137.5
rain 480.5 137.6
rain 491.3 136.4
palm 1.4 139.5
rain 230.3 139.4
rain 233.5 139.6
rain 253.5 139.6
palm 3.4 143.5
rain 11.5 143.6
rain 36.3 143.4
palm 43.4 143.5
rain 51.5 143.6
rain 56.3 143.4
rain 75.3 143.4
palm 83.4 143.5
rain 111.5 143.6
palm 143.4 143.5
rain 211.5 143.6
rain 231.5 142.6
rain 235.3 142.4
palm 263.4 142.5
rain 271.5 142.6
palm 283.4 142.5
rain 335.3 142.4
palm 343.4 142.5
palm 383.4 142.5
rain 391.5 142.6
palm 443.4 142.5
rain 451.5 142.6
rain 455.3 142.4
rain 471.5 142.6
rain 475.3 142.4
rain 6.5 145.6
rain 14.3 145.4
rain 73.3 146.4
palm 90.4 145.5
rain 114.3 145.4
rain 125.5 146.6
palm 210.4 146.5
palm 230.4 145.5
rain 233.3 145.4
rain 265.5 145.6
palm 269.4 145.5
rain 493.3 145.4
rain 1.3 151.4
rain 90.5 151.6
rain 110.5 152.6
rain 149.5 152.6
rain 182.3 152.4
rain 230.5 151.6
rain 241.3 151.4
rain 262.3 151.4
palm 265.4 151.5
rain 269.5 151.6
rain 441.3 152.4
palm 446.4 152.5
rain 15.5 160.6
palm 19.4 160.5
rain 23.3 160.4
rain 43.3 160.4
rain 55.5 160.6
palm 59.4 160.5
rain 63.3 160.4
rain 75.5 160.6
palm 139.4 160.5
rain 143.3 160.4
rain 175.5 160.6
palm 179.4 160.5
palm 200.4 160.5
rain 203.3 160.4
rain 215.5 160.6
palm 219.4 160.5
rain 223.3 160.4
palm 279.4 160.5
rain 283.3 160.4
palm 300.4 160.5
rain 303.3 160.4
rain 335.5 160.6
palm 339.4 160.5
rain 343.3 160.4
rain 364.3 160.4
rain 375.5 160.6
palm 439.4 160.5
rain 475.5 160.6
palm 479.4 160.5
rain 483.3 160.4
palm 75.4 166.5
rain 271.3 166.4
rain 359.5 167.6
rain 439.5 167.6
palm 1.4 169.5
palm 22.4 169.5
rain 33.5 170.6
rain 90.3 169.4
rain 130.3 170.4
rain 149.3 169.4
rain 249.3 169.4
palm 301.4 170.5
rain 309.3 169.4
palm 321.4 170.5
rain 349.3 169.4
palm 362.4 169.5
rain 410.3 170.4
palm 481.4 170.5
rain 493.5 169.6
rain 251.5 172.6
rain 271.5 172.6
rain 6.5 176.6
palm 9.4 176.5
rain 13.3 176.4
rain 45.5 176.6
palm 49.4 176.5
rain 53.3 176.4
rain 125.5 176.6
palm 129.4 176.5
rain 133.3 176.4
palm 150.4 176.5
palm 169.4 176.5
rain 173.3 176.4
rain 226.5 176.6
palm 229.4 176.5
palm 249.4 175.5
rain 253.3 175.4
rain 285.5 175.6
palm 289.4 175.5
rain 293.3 175.4
rain 333.3 175.4
rain 345.5 175.6
rain 365.5 175.6
palm 369.4 175.5
rain 373.3 175.4
rain 385.5 175.6
palm 389.4 175.5
rain 393.3 175.4
rain 485.5 175.6
palm 489.4 175.5
rain 493.3 175.4
rain 1.3 181.4
rain 110.5 181.6
rain 121.3 181.4
rain 129.5 182.6
rain 141.3 181.4
palm 145.4 182.5
rain 149.5 181.6
rain 201.3 181.4
palm 205.4 181.5
rain 209.5 181.6
rain 249.5 181.6
rain 301.3 181.4
rain 362.3 182.4
palm 405.4 181.5
rain 39.3 184.4
rain 59.3 184.4
rain 199.3 184.4
rain 239.3 184.4
palm 251.4 184.5
palm 332.4 184.5
rain 363.5 185.6
palm 451.4 185.5
rain 459.3 185.4
rain 1.5 187.6
palm 40.4 191.5
rain 43.3 191.4
rain 75.5 191.6
palm 79.4 191.5
rain 83.3 191.4
rain 96.5 191.6
palm 99.4 191.5
rain 124.3 191.4
rain 135.5 191.6
rain 155.5 191.6
palm 159.4 191.5
rain 163.3 191.4
rain 175.5 191.6
palm 179.4 191.5
rain 183.3 191.4
rain 195.5 191.6
rain 235.5 191.6
palm 239.4 191.5
rain 255.5 191.6
rain 275.5 191.6
palm 279.4 191.5
rain 283.3 191.4
rain 315.5 191.6
palm 319.4 191.5
palm 399.4 191.5
rain 403.3 191.4
rain 415.5 191.6
palm 419.4 191.5
rain 423.3 191.4
rain 435.5 191.6
palm 439.4 191.5
rain 443.3 191.4
rain 456.5 191.6
palm 459.4 191.5
rain 463.3 191.4
rain 191.3 197.4
palm 195.4 196.5
rain 251.3 196.4
palm 255.4 196.5
rain 259.5 196.6
rain 279.5 196.6
rain 291.3 197.4
palm 295.4 197.5
rain 299.5 197.6
palm 1.4 199.5
rain 230.3 199.4
palm 242.4 199.5
rain 249.3 199.4
rain 253.5 199.6
palm 281.4 199.5
palm 441.4 200.5
rain 449.3 199.4
rain 155.3 202.4
palm 163.4 202.5
palm 223.4 202.5
rain 231.5 202.6
rain 251.5 202.6
rain 255.3 202.4
palm 283.4 202.5
palm 249.4 205.5
rain 253.3 205.4
rain 285.5 205.6
palm 290.4 206.5
rain 293.3 206.4
rain 305.5 206.6
rain 325.5 206.6
palm 329.4 206.5
rain 333.3 206.4
rain 385.5 206.6
palm 389.4 206.5
rain 393.3 206.4
rain 413.3 206.4
rain 425.5 206.6
palm 429.4 206.5
palm 449.4 206.5
rain 453.3 206.4
rain 465.5 206.6
palm 469.4 206.5
rain 473.3 206.4
rain 1.3 211.4
palm 6.4 211.5
palm 25.4 211.5
rain 42.3 211.4
rain 129.5 211.6
rain 249.5 211.6
rain 281.3 211.4
palm 285.4 211.5
rain 290.5 211.6
palm 305.4 211.5
palm 405.4 211.5
rain 23.5 214.6
rain 39.3 214.4
rain 59.3 214.4
rain 63.5 215.6
rain 144.5 214.6
rain 164.5 215.6
palm 251.4 214.5
rain 279.3 214.4
rain 283.5 214.6
rain 1.5 217.6
rain 6.3 217.4
rain 41.5 217.6
rain 66.3 217.4
palm 73.4 217.5
rain 145.3 217.4
rain 161.5 217.6
rain 241.5 217.6
palm 253.4 217.5
palm 273.4 217.5
rain 281.5 217.6
rain 285.3 217.4
palm 333.4 217.5
rain 381.5 217.6
palm 413.4 217.5
rain 39.5 226.6
palm 96.4 226.5
rain 99.5 226.6
rain 151.3 226.4
palm 155.4 227.5
rain 159.5 227.6
rain 171.3 227.4
rain 231.3 226.4
palm 235.4 226.5
rain 239.5 226.6
rain 271.3 226.4
palm 275.4 226.5
rain 279.5 226.6
rain 399.5 226.6
rain 419.5 226.6
rain 471.3 227.4
palm 1.4 229.5
rain 53.5 229.6
rain 69.3 230.4
rain 73.5 229.6
rain 209.3 230.4
rain 233.5 229.6
palm 241.4 229.5
rain 269.3 229.4
rain 273.5 229.6
palm 281.4 229.5
palm 301.4 229.5
palm 401.4 229.5
palm 421.4 229.5
rain 433.5 229.6
palm 442.4 229.5
rain 55.3 232.4
rain 72.5 232.6
rain 136.3 232.4
rain 212.5 232.6
rain 231.5 232.6
rain 235.3 232.4
palm 243.4 232.5
rain 271.5 232.6
rain 275.3 232.4
palm 283.4 232.5
palm 303.4 232.5
rain 335.3 232.4
rain 355.3 232.4
palm 423.4 232.5
rain 432.5 232.6
rain 435.3 232.4
palm 443.4 232.5
rain 233.3 235.4
rain 1.3 241.4
palm 6.4 241.5
rain 9.5 241.6
palm 26.4 241.5
rain 29.5 241.6
palm 46.4 241.5
palm 65.4 241.5
rain 90.5 241.6
palm 125.4 241.5
rain 209.5 241.6
palm 225.4 241.5
palm 265.4 242.5
rain 281.3 241.4
rain 341.3 241.4
palm 345.4 241.5
rain 381.3 241.4
palm 385.4 242.5
rain 389.5 241.6
palm 445.4 241.5
rain 470.5 241.6
rain 59.3 244.4
rain 103.5 244.6
palm 171.4 244.5
palm 191.4 244.5
rain 224.5 244.6
palm 231.4 244.5
rain 263.5 245.6
rain 280.3 244.4
rain 299.3 245.4
palm 312.4 245.5
rain 319.3 244.4
rain 339.3 244.4
rain 399.3 244.4
palm 431.4 244.5
rain 459.3 244.4
rain 464.5 244.6
rain 1.5 247.6
rain 6.3 247.4
rain 26.3 247.4
rain 46.3 247.4
palm 53.4 247.5
rain 66.3 247.4
palm 73.4 247.5
palm 173.4 247.5
rain 225.3 247.4
palm 253.4 247.5
rain 281.5 247.6
palm 293.4 247.5
rain 301.5 248.6
palm 313.4 248.5
rain 321.5 247.6
rain 326.3 247.4
palm 333.4 248.5
rain 341.5 247.6
rain 362.5 248.6
palm 373.4 247.5
rain 381.5 247.6
rain 385.3 248.4
palm 393.4 247.5
rain 445.3 248.4
palm 493.4 247.5
rain 255.5 250.6
rain 31.3 256.4
palm 35.4 256.4
rain 39.5 256.6
palm 96.4 256.4
rain 211.3 256.4
palm 215.4 256.4
rain 219.5 256.6
rain 251.3 256.4
palm 255.4 256.4
rain 331.3 256.4
rain 339.5 256.6
palm 375.4 256.4
rain 431.3 256.4
palm 455.4 256.4
rain 471.3 256.4
palm 475.4 256.4
palm 1.4 259.4
rain 53.5 259.6
rain 69.3 259.4
rain 90.3 259.4
rain 113.5 259.6
rain 133.5 259.6
rain 150.3 259.4
rain 209.3 259.4
rain 213.5 259.6
palm 221.4 259.4
palm 242.4 260.4
rain 249.3 259.4
rain 253.5 259.6
palm 381.4 259.4
palm 24.4 262.4
rain 35.3 263.4
rain 75.3 262.4
palm 84.4 262.4
rain 96.3 262.4
rain 111.5 263.6
palm 123.4 263.4
rain 211.5 262.6
rain 215.3 262.4
palm 243.4 263.4
rain 251.5 262.6
rain 255.3 262.4
rain 291.5 263.6
rain 375.3 263.4
rain 455.3 262.4
palm 463.4 263.4
rain 475.3 262.4
palm 209.4 265.4
rain 213.3 265.4
rain 1.3 271.4
palm 6.4 271.4
rain 9.5 271.6
palm 26.4 271.4
rain 29.5 271.6
palm 46.4 271.4
palm 65.4 271.4
palm 85.4 271.4
rain 129.5 271.6
rain 141.3 271.4
palm 145.4 271.4
rain 189.5 271.6
rain 209.5 271.6
palm 346.4 271.4
palm 366.4 271.4
palm 405.4 272.4
rain 410.5 272.6
rain 442.3 271.4
rain 59.3 274.4
rain 99.3 274.4
rain 103.5 274.6
palm 211.4 274.4
palm 231.4 274.4
rain 240.3 274.4
rain 259.3 274.4
rain 280.3 274.4
rain 340.3 275.4
palm 352.4 274.4
rain 360.3 274.4
palm 392.4 274.4
rain 399.3 274.4
rain 459.3 274.4
rain 1.5 277.6
rain 6.3 277.4
rain 26.3 277.4
rain 46.3 277.4
palm 53.4 277.4
rain 66.3 277.4
palm 73.4 277.4
rain 146.3 278.4
palm 153.4 277.4
rain 162.5 277.6
rain 165.3 277.4
palm 173.4 277.4
rain 185.3 278.4
palm 233.4 277.4
rain 241.5 278.6
palm 293.4 278.4
palm 333.4 277.4
palm 353.4 277.4
rain 361.5 277.6
palm 374.4 277.4
palm 393.4 277.4
rain 422.5 277.6
rain 425.3 277.4
palm 433.4 277.4
rain 442.5 277.6
palm 493.4 277.4
rain 71.3 286.4
rain 139.5 286.6
rain 191.3 286.4
palm 195.4 286.4
rain 199.5 286.6
rain 231.3 286.4
palm 235.4 286.4
palm 256.4 286.4
rain 259.5 286.6
rain 331.3 286.4
palm 335.4 286.4
rain 339.5 286.6
rain 399.5 286.6
palm 416.4 286.4
rain 459.5 286.6
palm 476.4 286.4
palm 1.4 289.4
rain 9.3 289.4
rain 29.3 289.4
rain 53.5 289.6
rain 89.3 289.4
palm 142.4 289.4
rain 189.3 289.4
rain 193.5 289.6
palm 221.4 289.4
rain 229.3 289.4
rain 233.5 289.6
palm 442.4 289.4
rain 493.5 289.6
rain 71.5 292.6
rain 96.3 292.4
rain 136.3 292.4
palm 143.4 292.4
rain 191.5 292.6
rain 195.3 292.4
palm 223.4 292.4
rain 231.5 292.6
rain 235.3 292.4
rain 335.3 293.4
palm 343.4 293.4
rain 372.5 292.6
rain 416.3 292.4
palm 423.4 292.4
rain 431.5 292.6
rain 435.3 292.4
rain 476.3 292.4
rain 6.5 295.6
palm 9.4 295.4
rain 26.5 295.6
palm 29.4 295.4
rain 46.5 295.6
rain 53.3 295.4
rain 65.5 295.6
palm 89.4 295.4
palm 130.4 295.4
palm 189.4 295.4
rain 193.3 295.4
rain 1.3 301.4
palm 6.4 301.4
rain 9.5 301.6
palm 26.4 301.4
rain 29.5 301.6
palm 46.4 301.4
palm 66.4 301.4
rain 90.5 301.6
rain 141.3 301.4
palm 145.4 301.4
rain 149.5 301.6
rain 161.3 301.4
rain 181.3 301.4
rain 189.5 301.6
rain 210.5 301.6
rain 221.3 301.4
rain 241.3 301.4
palm 245.4 301.4
rain 249.5 301.6
rain 261.3 301.4
palm 265.4 301.4
rain 270.5 301.6
rain 290.5 301.6
rain 310.5 301.6
palm 325.4 301.4
rain 341.3 301.4
rain 361.3 301.4
palm 365.4 301.4
rain 369.5 301.6
rain 381.3 301.4
rain 389.5 301.6
palm 72.4 304.4
rain 99.3 305.4
rain 103.5 305.6
palm 112.4 305.4
rain 140.3 304.4
rain 163.5 304.6
palm 191.4 304.4
palm 211.4 304.4
rain 219.3 304.4
rain 239.3 304.4
rain 263.5 304.6
palm 271.4 304.4
palm 291.4 304.4
palm 311.4 304.4
palm 331.4 304.4
rain 339.3 304.4
rain 343.5 304.6
palm 391.4 304.4
rain 399.3 304.4
rain 420.3 304.4
rain 459.3 304.4
rain 1.5 307.6
rain 6.3 307.4
rain 26.3 307.4
rain 46.3 307.4
palm 53.4 307.4
palm 73.4 307.4
palm 113.4 308.4
rain 121.5 307.6
palm 133.4 307.4
rain 141.5 307.6
rain 162.5 307.6
rain 181.5 307.6
rain 221.5 307.6
rain 241.5 307.6
rain 261.5 307.6
rain 265.3 307.4
palm 273.4 307.4
palm 293.4 307.4
palm 313.4 307.4
palm 333.4 307.4
rain 341.5 307.6
rain 365.3 307.4
rain 382.5 307.6
palm 393.4 307.4
rain 405.3 307.4
palm 414.4 307.4
palm 493.4 307.4
rain 96.5 310.6
rain 116.5 310.6
palm 119.4 310.4
rain 123.3 310.4
rain 135.5 310.6
palm 140.4 310.4
rain 143.3 310.4
palm 159.4 310.4
rain 163.3 310.4
rain 175.5 310.6
rain 216.5 310.6
palm 219.4 310.4
palm 239.4 310.4
rain 243.3 310.4
rain 263.3 310.4
rain 283.3 310.4
palm 339.4 310.4
rain 343.3 310.4
palm 359.4 310.4
rain 363.3 310.4
rain 375.5 310.6
palm 399.4 310.4
rain 403.3 310.4
rain 415.5 310.6
palm 419.4 310.4
palm 459.4 310.4
rain 476.5 310.6
`);
