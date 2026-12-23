// Hand-designed map: Capital town, metropolis size (more than 2,000 founders). Drawn as rows of neighbourhoods in tools/map-plans.py and
// measured by tools/draw-maps.py: change the plan there and run it again, not this file. How to read it: js/data/town-maps.js.
//
// The idea: a seat of government laid out on the east bank. The station road crosses the river to the square with the town hall;
// offices, banks and malls stand round it, and a chain of lakes and parks makes a green axis through the middle. Condos and the
// bungalow hills lie behind the towers, the old shophouse town and the flats across the water in the west, and the few factories
// stay in one corner.
LES.TownMaps.add('capital', 'metropolis', `
size 516 317
river 10  0:186 57:206 120:232 184:217 254:191 317:217
centre 262 158

# streets: kind, h (east-west) or v (north-south), x, y, length, width
trunk h 0 155 516 4
street h 3 16 180 2
street h 3 31 510 2
street h 3 47 195 2
street h 3 62 195 2
street h 3 78 208 2
street h 3 93 510 2
street h 3 109 208 2
street h 3 124 510 2
street h 3 140 208 2
street h 3 173 208 2
street h 3 188 510 2
street h 3 204 195 2
street h 3 219 510 2
street h 3 235 182 2
street h 3 250 182 2
street h 3 266 182 2
street h 3 281 510 2
street h 3 297 201 2
street h 3 312 201 2
street h 216 15 297 2
street h 216 46 297 2
street h 230 62 283 2
street h 230 77 283 2
street h 245 108 268 2
street h 245 139 268 2
street h 245 172 268 2
street h 229 203 284 2
street h 215 234 298 2
street h 215 250 298 2
street h 215 265 298 2
street h 230 296 283 2
street h 230 312 283 2
street v 39 16 17 2
street v 128 16 17 2
main v 180 16 33 3
street v 54 31 18 2
street v 147 47 17 2
street v 38 47 33 2
main v 195 47 33 3
street v 120 62 33 2
street v 166 62 33 2
street v 59 78 17 2
street v 118 109 17 2
street v 159 109 17 2
street v 3 16 126 2
street v 46 93 49 2
street v 16 140 19 2
street v 135 140 19 2
street v 164 140 19 2
main v 208 78 97 3
street v 45 155 20 2
street v 58 173 17 2
street v 123 173 17 2
street v 158 173 17 2
main v 195 173 33 3
street v 35 188 33 2
street v 122 204 17 2
street v 151 204 17 2
street v 48 219 18 2
street v 35 235 17 2
street v 147 235 17 2
street v 48 250 18 2
street v 128 250 33 2
main v 182 204 95 3
main v 90 16 301 3
street v 3 155 159 2
street v 46 281 33 2
street v 130 297 17 2
street v 168 297 17 2
main v 201 297 17 3
street v 247 15 18 2
street v 298 15 18 2
street v 453 15 18 2
street v 216 15 33 2
street v 385 15 33 2
street v 466 31 17 2
street v 285 31 33 2
street v 230 46 33 2
street v 267 62 17 2
street v 305 62 17 2
street v 390 62 17 2
street v 455 62 17 2
street v 284 77 18 2
street v 370 77 18 2
street v 484 77 18 2
street v 297 93 17 2
street v 464 93 33 2
street v 391 93 48 2
street v 284 108 33 2
street v 297 139 20 2
street v 377 139 20 2
street v 462 139 20 2
street v 284 155 19 2
street v 390 155 19 2
street v 245 77 113 2
street v 471 172 33 2
street v 290 188 17 2
street v 373 188 17 2
street v 229 188 33 2
street v 266 203 18 2
street v 303 203 18 2
street v 387 203 18 2
street v 252 219 17 2
street v 290 219 17 2
street v 477 219 17 2
street v 277 234 18 2
street v 371 234 18 2
street v 251 250 17 2
street v 302 250 17 2
street v 388 250 17 2
street v 470 250 17 2
street v 215 219 64 2
street v 283 281 17 2
main v 337 15 302 3
main v 424 15 302 3
street v 511 15 299 2
street v 230 281 33 2
street v 463 281 33 2

# neighbourhoods: name | district letter | x y w h, then what stands in it
place Station Road | N | 0 147 14 8
rail 0 147 s 14x2
station 3 149 s
place Works | W | 8 6 14 9
construction 8 11 s
workshop 8 6 s
warehouse 16 6 s
place Factory | I | 25 7 12 8
factory 25 7 s
place Factory 2 | I | 44 3 14 10
factory 45 4 s
place Works 2 | W | 60 6 14 9
construction 60 6 s
workshop 68 11 s
warehouse 60 11 s
place Factory 3 | I | 76 7 12 8
factory 76 7 s
place Works 3 | W | 95 6 14 9
construction 95 11 s
workshop 95 6 s
warehouse 103 6 s
place Factory 4 | I | 112 3 14 10
factory 113 4 s
place Works 4 | W | 133 6 14 9
construction 133 6 s
workshop 141 11 s
warehouse 133 11 s
place Factory 5 | I | 150 7 12 8
factory 150 7 s
place Works 5 | W | 164 6 14 9
construction 164 11 s
workshop 164 6 s
warehouse 172 6 s
place Works 6 | W | 7 21 14 9
construction 7 21 s
workshop 15 26 s
warehouse 7 26 s
place Works 7 | W | 23 19 14 9
construction 23 24 s
workshop 23 19 s
warehouse 31 19 s
place Factory 6 | I | 44 19 14 10
factory 45 20 s
place Works 8 | W | 61 21 14 9
construction 61 21 s
workshop 69 26 s
warehouse 61 26 s
place Flats | F | 78 19 9 11
flat 78 19 s*
flat 78 25 s*
place Works 9 | W | 96 21 14 9
construction 96 26 s
workshop 96 21 s
warehouse 104 21 s
place Factory 7 | I | 113 22 12 8
factory 113 22 s
place Works 10 | W | 132 19 14 9
construction 132 19 s
workshop 140 24 s
warehouse 132 24 s
place Works 11 | W | 148 21 14 9
construction 148 26 s
workshop 148 21 s
warehouse 156 21 s
place Factory 8 | I | 164 19 14 10
factory 165 20 s
place Works 12 | W | 8 37 14 9
construction 8 37 s
workshop 16 42 s
warehouse 8 42 s
place Factory 9 | I | 24 38 12 8
factory 24 38 s
place Factory 10 | I | 38 36 14 10
factory 39 37 s
place Works 13 | W | 59 37 14 9
construction 59 42 s
workshop 59 37 s
warehouse 67 37 s
place Factory 11 | I | 76 38 12 8
factory 76 38 s
place Factory 12 | I | 96 36 14 10
factory 97 37 s
place Factory 13 | I | 112 38 12 8
factory 112 38 s
place Flats 2 | F | 126 35 9 11
flat 126 35 s*
flat 126 41 s*
place Works 14 | W | 137 37 14 9
construction 137 37 s
workshop 145 42 s
warehouse 137 42 s
place Flats 3 | F | 153 35 9 11
flat 153 35 s*
flat 153 41 s*
place Factory 14 | I | 8 51 14 10
factory 9 52 s
place Factory 15 | I | 24 53 12 8
factory 24 53 s
place Works 15 | W | 42 50 14 9
construction 42 55 s
workshop 42 50 s
warehouse 50 50 s
place Works 16 | W | 58 52 14 9
construction 58 52 s
workshop 66 57 s
warehouse 58 57 s
place Factory 16 | I | 74 50 14 10
factory 75 51 s
place Food Court | D | 95 51 13 10
mamak 95 51 s
hawker 101 51 s
mamak 97 57 s
place School and Clinic | Q | 110 53 13 8
hospital 110 53 s
school 118 53 s
place Flats 4 | F | 125 55 20 6
flat 125 55 s*
flat 136 56 s*
place Flats 5 | F | 152 50 9 11
flat 152 50 s*
flat 152 56 s*
place Park | P | 163 50 14 11
park 163 50 s
gym 172 52 s
place Flats 6 | F | 8 67 12 10
flat 8 68 s
flat 15 67 s
place Works 17 | W | 22 68 14 9
construction 22 73 s
workshop 22 68 s
warehouse 30 68 s
place Flats 7 | F | 42 65 9 11
flat 42 65 s*
flat 42 71 s*
place Flats 8 | F | 53 66 9 11
flat 53 66 s*
flat 53 72 s*
place Factory 17 | I | 63 69 12 8
factory 63 69 s
place Welfare Home | R | 76 68 13 9
welfare 76 69 s
flat 84 68 s
place Welfare Home 2 | R | 94 68 10 9
flat 94 72 s*
welfare 96 68 s
place Park 2 | P | 105 65 14 11
gym 105 69 s
park 111 65 s
place Flats 9 | F | 123 65 9 11
flat 123 65 s*
flat 123 71 s*
place Flats 10 | F | 133 67 12 10
flat 133 68 s
flat 140 67 s
place Worship Row | J | 146 65 19 10
masjid 146 65 s
tokong 154 65 s
kuil 154 71 s
gereja 160 68 s
place Flats 11 | F | 170 66 9 11
flat 170 66 s*
flat 170 72 s*
place Food Court 2 | D | 180 68 14 9
hawker 180 72 s
mamak 188 68 s
mamak 189 73 s
place Welfare Home 3 | R | 7 83 13 9
welfare 7 84 s
flat 15 83 s
place Park 3 | P | 22 81 14 11
park 22 81 s
gym 31 83 s
place Flats 12 | F | 38 86 20 6
flat 38 86 s*
flat 49 87 s*
place Flats 13 | F | 63 81 9 11
flat 63 81 s*
flat 63 87 s*
place Welfare Home 4 | R | 94 83 10 9
flat 94 87 s*
welfare 96 83 s
place Park 4 | P | 105 81 14 11
gym 105 85 s
park 111 81 s
place Shophouses | S | 124 81 12 10
shoplot 124 81 s
shoplot 128 81 s
shoplot 132 81 s
shoplot 124 88 s
shoplot 128 88 s
shoplot 132 88 s
place Flats 14 | F | 153 81 12 10
flat 153 82 s
flat 160 81 s
place School and Clinic 2 | Q | 172 83 16 9
school 172 84 s*
hospital 181 83 s
place Flats 15 | F | 8 99 15 9
flat 8 99 e*
flat 14 102 s*
place Worship Row 2 | J | 25 99 19 9
tokong 25 99 s
gereja 25 105 s
masjid 31 99 s
kuil 39 102 s
place Flats 16 | F | 52 102 20 6
flat 52 102 s*
flat 63 103 s*
place Food Court 3 | D | 75 97 12 11
hawker 75 97 s
mamak 75 104 s
mamak 83 98 e
place School and Clinic 3 | Q | 95 99 13 9
school 95 100 s
hospital 101 99 s
place Flats 17 | F | 110 96 9 11
flat 110 96 s*
flat 110 102 s*
place Flats 18 | F | 137 96 12 10
flat 137 97 s
flat 144 96 s
place Shophouses 2 | S | 151 98 12 10
shoplot 151 98 s
shoplot 155 98 s
shoplot 159 98 s
shoplot 151 105 s
shoplot 155 105 s
shoplot 159 105 s
place Park 5 | P | 165 96 14 11
park 165 96 s
gym 174 98 s
place Flats 19 | F | 181 97 9 11
flat 181 97 s*
flat 181 103 s*
place Flats 20 | F | 8 117 20 6
flat 8 117 s*
flat 19 118 s*
place School and Clinic 4 | Q | 31 115 13 8
hospital 31 115 s
school 39 115 s
place Flats 21 | F | 55 112 9 11
flat 55 112 s*
flat 55 118 s*
place Flats 22 | F | 94 112 9 11
flat 94 112 s*
flat 94 118 s*
place Taman | T | 104 112 13 10
terrace 104 112 s
terrace 105 116 s
terrace 104 120 s
place Flats 23 | F | 121 112 9 11
flat 121 112 s*
flat 121 118 s*
place Shophouses 3 | S | 131 113 12 10
shoplot 131 113 s
shoplot 135 113 s
shoplot 139 113 s
shoplot 131 120 s
shoplot 135 120 s
shoplot 139 120 s
place Park 6 | P | 144 112 14 11
gym 144 116 s
park 150 112 s
place Offices | O | 162 112 13 11
office 162 112 s
bank 168 112 s
bursa 168 118 s
place School and Clinic 5 | Q | 191 114 16 9
school 191 115 s*
hospital 200 114 s
place Flats 24 | F | 9 133 20 6
flat 9 133 s*
flat 20 134 s*
place Flats 25 | F | 33 127 9 11
flat 33 127 s*
flat 33 133 s*
place Taman 2 | T | 54 127 12 11
terrace 54 127 s
terrace 54 132 s
terrace 54 136 s
place Flats 26 | F | 72 129 12 10
flat 72 130 s
flat 79 129 s
place Flats 27 | F | 95 128 9 11
flat 95 128 s*
flat 95 134 s*
place Worship Row 3 | J | 106 127 19 10
masjid 106 127 s
tokong 114 127 s
kuil 114 133 s
gereja 120 130 s
place Food Court 4 | D | 127 129 13 10
mamak 127 129 s
hawker 133 129 s
mamak 129 135 s
place Flats 28 | F | 142 127 9 11
flat 142 127 s*
flat 142 133 s*
place School and Clinic 6 | Q | 153 130 13 9
school 153 131 s
hospital 159 130 s
place Mall | M | 168 127 9 10
mall 168 127 s*
shoplot 168 134 s
shoplot 172 134 s
place Tech Corner | H | 178 129 13 10
techhub 178 129 s
shoplot 183 129 s
shoplot 187 129 s
shoplot 183 136 s
shoplot 187 136 s
place Justice Quarter | j | 192 127 15 11
police 192 127 s
jail 197 127 s
court 201 127 s
prison 192 132 s
rehab 203 132 s
place Gateway Square | G | 38 146 13 8
depot 38 148 s
memorial 45 146 s
place Taman 3 | T | 54 144 16 10
terrace 54 144 s
terrace 58 148 s
terrace 55 152 s
place Park 7 | P | 73 143 14 11
park 73 143 s
gym 82 145 s
place Taman 4 | T | 94 143 12 11
terrace 94 143 s
terrace 94 148 s
terrace 94 152 s
place Shophouses 4 | S | 107 144 12 10
shoplot 107 144 s
shoplot 111 144 s
shoplot 115 144 s
shoplot 107 151 s
shoplot 111 151 s
shoplot 115 151 s
place Park 8 | P | 120 143 14 11
gym 120 147 s
park 126 143 s
place Taman 5 | T | 138 143 12 11
terrace 138 143 s
terrace 138 148 s
terrace 138 152 s
place Shophouses 5 | S | 151 143 12 10
shoplot 151 143 s
shoplot 155 143 s
shoplot 159 143 s
shoplot 151 150 s
shoplot 155 150 s
shoplot 159 150 s
place Offices 2 | O | 182 144 15 10
office 182 144 s*
office 182 150 s*
bank 193 147 s
place Mall 2 | M | 198 143 9 10
mall 198 143 s*
shoplot 198 150 s
shoplot 202 150 s
place Worship Row 4 | J | 8 162 19 10
masjid 8 162 s
tokong 16 162 s
kuil 16 168 s
gereja 22 165 s
place Food Court 5 | D | 29 163 14 9
hawker 29 167 s
mamak 37 163 s
mamak 38 168 s
place School and Clinic 7 | Q | 50 164 13 8
hospital 50 164 s
school 58 164 s
place Flats 29 | F | 65 161 9 11
flat 65 161 s*
flat 65 167 s*
place Taman 6 | T | 76 160 12 11
terrace 76 160 s
terrace 76 165 s
terrace 76 169 s
place Flats 30 | F | 96 162 12 10
flat 96 163 s
flat 103 162 s
place Flats 31 | F | 126 161 9 11
flat 126 161 s*
flat 126 167 s*
place Shophouses 6 | S | 137 160 16 10
shoplot 137 167 s
shoplot 141 167 s
shoplot 145 167 s
shoplot 149 167 s
shoplot 139 161 s
shoplot 146 161 s
place Taman 7 | T | 155 160 17 12
terrace 155 160 e
terrace 160 161 s
terrace 160 167 s
place School and Clinic 8 | Q | 174 163 16 9
school 174 164 s*
hospital 183 163 s
place Taman 8 | T | 10 181 25 6
terrace 10 181 s
terrace 23 181 s
terrace 16 185 s
place Taman 9 | T | 40 176 13 10
terrace 40 176 s
terrace 41 180 s
terrace 40 184 s
place Taman 10 | T | 77 176 12 11
terrace 77 176 s
terrace 77 181 s
terrace 77 185 s
place Park 9 | P | 94 176 14 11
park 94 176 s
gym 103 178 s
place School and Clinic 9 | Q | 109 176 13 9
school 109 177 s
hospital 115 176 s
place Taman 11 | T | 126 176 16 10
terrace 126 176 s
terrace 130 180 s
terrace 127 184 s
place Worship Row 5 | J | 162 178 19 9
tokong 162 178 s
gereja 162 184 s
masjid 168 178 s
kuil 176 181 s
place Food Court 6 | D | 182 176 12 11
hawker 182 176 s
mamak 182 183 s
mamak 190 177 e
place Wood | f | 7 192 14 11
forest 7 192 s
place Taman 12 | T | 22 191 12 11
terrace 22 191 s
terrace 22 196 s
terrace 22 200 s
place Taman 13 | T | 39 191 17 12
terrace 39 191 e
terrace 44 192 s
terrace 44 198 s
place Park 10 | P | 58 192 14 11
gym 58 196 s
park 64 192 s
place Taman 14 | T | 73 191 16 10
terrace 73 191 s
terrace 77 195 s
terrace 74 199 s
place Worship Row 6 | J | 95 194 25 9
tokong 95 199 s
masjid 101 194 s
kuil 109 199 s
gereja 115 200 s
place Food Court 7 | D | 122 191 13 10
mamak 122 191 s
hawker 128 191 s
mamak 124 197 s
place Taman 15 | T | 137 192 12 11
terrace 137 192 s
terrace 137 197 s
terrace 137 201 s
place Taman 16 | T | 150 191 13 10
terrace 150 191 s
terrace 151 195 s
terrace 150 199 s
place Shophouses 7 | S | 164 192 15 11
shoplot 176 192 e
shoplot 176 196 e
shoplot 164 200 s
shoplot 168 200 s
shoplot 172 200 s
shoplot 168 193 s
place Park 11 | P | 180 191 14 11
park 180 191 s
gym 189 193 s
place Wood 2 | f | 7 207 14 11
forest 7 207 s
place Taman 17 | T | 22 207 12 11
terrace 22 207 s
terrace 22 212 s
terrace 22 216 s
place Wood 3 | f | 40 207 14 11
forest 40 207 s
place Kampung | K | 56 208 14 10
kampung 56 209 s
kampung 61 208 s
kampung 67 209 s
kampung 57 215 s
kampung 62 214 s
kampung 67 215 s
place Taman 18 | T | 72 207 16 10
terrace 72 207 s
terrace 76 211 s
terrace 73 215 s
place Taman 19 | T | 109 207 12 11
terrace 109 207 s
terrace 109 212 s
terrace 109 216 s
place Shophouses 8 | S | 125 207 12 10
shoplot 125 207 s
shoplot 129 207 s
shoplot 133 207 s
shoplot 125 214 s
shoplot 129 214 s
shoplot 133 214 s
place Taman 20 | T | 138 207 12 11
terrace 138 207 s
terrace 138 212 s
terrace 138 216 s
place Park 12 | P | 154 207 14 11
gym 154 211 s
park 160 207 s
place Taman 21 | T | 169 207 12 11
terrace 169 207 s
terrace 169 212 s
terrace 169 216 s
place Wood 4 | f | 9 223 14 11
forest 9 223 s
place Kampung 2 | K | 27 225 17 9
kampung 27 225 e
kampung 27 230 s
kampung 33 226 s
kampung 34 231 s
kampung 40 225 s
kampung 40 230 e
place Padi Fields | A | 55 222 14 11
padi 55 222 s 14x6
kampung 55 230 s
kampung 60 229 s
kampung 66 230 s
place Kampung 3 | K | 73 223 13 11
kampung 73 223 s
kampung 78 223 s
kampung 83 224 s
kampung 73 230 e
kampung 78 231 s
kampung 83 230 s
place School and Clinic 10 | Q | 96 226 13 8
hospital 96 226 s
school 104 226 s
place Taman 22 | T | 112 222 17 12
terrace 112 222 e
terrace 117 223 s
terrace 117 229 s
place Park 13 | P | 132 223 14 11
park 132 223 s
gym 141 225 s
place School and Clinic 11 | Q | 148 225 16 9
school 148 226 s*
hospital 157 225 s
place Kampung 4 | K | 6 238 13 11
kampung 6 238 s
kampung 11 238 s
kampung 16 239 s
kampung 6 245 e
kampung 11 246 s
kampung 16 245 s
place Kampung 5 | K | 20 238 14 10
kampung 20 239 s
kampung 25 238 s
kampung 31 239 s
kampung 21 245 s
kampung 26 244 s
kampung 31 245 s
place Wood 5 | f | 39 238 14 11
forest 39 238 s
place Kampung 6 | K | 55 240 17 9
kampung 55 240 e
kampung 55 245 s
kampung 61 241 s
kampung 62 246 s
kampung 68 240 s
kampung 68 245 e
place Taman 23 | T | 73 238 16 10
terrace 73 238 s
terrace 77 242 s
terrace 74 246 s
place Kampung 7 | K | 95 238 13 11
kampung 95 238 s
kampung 100 238 s
kampung 105 239 s
kampung 95 245 e
kampung 100 246 s
kampung 105 245 s
place Kampung 8 | K | 110 242 19 7
kampung 110 242 s
kampung 115 243 s
kampung 120 242 s
kampung 125 243 s
kampung 112 246 s
kampung 122 246 s
place Food Court 8 | D | 152 238 14 9
hawker 152 242 s
mamak 160 238 s
mamak 161 243 s
place Taman 24 | T | 168 238 12 11
terrace 168 238 s
terrace 168 243 s
terrace 168 247 s
place Kampung 9 | K | 10 255 14 10
kampung 10 256 s
kampung 15 255 s
kampung 21 256 s
kampung 11 262 s
kampung 16 261 s
kampung 21 262 s
place Hill | m | 29 253 14 11
hill 29 253 s
place Padi Fields 2 | A | 54 253 15 11
padi 54 258 s 15x6
kampung 54 253 s
kampung 60 254 s
kampung 66 253 s
place Hill 2 | m | 73 254 14 11
hill 73 254 s
place Kampung 10 | K | 95 256 17 9
kampung 95 256 e
kampung 95 261 s
kampung 101 257 s
kampung 102 262 s
kampung 108 256 s
kampung 108 261 e
place Kampung 11 | K | 114 253 13 11
kampung 114 253 s
kampung 119 253 s
kampung 124 254 s
kampung 114 260 e
kampung 119 261 s
kampung 124 260 s
place Taman 25 | T | 132 253 13 10
terrace 132 253 s
terrace 133 257 s
terrace 132 261 s
place Worship Row 7 | J | 147 255 19 10
masjid 147 255 s
tokong 155 255 s
kuil 155 261 s
gereja 161 258 s
place Wood 6 | f | 7 269 14 11
forest 7 269 s
place Kampung 12 | K | 23 273 19 7
kampung 23 273 s
kampung 28 274 s
kampung 33 273 s
kampung 38 274 s
kampung 25 277 s
kampung 35 277 s
place Kampung 13 | K | 44 270 14 10
kampung 44 271 s
kampung 49 270 s
kampung 55 271 s
kampung 45 277 s
kampung 50 276 s
kampung 55 277 s
place Taman 26 | T | 59 269 12 11
terrace 59 269 s
terrace 59 274 s
terrace 59 278 s
place Kampung 14 | K | 72 271 17 9
kampung 72 271 e
kampung 72 276 s
kampung 78 272 s
kampung 79 277 s
kampung 85 271 s
kampung 85 276 e
place Kampung 15 | K | 95 269 13 11
kampung 95 269 s
kampung 100 269 s
kampung 105 270 s
kampung 95 276 e
kampung 100 277 s
kampung 105 276 s
place Padi Fields 3 | A | 109 270 18 10
padi 114 270 s 13x6
kampung 109 270 s
kampung 109 275 s
kampung 118 277 s
place Park 14 | P | 132 269 14 11
gym 132 273 s
park 138 269 s
place Kampung 16 | K | 147 273 19 7
kampung 147 273 s
kampung 152 274 s
kampung 157 273 s
kampung 162 274 s
kampung 149 277 s
kampung 159 277 s
place Park 15 | P | 167 269 14 11
park 167 269 s
gym 176 271 s
place Hill 3 | m | 10 285 14 11
hill 10 285 s
place Hill 4 | m | 28 284 14 11
hill 28 284 s
place Wood 7 | f | 53 284 14 11
forest 53 284 s
place Hill 5 | m | 72 285 14 11
hill 72 285 s
place Padi Fields 4 | A | 95 285 14 11
padi 95 285 s 14x6
kampung 95 293 s
kampung 100 292 s
kampung 106 293 s
place Kampung 17 | K | 111 284 14 10
kampung 111 285 s
kampung 116 284 s
kampung 122 285 s
kampung 112 291 s
kampung 117 290 s
kampung 122 291 s
place Kampung 18 | K | 127 285 13 11
kampung 127 285 s
kampung 132 285 s
kampung 137 286 s
kampung 127 292 e
kampung 132 293 s
kampung 137 292 s
place Taman 27 | T | 142 284 12 11
terrace 142 284 s
terrace 142 289 s
terrace 142 293 s
place Kampung 19 | K | 155 285 13 11
kampung 155 285 s
kampung 160 285 s
kampung 165 286 s
kampung 155 292 e
kampung 160 293 s
kampung 165 292 s
place Taman 28 | T | 169 284 12 11
terrace 169 284 s
terrace 169 289 s
terrace 169 293 s
place Hill 6 | m | 10 300 14 11
hill 10 300 s
place Wood 8 | f | 28 300 14 11
forest 28 300 s
place Hill 7 | m | 51 300 14 11
hill 51 300 s
place Kampung 20 | K | 68 304 19 7
kampung 68 304 s
kampung 73 305 s
kampung 78 304 s
kampung 83 305 s
kampung 70 308 s
kampung 80 308 s
place Padi Fields 5 | A | 95 300 15 11
padi 95 305 s 15x6
kampung 95 300 s
kampung 101 301 s
kampung 107 300 s
place Padi Fields 6 | A | 111 300 18 10
padi 116 300 s 13x6
kampung 111 300 s
kampung 111 305 s
kampung 120 307 s
place Kampung 21 | K | 134 300 14 10
kampung 134 301 s
kampung 139 300 s
kampung 145 301 s
kampung 135 307 s
kampung 140 306 s
kampung 145 307 s
place Kampung 22 | K | 150 302 17 9
kampung 150 302 e
kampung 150 307 s
kampung 156 303 s
kampung 157 308 s
kampung 163 302 s
kampung 163 307 e
place Kampung 23 | K | 172 300 13 11
kampung 172 300 s
kampung 177 300 s
kampung 182 301 s
kampung 172 307 e
kampung 177 308 s
kampung 182 307 s
place Kampung 24 | K | 187 300 13 11
kampung 187 300 s
kampung 192 300 s
kampung 197 301 s
kampung 187 307 e
kampung 192 308 s
kampung 197 307 s
place Worship Row 8 | J | 227 5 19 9
tokong 227 5 s
gereja 227 11 s
masjid 233 5 s
kuil 241 8 s
place Lake | k | 276 3 14 11
lake 276 3 s
place School and Clinic 12 | Q | 311 3 13 9
school 311 4 s
hospital 317 3 s
place Park 16 | P | 335 3 14 11
gym 335 7 s
park 341 3 s
place Shophouses 9 | S | 371 4 12 10
shoplot 371 4 s
shoplot 375 4 s
shoplot 379 4 s
shoplot 371 11 s
shoplot 375 11 s
shoplot 379 11 s
place Flats 32 | F | 392 8 20 6
flat 392 8 s*
flat 403 9 s*
place Flats 33 | F | 420 3 9 11
flat 420 3 s*
flat 420 9 s*
place Wood 9 | f | 447 3 14 11
forest 447 3 s
place Flats 34 | F | 469 4 12 10
flat 469 5 s
flat 476 4 s
place Wood 10 | f | 489 3 14 11
forest 489 3 s
place Food Court 9 | D | 220 19 12 11
hawker 220 19 s
mamak 220 26 s
mamak 228 20 e
place School and Clinic 13 | Q | 233 22 13 8
hospital 233 22 s
school 241 22 s
place Lake 2 | k | 251 18 14 11
lake 251 18 s
place Shophouses 10 | S | 281 18 16 10
shoplot 281 25 s
shoplot 285 25 s
shoplot 289 25 s
shoplot 293 25 s
shoplot 283 19 s
shoplot 290 19 s
place Night Out | V | 304 19 13 11
cinema 304 19 s
karaoke 311 19 s
bowling 304 26 s
futsal 311 25 s
place Lake 3 | k | 320 18 14 11
lake 320 18 s
place Taman 29 | T | 342 18 16 10
terrace 342 18 s
terrace 346 22 s
terrace 343 26 s
place Flats 35 | F | 360 19 9 11
flat 360 19 s*
flat 360 25 s*
place Condos | C | 389 20 13 10
condo 389 20 s
condo 394 21 s
condo 399 20 s
place Condos 2 | C | 404 18 9 11
condo 404 18 s*
condo 404 22 s*
condo 404 26 s*
place Flats 36 | F | 414 19 9 11
flat 414 19 s*
flat 414 25 s*
place Campus | U | 429 21 13 9
university 429 21 s
place Flats 37 | F | 443 19 9 11
flat 443 19 s*
flat 443 25 s*
place Taman 30 | T | 457 24 25 6
terrace 457 24 s
terrace 470 24 s
terrace 463 28 s
place Flats 38 | F | 483 18 12 10
flat 483 19 s
flat 490 18 s
place Wood 11 | f | 496 19 14 11
forest 496 19 s
place Lake 4 | k | 220 34 14 11
lake 220 34 s
place Lake 5 | k | 236 34 14 11
lake 236 34 s
place School and Clinic 14 | Q | 252 36 16 9
school 252 37 s*
hospital 261 36 s
place Shophouses 11 | S | 269 34 15 11
shoplot 281 34 e
shoplot 281 38 e
shoplot 269 42 s
shoplot 273 42 s
shoplot 277 42 s
shoplot 273 35 s
place Food Court 10 | D | 291 34 13 10
mamak 291 34 s
hawker 297 34 s
mamak 293 40 s
place Worship Row 9 | J | 308 36 25 9
tokong 308 41 s
masjid 314 36 s
kuil 322 41 s
gereja 328 42 s
place Flats 39 | F | 342 34 9 11
flat 342 34 s*
flat 342 40 s*
place Shophouses 12 | S | 352 34 12 10
shoplot 352 34 s
shoplot 356 34 s
shoplot 360 34 s
shoplot 352 41 s
shoplot 356 41 s
shoplot 360 41 s
place Flats 40 | F | 365 34 9 11
flat 365 34 s*
flat 365 40 s*
place Flats 41 | F | 375 34 9 11
flat 375 34 s*
flat 375 40 s*
place Shophouses 13 | S | 390 34 12 10
shoplot 390 34 s
shoplot 394 34 s
shoplot 398 34 s
shoplot 390 41 s
shoplot 394 41 s
shoplot 398 41 s
place Taman 31 | T | 405 35 16 10
terrace 405 35 s
terrace 409 39 s
terrace 406 43 s
place Food Court 11 | D | 428 36 14 9
hawker 428 40 s
mamak 436 36 s
mamak 437 41 s
place Condos 3 | C | 443 34 9 11
condo 443 34 s*
condo 443 38 s*
condo 443 42 s*
place Taman 32 | T | 453 34 12 11
terrace 453 34 s
terrace 453 39 s
terrace 453 43 s
place Condos 4 | C | 469 34 14 9
condo 469 34 s
condo 474 34 s*
condo 474 39 s*
place Taman 33 | T | 484 35 13 10
terrace 484 35 s
terrace 485 39 s
terrace 484 43 s
place Flats 42 | F | 498 34 12 10
flat 498 35 s
flat 505 34 s
place Lake 6 | k | 235 50 14 11
lake 235 50 s
place Night Out 2 | V | 252 49 13 11
futsal 252 49 s
bowling 259 50 s
cinema 259 55 s
karaoke 252 56 s
place Shophouses 14 | S | 267 51 16 10
shoplot 267 58 s
shoplot 271 58 s
shoplot 275 58 s
shoplot 279 58 s
shoplot 269 52 s
shoplot 276 52 s
place Lake 7 | k | 289 49 14 11
lake 289 49 s
place Taman 34 | T | 320 49 16 10
terrace 320 49 s
terrace 324 53 s
terrace 321 57 s
place Park 17 | P | 342 50 14 11
park 342 50 s
gym 351 52 s
place Night Out 3 | V | 358 49 20 10
cinema 358 54 s
karaoke 365 55 s
bowling 372 54 s
futsal 366 49 s
place Campus 2 | U | 380 51 15 10
university 381 52 s
place Taman 35 | T | 397 49 12 11
terrace 397 49 s
terrace 397 54 s
terrace 397 58 s
place College and Library | E | 410 51 13 10
kolej 410 51 s
library 417 51 s
hall 413 57 s
place Condos 5 | C | 429 49 13 10
condo 429 49 s
condo 434 50 s
condo 439 49 s
place Worship Row 10 | J | 444 51 19 10
masjid 444 51 s
tokong 452 51 s
kuil 452 57 s
gereja 458 54 s
place Campus 3 | U | 465 52 13 9
university 465 52 s
place Flats 43 | F | 480 52 15 9
flat 480 52 e*
flat 486 55 s*
place College and Library 2 | E | 497 49 13 10
hall 497 49 s
library 497 54 s
kolej 504 52 s
place Night Out 4 | V | 235 65 13 11
cinema 235 65 s
karaoke 242 65 s
bowling 235 72 s
futsal 242 71 s
place Justice Quarter 2 | j | 250 65 15 11
prison 256 65 s
rehab 250 65 s
police 250 72 s
jail 255 72 s
court 259 72 s
place Lake 8 | k | 272 65 14 11
lake 272 65 s
place Park 18 | P | 289 65 14 11
gym 289 69 s
park 295 65 s
place Night Out 5 | V | 310 65 13 11
futsal 310 65 s
bowling 317 66 s
cinema 317 71 s
karaoke 310 72 s
place Condos 6 | C | 326 65 9 11
condo 326 65 s*
condo 326 69 s*
condo 326 73 s*
place College and Library 3 | E | 341 65 13 10
kolej 341 65 s
library 348 65 s
hall 344 71 s
place Taman 36 | T | 355 66 13 10
terrace 355 66 s
terrace 356 70 s
terrace 355 74 s
place Night Out 6 | V | 369 65 20 10
cinema 369 70 s
karaoke 376 71 s
bowling 383 70 s
futsal 377 65 s
place Condos 7 | C | 409 65 14 10
condo 409 65 e*
condo 414 66 e*
condo 419 65 e*
place School and Clinic 15 | Q | 428 65 13 9
school 428 66 s
hospital 434 65 s
place Taman 37 | T | 442 65 12 11
terrace 442 65 s
terrace 442 70 s
terrace 442 74 s
place Flats 44 | F | 458 70 20 6
flat 458 70 s*
flat 469 71 s*
place Taman 38 | T | 494 66 16 10
terrace 494 66 s
terrace 498 70 s
terrace 495 74 s
place Food Court 12 | D | 249 81 12 11
hawker 249 81 s
mamak 249 88 s
mamak 257 82 e
place Worship Row 11 | J | 263 83 19 9
tokong 263 83 s
gereja 263 89 s
masjid 269 83 s
kuil 277 86 s
place Night Out 7 | V | 288 80 13 11
cinema 288 80 s
karaoke 295 80 s
bowling 288 87 s
futsal 295 86 s
place Offices 3 | O | 303 81 16 11
office 303 81 s
office 309 82 s
bank 315 86 s
place Shophouses 15 | S | 321 80 15 11
shoplot 333 80 e
shoplot 333 84 e
shoplot 321 88 s
shoplot 325 88 s
shoplot 329 88 s
shoplot 325 81 s
place Shophouses 16 | S | 342 82 12 10
shoplot 342 82 s
shoplot 346 82 s
shoplot 350 82 s
shoplot 342 89 s
shoplot 346 89 s
shoplot 350 89 s
place College and Library 4 | E | 356 80 13 10
hall 356 80 s
library 356 85 s
kolej 363 83 s
place Worship Row 12 | J | 374 80 19 10
masjid 374 80 s
tokong 382 80 s
kuil 382 86 s
gereja 388 83 s
place Shophouses 17 | S | 395 82 12 10
shoplot 395 82 s
shoplot 399 82 s
shoplot 403 82 s
shoplot 395 89 s
shoplot 399 89 s
shoplot 403 89 s
place Condos 8 | C | 409 83 14 9
condo 409 83 s
condo 414 83 s*
condo 414 88 s*
place Condos 9 | C | 428 82 13 10
condo 428 82 s
condo 433 83 s
condo 438 82 s
place Campus 4 | U | 442 80 15 10
university 443 81 s
place Taman 39 | T | 458 86 25 6
terrace 458 86 s
terrace 471 86 s
terrace 464 90 s
place Condos 10 | C | 487 80 9 11
condo 487 80 s*
condo 487 84 s*
condo 487 88 s*
place Taman 40 | T | 497 82 13 10
terrace 497 82 s
terrace 498 86 s
terrace 497 90 s
place Justice Quarter 3 | j | 250 96 15 11
police 250 96 s
jail 255 96 s
court 259 96 s
prison 250 101 s
rehab 261 101 s
place Mall 3 | M | 268 96 11 9
mall 268 96 s
shoplot 275 96 s
shoplot 275 102 s
place Tech Corner 2 | H | 281 97 14 10
techhub 291 97 s
shoplot 281 98 s
shoplot 286 98 s
shoplot 281 104 s
shoplot 285 104 s
place Offices 4 | O | 303 96 15 10
office 303 96 s*
office 303 102 s*
bank 314 99 s
place Night Out 8 | V | 321 96 13 11
futsal 321 96 s
bowling 328 97 s
cinema 328 102 s
karaoke 321 103 s
place Taman 41 | T | 342 96 12 11
terrace 342 96 s
terrace 342 101 s
terrace 342 105 s
place Condos 11 | C | 356 96 9 11
condo 356 96 s*
condo 356 100 s*
condo 356 104 s*
place Food Court 13 | D | 367 97 13 10
mamak 367 97 s
hawker 373 97 s
mamak 369 103 s
place Condos 12 | C | 381 96 9 11
condo 381 96 s*
condo 381 100 s*
condo 381 104 s*
place Taman 42 | T | 395 96 12 11
terrace 395 96 s
terrace 395 101 s
terrace 395 105 s
place Condos 13 | C | 409 97 13 10
condo 409 97 s
condo 414 98 s
condo 419 97 s
place Shophouses 18 | S | 430 97 16 10
shoplot 430 104 s
shoplot 434 104 s
shoplot 438 104 s
shoplot 442 104 s
shoplot 432 98 s
shoplot 439 98 s
place College and Library 5 | E | 449 96 13 10
kolej 449 96 s
library 456 96 s
hall 452 102 s
place Taman 43 | T | 469 96 12 11
terrace 469 96 s
terrace 469 101 s
terrace 469 105 s
place Condos 14 | C | 500 96 9 11
condo 500 96 s*
condo 500 100 s*
condo 500 104 s*
place Tech Corner 3 | H | 250 113 13 10
techhub 250 113 s
shoplot 255 113 s
shoplot 259 113 s
shoplot 255 120 s
shoplot 259 120 s
place Shophouses 19 | S | 266 111 15 11
shoplot 278 111 e
shoplot 278 115 e
shoplot 266 119 s
shoplot 270 119 s
shoplot 274 119 s
shoplot 270 112 s
place Mall 4 | M | 289 111 9 10
mall 289 111 s*
shoplot 289 118 s
shoplot 293 118 s
place Offices 5 | O | 301 112 16 11
office 301 112 s
office 307 113 s
bank 313 117 s
place Offices 6 | O | 320 111 15 10
office 320 111 s*
office 320 117 s*
bank 331 114 s
place Offices 7 | O | 358 111 16 11
office 358 111 s
office 364 112 s
bank 370 116 s
place School and Clinic 16 | Q | 376 115 13 8
hospital 376 115 s
school 384 115 s
place Taman 44 | T | 394 111 16 10
terrace 394 111 s
terrace 398 115 s
terrace 395 119 s
place Shophouses 20 | S | 411 113 12 10
shoplot 411 113 s
shoplot 415 113 s
shoplot 419 113 s
shoplot 411 120 s
shoplot 415 120 s
shoplot 419 120 s
place Night Out 9 | V | 429 113 20 10
cinema 429 118 s
karaoke 436 119 s
bowling 443 118 s
futsal 437 113 s
place Taman 45 | T | 451 111 12 11
terrace 451 111 s
terrace 451 116 s
terrace 451 120 s
place College and Library 6 | E | 468 111 13 10
hall 468 111 s
library 468 116 s
kolej 475 114 s
place Taman 46 | T | 483 113 13 10
terrace 483 113 s
terrace 484 117 s
terrace 483 121 s
place Taman 47 | T | 498 111 12 11
terrace 498 111 s
terrace 498 116 s
terrace 498 120 s
place Night Out 10 | V | 250 127 13 11
cinema 250 127 s
karaoke 257 127 s
bowling 250 134 s
futsal 257 133 s
place Offices 8 | O | 266 127 15 10
office 266 127 s*
office 266 133 s*
bank 277 130 s
place Tech Corner 4 | H | 288 127 14 10
techhub 298 127 s
shoplot 288 128 s
shoplot 293 128 s
shoplot 288 134 s
shoplot 292 134 s
place Night Out 11 | V | 304 127 13 11
futsal 304 127 s
bowling 311 128 s
cinema 311 133 s
karaoke 304 134 s
place Offices 9 | O | 319 127 16 11
office 319 127 s
office 325 128 s
bank 331 132 s
place Mall 5 | M | 342 129 11 9
mall 342 129 s
shoplot 349 129 s
shoplot 349 135 s
place Shophouses 21 | S | 355 127 12 10
shoplot 355 127 s
shoplot 359 127 s
shoplot 363 127 s
shoplot 355 134 s
shoplot 359 134 s
shoplot 363 134 s
place Mall 6 | M | 368 128 9 10
mall 368 128 s*
shoplot 368 135 s
shoplot 372 135 s
place Dining Corner | Y | 378 127 12 10
finedine 378 127 s
spa 378 133 s
lounge 386 127 s
place Tech Corner 5 | H | 395 127 13 10
techhub 395 127 s
shoplot 400 127 s
shoplot 404 127 s
shoplot 400 134 s
shoplot 404 134 s
place Condos 15 | C | 409 128 14 10
condo 409 128 e*
condo 414 129 e*
condo 419 128 e*
place Condos 16 | C | 429 129 14 9
condo 429 129 s
condo 434 129 s*
condo 434 134 s*
place Food Court 14 | D | 445 127 14 9
hawker 445 131 s
mamak 453 127 s
mamak 454 132 s
place Condos 17 | C | 461 128 13 10
condo 461 128 s
condo 466 129 s
condo 471 128 s
place Worship Row 13 | J | 476 127 19 10
masjid 476 127 s
tokong 484 127 s
kuil 484 133 s
gereja 490 130 s
place Golf Club | Z | 496 127 14 11
golf 496 127 s
place Mall 7 | M | 251 145 11 9
mall 251 145 s
shoplot 258 145 s
shoplot 258 151 s
place Food Court 15 | D | 282 143 12 11
hawker 282 143 s
mamak 282 150 s
mamak 290 144 e
place Worship Row 14 | J | 300 145 19 9
tokong 300 145 s
gereja 300 151 s
masjid 306 145 s
kuil 314 148 s
place Shophouses 22 | S | 320 144 16 10
shoplot 320 151 s
shoplot 324 151 s
shoplot 328 151 s
shoplot 332 151 s
shoplot 322 145 s
shoplot 329 145 s
place Tech Corner 6 | H | 341 144 14 10
techhub 351 144 s
shoplot 341 145 s
shoplot 346 145 s
shoplot 341 151 s
shoplot 345 151 s
place Night Out 12 | V | 356 142 20 10
cinema 356 147 s
karaoke 363 148 s
bowling 370 147 s
futsal 364 142 s
place Offices 10 | O | 380 142 15 10
office 380 142 s*
office 380 148 s*
bank 391 145 s
place College and Library 7 | E | 396 144 13 10
kolej 396 144 s
library 403 144 s
hall 399 150 s
place Night Out 13 | V | 410 142 13 11
cinema 410 142 s
karaoke 417 142 s
bowling 410 149 s
futsal 417 148 s
place School and Clinic 17 | Q | 445 145 16 9
school 445 146 s*
hospital 454 145 s
place Taman 48 | T | 466 142 17 12
terrace 466 142 e
terrace 471 143 s
terrace 471 149 s
place Condos 18 | C | 501 142 9 11
condo 501 142 s*
condo 501 146 s*
condo 501 150 s*
place Padang | g | 250 162 20 9
townhall 250 162 s
padang 259 162 s 11x9
place Mall 8 | M | 273 160 9 10
mall 273 160 s*
shoplot 273 167 s
shoplot 277 167 s
place School and Clinic 18 | Q | 289 160 13 9
school 289 161 s
hospital 295 160 s
place Offices 11 | O | 304 160 16 11
office 304 160 s
office 310 161 s
bank 316 165 s
place Tech Corner 7 | H | 322 160 13 10
techhub 322 160 s
shoplot 327 160 s
shoplot 331 160 s
shoplot 327 167 s
shoplot 331 167 s
place Taman 49 | T | 343 161 13 10
terrace 343 161 s
terrace 344 165 s
terrace 343 169 s
place Offices 12 | O | 359 160 15 10
office 359 160 s*
office 359 166 s*
bank 370 163 s
place Dining Corner 2 | Y | 377 161 11 10
lounge 377 161 s
finedine 382 161 s
spa 382 167 s
place Shophouses 23 | S | 394 160 15 11
shoplot 406 160 e
shoplot 406 164 e
shoplot 394 168 s
shoplot 398 168 s
shoplot 402 168 s
shoplot 398 161 s
place Taman 50 | T | 411 160 12 11
terrace 411 160 s
terrace 411 165 s
terrace 411 169 s
place Shophouses 24 | S | 429 161 12 10
shoplot 429 161 s
shoplot 433 161 s
shoplot 437 161 s
shoplot 429 168 s
shoplot 433 168 s
shoplot 437 168 s
place Taman 51 | T | 443 160 16 10
terrace 443 160 s
terrace 447 164 s
terrace 444 168 s
place Condos 19 | C | 461 160 9 11
condo 461 160 s*
condo 461 164 s*
condo 461 168 s*
place Taman 52 | T | 472 160 12 11
terrace 472 160 s
terrace 472 165 s
terrace 472 169 s
place Condos 20 | C | 486 160 9 11
condo 486 160 s*
condo 486 164 s*
condo 486 168 s*
place Condos 21 | C | 497 160 13 10
condo 497 160 s
condo 502 161 s
condo 507 160 s
place Mall 9 | M | 249 177 9 10
mall 249 177 s*
shoplot 249 184 s
shoplot 253 184 s
place Offices 13 | O | 260 175 16 11
office 260 175 s
office 266 176 s
bank 272 180 s
place Tech Corner 8 | H | 278 177 14 10
techhub 288 177 s
shoplot 278 178 s
shoplot 283 178 s
shoplot 278 184 s
shoplot 282 184 s
place Offices 14 | O | 294 175 15 10
office 294 175 s*
office 294 181 s*
bank 305 178 s
place Night Out 14 | V | 311 176 13 11
futsal 311 176 s
bowling 318 177 s
cinema 318 182 s
karaoke 311 183 s
place Mall 10 | M | 326 175 9 10
mall 326 175 s*
shoplot 326 182 s
shoplot 330 182 s
place Shophouses 25 | S | 343 175 12 10
shoplot 343 175 s
shoplot 347 175 s
shoplot 351 175 s
shoplot 343 182 s
shoplot 347 182 s
shoplot 351 182 s
place Condos 22 | C | 358 176 9 11
condo 358 176 s*
condo 358 180 s*
condo 358 184 s*
place Offices 15 | O | 370 175 16 11
office 370 175 s
office 376 176 s
bank 382 180 s
place Condos 23 | C | 388 176 9 11
condo 388 176 s*
condo 388 180 s*
condo 388 184 s*
place Condos 24 | C | 399 175 9 11
condo 399 175 s*
condo 399 179 s*
condo 399 183 s*
place Dining Corner 3 | Y | 410 177 12 10
finedine 410 177 s
spa 410 183 s
lounge 418 177 s
place Condos 25 | C | 429 177 13 10
condo 429 177 s
condo 434 178 s
condo 439 177 s
place Condos 26 | C | 444 175 9 11
condo 444 175 s*
condo 444 179 s*
condo 444 183 s*
place Taman 53 | T | 476 175 17 12
terrace 476 175 e
terrace 481 176 s
terrace 481 182 s
place School and Clinic 19 | Q | 496 179 13 8
hospital 496 179 s
school 504 179 s
place Offices 16 | O | 234 192 15 10
office 234 192 s*
office 234 198 s*
bank 245 195 s
place Lake 9 | k | 252 191 14 11
lake 252 191 s
place Night Out 15 | V | 268 192 20 10
cinema 268 197 s
karaoke 275 198 s
bowling 282 197 s
futsal 276 192 s
place Mall 11 | M | 295 191 11 9
mall 295 191 s
shoplot 302 191 s
shoplot 302 197 s
place Tech Corner 9 | H | 309 192 13 10
techhub 309 192 s
shoplot 314 192 s
shoplot 318 192 s
shoplot 314 199 s
shoplot 318 199 s
place Dining Corner 4 | Y | 324 191 11 10
lounge 324 191 s
finedine 329 191 s
spa 329 197 s
place Offices 17 | O | 341 191 16 11
office 341 191 s
office 347 192 s
bank 353 196 s
place Dining Corner 5 | Y | 377 191 12 10
finedine 377 191 s
spa 377 197 s
lounge 385 191 s
place School and Clinic 20 | Q | 390 193 16 9
school 390 194 s*
hospital 399 193 s
place Shophouses 26 | S | 407 191 16 10
shoplot 407 198 s
shoplot 411 198 s
shoplot 415 198 s
shoplot 419 198 s
shoplot 409 192 s
shoplot 416 192 s
place Taman 54 | T | 430 191 12 11
terrace 430 191 s
terrace 430 196 s
terrace 430 200 s
place Worship Row 15 | J | 444 191 25 9
tokong 444 196 s
masjid 450 191 s
kuil 458 196 s
gereja 464 197 s
place Taman 55 | T | 476 191 16 10
terrace 476 191 s
terrace 480 195 s
terrace 477 199 s
place Golf Club 2 | Z | 495 191 14 11
golf 495 191 s
place Offices 18 | O | 233 208 15 10
office 233 208 s*
office 233 214 s*
bank 244 211 s
place Offices 19 | O | 270 206 16 11
office 270 206 s
office 276 207 s
bank 282 211 s
place School and Clinic 21 | Q | 288 209 13 9
school 288 210 s
hospital 294 209 s
place Park 19 | P | 306 207 14 11
park 306 207 s
gym 315 209 s
place Shophouses 27 | S | 321 206 15 11
shoplot 333 206 e
shoplot 333 210 e
shoplot 321 214 s
shoplot 325 214 s
shoplot 329 214 s
shoplot 325 207 s
place Night Out 16 | V | 342 206 13 11
cinema 342 206 s
karaoke 349 206 s
bowling 342 213 s
futsal 349 212 s
place Offices 20 | O | 357 208 15 10
office 357 208 s*
office 357 214 s*
bank 368 211 s
place Dining Corner 6 | Y | 374 206 11 10
lounge 374 206 s
finedine 379 206 s
spa 379 212 s
place Condos 27 | C | 392 208 14 10
condo 392 208 e*
condo 397 209 e*
condo 402 208 e*
place Food Court 16 | D | 409 206 13 10
mamak 409 206 s
hawker 415 206 s
mamak 411 212 s
place Condos 28 | C | 430 206 9 11
condo 430 206 s*
condo 430 210 s*
condo 430 214 s*
place Condos 29 | C | 442 208 13 10
condo 442 208 s
condo 447 209 s
condo 452 208 s
place Bungalow Hill | B | 458 206 13 10
bungalow 458 206 s
bungalow 465 207 s
bungalow 459 212 s
bungalow 466 212 s
place Condos 30 | C | 473 207 9 11
condo 473 207 s*
condo 473 211 s*
condo 473 215 s*
place Condos 31 | C | 484 206 9 11
condo 484 206 s*
condo 484 210 s*
condo 484 214 s*
place Park 20 | P | 236 222 14 11
gym 236 226 s
park 242 222 s
place Lake 10 | k | 257 222 14 11
lake 257 222 s
place Lake 11 | k | 274 222 14 11
lake 274 222 s
place Food Court 17 | D | 298 224 14 9
hawker 298 228 s
mamak 306 224 s
mamak 307 229 s
place Lake 12 | k | 318 222 14 11
lake 318 222 s
place Worship Row 16 | J | 343 222 19 10
masjid 343 222 s
tokong 351 222 s
kuil 351 228 s
gereja 357 225 s
place Condos 32 | C | 365 224 14 9
condo 365 224 s
condo 370 224 s*
condo 370 229 s*
place Shophouses 28 | S | 382 222 12 10
shoplot 382 222 s
shoplot 386 222 s
shoplot 390 222 s
shoplot 382 229 s
shoplot 386 229 s
shoplot 390 229 s
place Dining Corner 7 | Y | 397 223 12 10
finedine 397 223 s
spa 397 229 s
lounge 405 223 s
place Dining Corner 8 | Y | 411 222 11 10
lounge 411 222 s
finedine 416 222 s
spa 416 228 s
place Bungalow Hill 2 | B | 429 222 12 11
bungalow 429 222 e
bungalow 435 222 s
bungalow 429 229 s
bungalow 436 228 e
place Bungalow Hill 3 | B | 457 224 19 9
bungalow 457 224 s
bungalow 464 224 s
bungalow 471 225 s
bungalow 461 229 s
place Golf Club 3 | Z | 481 222 14 11
golf 481 222 s
place Bungalow Hill 4 | B | 497 223 13 10
bungalow 497 223 s
bungalow 504 224 s
bungalow 498 229 s
bungalow 505 229 s
place Worship Row 17 | J | 221 240 19 9
tokong 221 240 s
gereja 221 246 s
masjid 227 240 s
kuil 235 243 s
place Food Court 18 | D | 244 237 12 11
hawker 244 237 s
mamak 244 244 s
mamak 252 238 e
place School and Clinic 22 | Q | 260 241 13 8
hospital 260 241 s
school 268 241 s
place Lake 13 | k | 301 238 14 11
lake 301 238 s
place Park 21 | P | 319 237 14 11
park 319 237 s
gym 328 239 s
place Shophouses 29 | S | 343 239 12 10
shoplot 343 239 s
shoplot 347 239 s
shoplot 351 239 s
shoplot 343 246 s
shoplot 347 246 s
shoplot 351 246 s
place Dining Corner 9 | Y | 357 237 12 10
finedine 357 237 s
spa 357 243 s
lounge 365 237 s
place Condos 33 | C | 375 237 13 10
condo 375 237 s
condo 380 238 s
condo 385 237 s
place School and Clinic 23 | Q | 406 240 16 9
school 406 241 s*
hospital 415 240 s
place Food Court 19 | D | 430 239 13 10
mamak 430 239 s
hawker 436 239 s
mamak 432 245 s
place Worship Row 18 | J | 445 240 25 9
tokong 445 245 s
masjid 451 240 s
kuil 459 245 s
gereja 465 246 s
place Condos 34 | C | 472 238 9 11
condo 472 238 s*
condo 472 242 s*
condo 472 246 s*
place Bungalow Hill 5 | B | 483 237 12 11
bungalow 483 237 e
bungalow 489 237 s
bungalow 483 244 s
bungalow 490 243 e
place Bungalow Hill 6 | B | 497 238 12 11
bungalow 497 238 e
bungalow 503 238 s
bungalow 497 245 s
bungalow 504 244 e
place Lake 14 | k | 235 253 14 11
lake 235 253 s
place Lake 15 | k | 255 253 14 11
lake 255 253 s
place Park 22 | P | 271 253 14 11
gym 271 257 s
park 277 253 s
place Lake 16 | k | 287 253 14 11
lake 287 253 s
place School and Clinic 24 | Q | 306 255 13 9
school 306 256 s
hospital 312 255 s
place Lake 17 | k | 321 253 14 11
lake 321 253 s
place Condos 35 | C | 358 254 14 10
condo 358 254 e*
condo 363 255 e*
condo 368 254 e*
place Bungalow Hill 7 | B | 374 253 13 10
bungalow 374 253 s
bungalow 381 254 s
bungalow 375 259 s
bungalow 382 259 s
place Condos 36 | C | 392 255 14 9
condo 392 255 s
condo 397 255 s*
condo 397 260 s*
place Bungalow Hill 8 | B | 431 253 12 11
bungalow 431 253 e
bungalow 437 253 s
bungalow 431 260 s
bungalow 438 259 e
place Bungalow Hill 9 | B | 447 255 19 9
bungalow 447 255 s
bungalow 454 255 s
bungalow 461 256 s
bungalow 451 260 s
place Hill 8 | m | 476 253 14 11
hill 476 253 s
place Bungalow Hill 10 | B | 494 253 13 10
bungalow 494 253 s
bungalow 501 254 s
bungalow 495 259 s
bungalow 502 259 s
place Food Court 20 | D | 236 271 14 9
hawker 236 275 s
mamak 244 271 s
mamak 245 276 s
place Worship Row 19 | J | 268 268 19 10
masjid 268 268 s
tokong 276 268 s
kuil 276 274 s
gereja 282 271 s
place Park 23 | P | 305 269 14 11
park 305 269 s
gym 314 271 s
place Bungalow Hill 11 | B | 360 268 12 11
bungalow 360 268 e
bungalow 366 268 s
bungalow 360 275 s
bungalow 367 274 e
place Condos 37 | C | 392 270 13 10
condo 392 270 s
condo 397 271 s
condo 402 270 s
place Bungalow Hill 12 | B | 429 271 19 9
bungalow 429 271 s
bungalow 436 271 s
bungalow 443 272 s
bungalow 433 276 s
place Bungalow Hill 13 | B | 450 268 13 10
bungalow 450 268 s
bungalow 457 269 s
bungalow 451 274 s
bungalow 458 274 s
place Hill 9 | m | 465 269 14 11
hill 465 269 s
place Bungalow Hill 14 | B | 481 268 12 11
bungalow 481 268 e
bungalow 487 268 s
bungalow 481 275 s
bungalow 488 274 e
place Hill 10 | m | 495 269 14 11
hill 495 269 s
place School and Clinic 25 | Q | 262 287 13 8
hospital 262 287 s
school 270 287 s
place Lake 18 | k | 293 284 14 11
lake 293 284 s
place School and Clinic 26 | Q | 374 286 16 9
school 374 287 s*
hospital 383 286 s
place Bungalow Hill 15 | B | 429 284 19 9
bungalow 429 284 s
bungalow 436 284 s
bungalow 443 285 s
bungalow 433 289 s
place Bungalow Hill 16 | B | 449 285 13 10
bungalow 449 285 s
bungalow 456 286 s
bungalow 450 291 s
bungalow 457 291 s
place Hill 11 | m | 467 284 14 11
hill 467 284 s
place Bungalow Hill 17 | B | 483 284 12 11
bungalow 483 284 e
bungalow 489 284 s
bungalow 483 291 s
bungalow 490 290 e
place Hill 12 | m | 496 284 14 11
hill 496 284 s
place Food Court 21 | D | 279 300 12 11
hawker 279 300 s
mamak 279 307 s
mamak 287 301 e
place Bungalow Hill 18 | B | 373 302 19 9
bungalow 373 302 s
bungalow 380 302 s
bungalow 387 303 s
bungalow 377 307 s
place Hill 13 | m | 430 300 14 11
hill 430 300 s
place Hill 14 | m | 447 299 14 11
hill 447 299 s
place Hill 15 | m | 471 299 14 11
hill 471 299 s
place Hill 16 | m | 491 300 14 11
hill 491 300 s

# plots the town grows on, in the order they are built
grow 265 142 palm
grow 250 206 scrub
grow 192 161 forest
grow 167 143 palm
grow 220 222 scrub
grow 283 237 forest
grow 192 96 palm
grow 176 112 scrub
grow 342 112 forest
grow 143 176 palm
grow 191 81 scrub
grow 219 253 forest
grow 358 191 palm
grow 266 19 scrub
grow 240 284 forest
grow 254 3 palm
grow 110 160 scrub
grow 305 50 forest
grow 166 223 palm
grow 179 50 scrub
grow 429 143 forest
grow 342 253 palm
grow 167 253 scrub
grow 138 81 forest
grow 121 97 palm
grow 315 284 scrub
grow 131 238 forest
grow 164 34 palm
grow 94 207 scrub
grow 62 176 forest
grow 390 238 palm
grow 455 176 scrub
grow 70 112 forest
grow 394 65 palm
grow 485 143 scrub
grow 21 143 forest
grow 370 18 palm
grow 74 81 scrub
grow 408 253 forest
grow 442 222 palm
grow 484 96 scrub
grow 495 207 forest
grow 479 65 palm

# trees
palm 200.4 5.4
bush 184.4 6.4
bush 200.4 9.4
palm 185.4 11.4
palm 202.4 14.4
bush 186.4 15.4
bush 203.4 18.4
palm 188.4 20.4
palm 205.4 23.4
bush 189.4 24.4
bush 206.4 27.4
palm 191.4 29.4
bush 210.4 36.4
palm 195.4 38.4
palm 212.4 41.4
bush 196.4 42.4
palm 216.4 50.4
bush 200.4 51.4
bush 217.4 54.4
palm 202.4 56.4
palm 219.4 59.4
bush 204.4 60.4
bush 221.4 63.4
palm 206.4 65.4
palm 223.4 68.4
bush 208.4 69.4
bush 225.4 72.4
palm 210.4 74.4
bush 230.4 81.4
palm 215.4 83.4
palm 232.4 86.4
bush 217.4 87.4
bush 234.4 90.4
bush 221.4 96.4
bush 239.4 99.4
palm 223.4 101.4
palm 241.4 104.4
bush 225.4 105.4
bush 242.4 108.4
palm 227.4 110.4
bush 228.4 114.4
palm 228.4 119.4
palm 229.4 128.4
bush 228.4 132.4
palm 228.4 137.4
bush 227.4 141.4
bush 242.4 144.4
palm 226.4 146.4
palm 241.4 149.4
bush 225.4 150.4
bush 240.4 153.4
bush 237.4 162.4
palm 220.4 164.4
palm 235.4 167.4
bush 219.4 168.4
bush 234.4 171.4
palm 217.4 173.4
palm 232.4 176.4
bush 216.4 177.4
bush 231.4 180.4
palm 214.4 182.4
palm 229.4 185.4
bush 213.4 186.4
palm 211.4 191.4
palm 226.4 194.4
bush 209.4 195.4
bush 224.4 198.4
palm 207.4 200.4
palm 222.4 203.4
bush 205.4 204.4
bush 220.4 207.4
palm 203.4 209.4
palm 217.4 212.4
bush 201.4 213.4
bush 215.4 216.4
bush 197.4 222.4
bush 211.4 225.4
palm 194.4 227.4
palm 209.4 230.4
bush 193.4 231.4
bush 207.4 234.4
palm 191.4 236.4
palm 206.4 239.4
bush 190.4 240.4
bush 205.4 243.4
palm 188.4 245.4
palm 204.4 248.4
bush 188.4 249.4
bush 204.4 252.4
palm 188.4 254.4
palm 204.4 257.4
bush 188.4 258.4
bush 204.4 261.4
palm 189.4 263.4
palm 206.4 266.4
bush 190.4 267.4
bush 207.4 270.4
palm 192.4 272.4
palm 209.4 275.4
bush 194.4 276.4
bush 211.4 279.4
palm 214.4 284.4
bush 199.4 285.4
bush 216.4 288.4
palm 201.4 290.4
palm 219.4 293.4
bush 204.4 294.4
bush 221.4 297.4
palm 206.4 299.4
palm 224.4 302.4
bush 208.4 303.4
bush 226.4 306.4
palm 211.4 308.4
bush 212.4 312.4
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
rain 59.3 4.3
rain 63.5 4.5
palm 71.4 4.5
rain 79.3 4.3
rain 83.5 4.5
palm 91.4 4.5
rain 99.3 4.3
rain 103.5 4.5
palm 111.4 4.5
palm 131.4 4.5
rain 139.3 4.3
rain 143.5 4.5
palm 151.4 4.5
rain 159.3 4.3
rain 163.5 4.5
palm 171.4 4.5
rain 179.3 4.3
rain 203.5 4.5
palm 211.4 4.5
rain 219.3 4.3
rain 223.5 4.5
rain 243.5 4.5
palm 251.4 4.5
palm 271.4 4.5
palm 291.4 4.5
rain 299.3 4.3
rain 303.5 4.5
palm 331.4 4.5
rain 339.3 4.3
palm 351.4 4.5
rain 359.3 4.3
rain 363.5 4.5
rain 384.5 4.5
palm 391.4 4.5
rain 399.3 4.3
rain 403.5 4.5
palm 411.4 4.5
palm 431.4 4.5
rain 439.3 4.3
rain 443.5 4.5
rain 463.5 4.5
rain 483.5 4.5
rain 504.5 4.5
palm 511.4 4.5
rain 1.5 7.5
rain 5.3 7.3
rain 41.5 7.5
palm 93.4 7.5
rain 126.3 7.3
rain 181.5 7.5
rain 205.3 7.3
palm 213.4 7.5
rain 221.5 7.5
rain 225.3 7.3
palm 273.4 7.5
palm 293.4 7.5
rain 301.5 7.5
rain 305.3 7.3
rain 325.3 7.3
palm 333.4 7.5
palm 353.4 7.5
rain 361.5 7.5
rain 365.3 7.3
rain 385.3 7.3
rain 402.5 7.5
rain 405.3 7.3
palm 413.4 7.5
palm 433.4 7.5
rain 441.5 7.5
rain 445.3 7.3
rain 462.5 7.5
rain 465.3 7.3
rain 482.5 7.5
rain 485.3 7.3
rain 505.3 7.3
palm 513.4 7.5
rain 3.3 10.4
rain 23.3 10.4
palm 39.4 10.5
rain 43.3 10.4
palm 179.4 10.5
rain 203.3 10.4
rain 215.5 10.6
palm 219.4 10.5
rain 223.3 10.4
rain 295.5 10.6
palm 299.4 10.5
rain 303.3 10.4
rain 355.5 10.6
palm 359.4 10.5
rain 363.3 10.4
rain 384.3 10.4
rain 415.5 10.6
rain 435.5 10.6
palm 439.4 10.5
rain 443.3 10.4
rain 463.3 10.4
rain 483.3 10.4
rain 504.3 10.4
rain 211.3 16.4
palm 1.4 19.4
rain 9.3 19.4
rain 13.5 19.6
palm 21.4 19.4
palm 42.4 19.4
palm 61.4 19.4
rain 69.3 19.4
rain 73.5 19.6
rain 94.5 19.6
palm 101.4 19.4
rain 109.3 19.4
rain 113.5 19.6
palm 121.4 19.4
rain 149.3 19.4
rain 153.5 19.6
palm 161.4 19.4
rain 209.3 19.4
rain 213.5 19.6
rain 233.5 19.6
palm 241.4 19.4
palm 281.4 19.4
palm 301.4 19.4
rain 393.5 19.6
rain 429.3 19.4
rain 433.5 19.6
palm 441.4 19.4
palm 461.4 19.4
rain 469.3 19.4
rain 473.5 19.6
palm 481.4 19.4
rain 514.5 19.6
palm 43.4 22.4
rain 76.3 22.4
rain 111.5 22.6
palm 163.4 22.4
palm 184.4 22.4
rain 211.5 22.6
rain 295.3 22.4
rain 335.3 22.4
palm 343.4 22.4
rain 456.3 22.4
palm 463.4 22.4
rain 471.5 22.6
rain 475.3 22.4
rain 94.3 25.4
rain 126.5 25.6
rain 185.5 25.6
palm 209.4 25.4
rain 213.3 25.4
rain 226.5 25.6
palm 229.4 26.4
rain 514.3 25.4
rain 1.3 31.4
palm 11.4 34.4
rain 19.3 34.3
rain 23.5 34.5
palm 31.4 34.4
rain 39.3 34.3
rain 43.5 34.5
palm 51.4 34.4
rain 59.3 34.3
rain 63.5 34.5
palm 71.4 34.4
rain 79.3 34.3
rain 83.5 34.5
rain 99.3 34.3
rain 103.5 34.5
palm 111.4 34.4
rain 119.3 34.3
rain 123.5 34.5
rain 139.3 34.3
rain 143.5 34.5
palm 151.4 34.4
rain 184.5 34.5
palm 191.4 34.4
palm 251.4 34.4
rain 259.3 34.3
rain 263.5 34.5
palm 271.4 34.4
rain 279.3 34.3
palm 311.4 34.4
rain 319.3 34.3
rain 323.5 34.5
palm 331.4 34.4
rain 403.5 34.5
rain 419.3 34.3
palm 431.4 34.4
rain 439.3 34.3
rain 1.5 37.5
rain 6.3 37.3
palm 74.4 37.4
palm 94.4 37.4
rain 185.3 37.3
palm 213.4 37.4
rain 305.3 37.3
rain 322.5 37.5
rain 325.3 37.3
palm 333.4 37.4
rain 402.5 38.5
rain 405.3 38.3
rain 421.5 37.5
palm 433.4 37.4
palm 453.4 37.4
rain 461.5 37.5
palm 514.4 37.4
rain 95.5 40.5
rain 184.3 40.3
rain 275.5 40.5
palm 279.4 40.4
palm 299.4 41.4
rain 303.3 40.3
rain 335.5 40.5
rain 403.3 41.3
palm 1.4 49.4
rain 9.3 50.3
rain 13.5 50.5
palm 21.4 50.4
rain 29.3 50.3
rain 33.5 50.5
palm 61.4 50.4
rain 69.3 50.3
rain 73.5 50.5
rain 109.3 50.3
rain 113.5 50.5
palm 121.4 50.4
rain 129.3 50.3
rain 133.5 50.5
palm 141.4 50.4
rain 150.3 50.3
rain 173.5 50.5
palm 221.4 49.4
rain 233.5 49.5
rain 250.3 49.3
rain 269.3 49.3
rain 273.5 49.5
palm 281.4 49.4
rain 333.5 49.5
rain 353.5 49.5
palm 361.4 49.4
rain 373.5 49.5
palm 381.4 49.4
rain 389.3 49.3
rain 393.5 49.5
rain 410.3 49.3
rain 413.5 49.5
palm 421.4 49.4
rain 449.3 49.3
rain 453.5 49.5
palm 461.4 49.4
rain 469.3 49.3
rain 473.5 49.5
palm 481.4 49.4
rain 489.3 49.3
rain 493.5 49.5
rain 509.3 49.3
rain 514.5 49.5
palm 124.4 52.4
rain 131.5 53.5
rain 136.3 52.3
palm 144.4 52.4
palm 223.4 52.4
palm 283.4 52.4
palm 363.4 52.4
rain 375.3 52.3
rain 395.3 52.3
palm 463.4 52.4
rain 491.5 52.5
rain 495.3 52.3
rain 6.5 55.5
rain 73.3 55.3
rain 94.3 56.3
palm 150.4 55.4
rain 225.5 55.5
rain 233.3 55.3
palm 250.4 55.4
rain 266.5 55.5
rain 274.3 55.3
rain 334.3 56.3
rain 514.3 55.3
rain 1.3 61.3
rain 201.3 61.3
palm 225.4 61.4
palm 11.4 65.5
rain 19.3 65.3
rain 23.5 65.5
palm 31.4 65.5
rain 63.5 65.5
palm 71.4 65.5
rain 79.3 65.3
rain 83.5 65.5
rain 99.3 65.3
rain 103.5 65.5
rain 139.3 65.3
rain 143.5 65.5
rain 160.3 65.3
rain 163.5 65.5
rain 180.3 65.3
rain 183.5 65.5
palm 191.4 65.5
rain 199.3 64.3
rain 203.5 64.5
rain 224.5 64.5
palm 291.4 65.5
rain 324.5 65.5
palm 371.4 65.5
rain 384.5 65.5
rain 459.3 65.3
rain 463.5 65.5
palm 471.4 65.5
rain 1.5 67.5
rain 6.3 67.3
rain 66.3 67.3
palm 74.4 67.5
palm 94.4 67.5
rain 106.3 67.3
rain 181.5 68.5
rain 186.3 67.3
rain 201.5 67.5
rain 205.3 68.3
rain 226.3 67.3
palm 233.4 67.5
palm 374.4 67.5
rain 385.3 68.3
rain 442.5 68.5
rain 445.3 68.3
palm 453.4 68.5
rain 461.5 68.5
rain 466.3 67.3
palm 474.4 67.5
palm 514.4 67.5
rain 103.3 70.3
rain 184.3 70.3
palm 199.4 70.5
rain 203.3 71.3
rain 324.3 70.3
rain 495.5 70.5
palm 76.4 76.5
rain 79.5 76.5
rain 151.3 76.3
rain 159.5 76.5
rain 199.5 76.5
palm 1.4 79.5
rain 213.5 80.5
rain 233.5 80.5
palm 241.4 80.5
palm 261.4 80.5
rain 269.3 80.3
rain 273.5 80.5
palm 281.4 80.5
rain 309.3 80.3
rain 313.5 80.5
palm 321.4 80.5
rain 330.3 80.3
palm 341.4 80.5
rain 349.3 80.3
rain 353.5 80.5
rain 389.3 80.3
rain 393.5 80.5
palm 401.4 80.5
rain 409.3 80.3
rain 413.5 80.5
palm 421.4 80.5
rain 429.3 80.3
rain 433.5 80.5
palm 441.4 80.5
palm 461.4 80.5
rain 469.3 80.3
rain 473.5 80.5
palm 481.4 80.5
palm 501.4 80.5
rain 509.3 80.3
rain 514.5 79.5
rain 11.5 82.5
palm 43.4 82.5
rain 51.5 82.5
rain 55.3 82.3
palm 103.4 82.5
rain 171.5 82.5
rain 175.3 82.3
rain 212.5 83.5
rain 236.3 82.3
palm 243.4 83.5
rain 316.3 82.3
palm 323.4 83.5
rain 331.5 83.5
palm 464.4 82.5
rain 471.5 83.5
rain 476.3 82.3
palm 49.4 85.5
rain 53.3 85.3
rain 94.3 85.3
rain 125.5 86.5
palm 129.4 86.5
rain 133.3 86.3
palm 169.4 85.5
palm 189.4 85.5
rain 206.5 85.5
rain 213.3 86.3
rain 325.5 86.5
palm 329.4 86.5
rain 354.3 86.3
rain 394.3 86.3
rain 514.3 85.3
rain 1.3 91.3
palm 6.4 91.5
rain 9.5 91.5
rain 169.5 91.5
rain 189.5 91.5
palm 206.4 91.5
rain 241.3 91.3
rain 261.3 91.3
rain 281.3 91.3
rain 361.3 91.3
palm 365.4 91.5
rain 381.3 91.3
palm 386.4 91.5
rain 389.5 91.5
rain 442.3 91.3
palm 445.4 91.5
rain 461.3 91.3
rain 481.3 91.3
rain 1.5 97.5
rain 6.3 97.3
palm 13.4 97.5
rain 21.5 97.5
rain 25.3 97.3
palm 33.4 97.5
rain 41.5 97.5
palm 53.4 97.5
rain 61.5 97.5
rain 65.3 97.3
palm 73.4 97.5
palm 94.4 97.5
rain 101.5 97.5
rain 105.3 97.3
palm 213.4 97.5
rain 242.5 97.5
rain 266.3 97.3
rain 301.5 97.5
palm 314.4 97.5
rain 445.3 97.3
rain 482.5 97.5
palm 514.4 97.5
rain 15.5 100.5
palm 19.4 100.5
rain 23.3 100.3
palm 39.4 100.5
rain 43.3 100.3
rain 55.5 100.5
palm 59.4 100.5
rain 63.3 100.3
rain 215.5 100.5
palm 219.4 100.5
rain 243.3 100.3
palm 279.4 100.5
palm 300.4 100.5
palm 319.4 100.5
rain 335.5 100.5
rain 444.3 100.3
palm 136.4 107.5
palm 175.4 106.5
rain 179.5 106.5
rain 212.3 106.3
palm 215.4 106.5
rain 219.5 106.5
rain 279.5 106.5
rain 300.5 106.5
palm 315.4 106.5
rain 319.5 106.5
palm 335.4 106.5
palm 375.4 106.5
rain 379.5 106.5
rain 459.5 106.5
palm 1.4 109.5
rain 213.5 109.5
palm 221.4 109.5
rain 514.5 109.5
rain 11.5 112.5
rain 15.3 112.3
palm 23.4 112.5
rain 31.5 112.5
rain 35.3 112.3
palm 43.4 112.5
rain 51.5 112.5
palm 144.4 112.5
rain 191.5 112.5
rain 195.3 112.3
palm 203.4 112.5
rain 212.5 112.5
rain 215.3 112.3
palm 223.4 112.5
palm 243.4 112.5
palm 264.4 112.5
rain 275.3 112.3
rain 312.5 112.5
rain 315.3 112.3
rain 331.5 112.5
rain 335.3 112.3
rain 371.5 112.5
rain 375.3 112.3
palm 383.4 112.5
rain 431.5 112.5
rain 435.3 112.3
palm 444.4 112.5
rain 475.3 112.3
rain 496.3 112.3
rain 6.5 115.5
palm 9.4 115.5
rain 13.3 115.3
rain 25.5 115.5
palm 29.4 115.5
palm 49.4 115.5
rain 53.3 115.3
rain 65.5 115.5
rain 85.5 115.5
rain 173.3 115.3
rain 213.3 115.3
rain 225.5 115.5
rain 265.5 115.5
palm 269.4 116.5
rain 274.3 116.3
rain 313.3 115.3
rain 394.3 115.3
palm 429.4 115.5
rain 433.3 115.3
rain 445.5 115.5
palm 449.4 115.5
rain 514.3 115.3
rain 1.3 121.3
palm 6.4 121.5
rain 29.5 121.5
rain 49.5 121.5
palm 65.4 121.5
palm 85.4 121.5
rain 221.3 121.3
palm 225.4 121.5
rain 229.5 122.5
rain 281.3 121.3
rain 321.3 122.3
rain 329.5 122.5
rain 362.3 122.3
rain 369.5 121.5
palm 405.4 122.5
rain 409.5 121.5
rain 481.3 121.3
rain 1.5 127.5
rain 6.3 127.3
palm 13.4 127.5
rain 21.5 127.5
rain 25.3 127.3
palm 73.4 127.5
rain 81.5 127.5
rain 85.3 127.3
rain 121.5 127.5
rain 125.3 127.3
palm 133.4 127.5
palm 153.4 127.5
rain 161.5 127.5
rain 165.3 127.3
rain 181.5 127.5
rain 185.3 127.3
palm 213.4 127.5
rain 221.5 127.5
rain 225.3 127.3
rain 281.5 127.5
palm 333.4 127.5
rain 341.5 127.5
rain 345.3 127.3
palm 353.4 127.5
palm 413.4 127.5
palm 433.4 127.5
rain 441.5 127.5
rain 445.3 127.3
rain 465.3 127.3
palm 493.4 127.5
palm 514.4 127.5
rain 15.5 130.6
palm 19.4 130.5
rain 23.3 130.4
rain 43.3 130.4
rain 55.5 130.6
rain 63.3 130.4
rain 215.5 130.6
palm 219.4 130.5
rain 223.3 130.4
rain 264.3 130.4
rain 335.5 130.6
palm 459.4 130.5
rain 31.3 136.4
rain 51.3 136.4
rain 111.3 137.4
rain 120.5 136.6
palm 135.4 136.5
rain 139.5 136.6
rain 212.3 136.4
palm 215.4 136.5
rain 219.5 136.6
rain 279.5 136.6
palm 335.4 137.5
rain 451.3 137.4
rain 459.5 137.6
palm 475.4 137.5
rain 491.3 136.4
palm 1.4 139.5
rain 213.5 139.6
palm 221.4 139.5
rain 514.5 139.6
palm 3.4 143.5
rain 11.5 143.6
rain 36.3 143.4
palm 43.4 143.5
rain 51.5 143.6
rain 71.5 143.6
palm 83.4 143.5
palm 123.4 143.5
rain 195.3 143.4
rain 212.5 142.6
rain 215.3 142.4
palm 223.4 142.5
rain 251.5 142.6
rain 255.3 142.4
palm 263.4 142.5
rain 291.5 142.6
rain 295.3 142.4
palm 303.4 142.5
rain 311.5 142.6
rain 315.3 142.4
palm 323.4 142.5
rain 331.5 142.6
rain 335.3 142.4
palm 343.4 142.5
rain 351.5 142.6
rain 355.3 142.4
rain 371.5 142.6
rain 375.3 142.4
rain 391.5 142.6
rain 395.3 142.4
palm 403.4 142.5
palm 444.4 142.5
rain 451.5 142.6
rain 455.3 142.4
rain 6.5 145.6
rain 14.3 145.4
palm 69.4 146.5
rain 94.3 146.4
rain 105.5 146.6
rain 146.5 146.6
palm 149.4 146.5
rain 213.3 145.4
palm 249.4 145.5
rain 314.3 145.4
rain 334.3 145.4
rain 373.3 145.4
palm 469.4 145.5
rain 473.3 146.4
rain 514.3 145.4
rain 1.3 151.4
rain 69.5 151.6
palm 86.4 152.5
rain 221.3 151.4
rain 249.5 151.6
rain 289.5 151.6
rain 370.5 152.6
palm 406.4 151.5
palm 445.4 152.5
rain 469.5 151.6
rain 481.3 152.4
rain 15.5 160.6
palm 19.4 160.5
rain 23.3 160.4
rain 35.5 160.6
palm 39.4 160.5
rain 43.3 160.4
rain 55.5 160.6
palm 59.4 160.5
rain 63.3 160.4
rain 95.5 160.6
palm 99.4 160.5
rain 103.3 160.4
rain 136.5 160.6
rain 144.3 160.4
rain 175.5 160.6
palm 179.4 160.5
rain 183.3 160.4
rain 215.5 160.6
palm 219.4 160.5
palm 240.4 160.5
rain 243.3 160.4
rain 255.5 160.6
palm 259.4 160.5
rain 263.3 160.4
rain 315.5 160.6
palm 319.4 160.5
rain 356.5 160.6
rain 375.5 160.6
rain 395.5 160.6
rain 403.3 160.4
rain 456.5 160.6
palm 459.4 160.5
rain 212.3 166.4
palm 215.4 166.5
rain 239.5 166.6
rain 271.3 166.4
palm 375.4 166.5
palm 395.4 166.5
rain 399.5 166.6
rain 431.3 166.4
palm 435.4 166.5
rain 439.5 166.6
rain 459.5 167.6
palm 1.4 169.5
palm 22.4 170.5
rain 94.5 169.6
palm 161.4 170.5
rain 169.3 170.4
rain 173.5 170.6
palm 181.4 170.5
rain 213.5 169.6
palm 241.4 169.5
palm 282.4 169.5
rain 293.5 170.6
palm 301.4 169.5
palm 341.4 169.5
rain 370.3 169.4
rain 373.5 169.6
rain 409.3 169.4
palm 442.4 169.5
rain 514.5 169.6
rain 212.5 172.6
palm 243.4 172.5
rain 6.5 176.6
palm 9.4 176.5
rain 13.3 176.4
rain 25.5 176.6
palm 29.4 176.5
rain 33.3 176.4
rain 53.3 176.4
rain 105.5 176.6
rain 165.5 176.6
palm 169.4 176.5
rain 173.3 176.4
rain 205.5 176.6
palm 209.4 176.5
rain 213.3 175.4
palm 249.4 175.5
rain 253.3 175.4
rain 273.3 175.4
rain 285.5 175.6
palm 289.4 175.5
rain 305.5 175.6
palm 309.4 175.5
rain 385.5 175.6
palm 409.4 175.5
rain 413.3 175.4
palm 429.4 175.5
rain 433.3 175.4
rain 474.3 175.4
rain 494.3 175.4
rain 505.5 175.6
palm 509.4 175.5
rain 514.3 175.4
rain 1.3 181.4
palm 6.4 181.5
palm 126.4 181.5
rain 201.3 181.4
palm 205.4 181.5
rain 209.5 181.6
rain 241.3 181.4
rain 282.3 182.4
rain 341.3 181.4
palm 11.4 184.5
palm 31.4 184.5
rain 120.3 185.4
rain 140.3 184.4
palm 191.4 184.5
rain 199.3 184.4
rain 203.5 184.6
palm 232.4 184.5
rain 239.3 184.4
rain 243.5 184.6
palm 271.4 185.5
rain 479.3 184.4
rain 483.5 185.6
palm 491.4 185.5
rain 1.5 187.6
palm 514.4 187.5
palm 59.4 191.5
rain 95.5 191.6
palm 99.4 191.5
rain 103.3 191.4
rain 115.5 191.6
palm 119.4 191.5
rain 163.3 191.4
palm 199.4 191.5
rain 203.3 191.4
rain 283.3 191.4
rain 355.5 191.6
rain 395.5 191.6
palm 399.4 191.5
rain 403.3 191.4
rain 443.3 191.4
palm 459.4 191.5
rain 463.3 191.4
rain 51.3 196.4
palm 55.4 196.5
palm 75.4 196.5
palm 95.4 196.5
rain 99.5 196.6
rain 111.3 196.4
palm 115.4 196.5
rain 119.5 196.6
palm 135.4 197.5
rain 172.3 197.4
rain 199.5 196.6
rain 232.3 196.4
palm 315.4 197.5
rain 319.5 197.6
palm 415.4 196.5
rain 420.5 196.6
palm 475.4 196.5
palm 1.4 199.5
palm 42.4 199.5
palm 121.4 199.5
rain 130.3 199.4
rain 133.5 200.6
rain 193.5 200.6
palm 201.4 199.5
rain 250.3 199.4
rain 293.5 199.6
rain 390.3 200.4
rain 474.5 199.6
rain 490.3 199.4
rain 493.5 199.6
rain 514.5 199.6
palm 43.4 202.5
rain 51.5 202.6
rain 55.3 202.4
rain 75.3 202.4
palm 83.4 202.5
palm 123.4 202.5
rain 151.5 202.6
rain 225.5 205.6
rain 233.3 206.4
rain 245.5 206.6
rain 285.5 206.6
palm 289.4 206.5
rain 293.3 206.4
palm 330.4 206.5
rain 365.5 206.6
palm 369.4 206.5
palm 390.4 206.5
rain 393.3 206.4
rain 405.5 206.6
rain 445.5 206.6
palm 449.4 206.5
rain 453.3 206.4
rain 514.3 205.4
rain 1.3 211.4
palm 65.4 211.5
palm 125.4 212.5
rain 129.5 212.6
palm 186.4 211.5
rain 189.5 211.6
rain 221.3 211.4
palm 225.4 211.5
rain 321.3 211.4
palm 325.4 212.5
rain 329.5 211.6
rain 390.5 211.6
rain 409.5 212.6
rain 421.3 212.4
palm 71.4 214.5
palm 191.4 214.5
rain 220.3 214.4
rain 223.5 214.6
rain 419.3 215.4
rain 440.3 214.4
rain 1.5 217.6
rain 86.3 217.4
rain 186.3 217.4
palm 193.4 217.5
rain 221.5 217.6
rain 225.3 217.4
rain 245.3 217.4
palm 274.4 217.5
rain 281.5 217.6
rain 285.3 217.4
palm 334.4 217.5
palm 373.4 217.5
rain 385.3 217.4
rain 406.3 217.4
rain 422.5 217.6
rain 465.3 217.4
palm 514.4 217.5
rain 51.3 226.4
rain 71.3 226.4
palm 76.4 227.5
palm 116.4 226.5
rain 119.5 226.6
rain 191.3 226.4
palm 255.4 226.5
rain 272.3 226.4
palm 295.4 226.5
rain 299.5 226.6
rain 312.3 226.4
palm 315.4 226.5
palm 335.4 226.5
rain 380.5 226.6
rain 391.3 227.4
palm 395.4 226.5
palm 1.4 229.5
rain 53.5 229.6
rain 70.3 229.4
palm 81.4 229.5
rain 94.5 229.6
rain 110.3 229.4
rain 130.3 229.4
rain 189.3 229.4
rain 213.5 229.6
rain 293.5 229.6
rain 313.5 229.6
rain 333.5 229.6
palm 341.4 229.5
palm 361.4 229.5
rain 469.3 229.4
rain 514.5 229.6
palm 24.4 232.5
rain 31.5 232.6
palm 44.4 233.5
rain 51.5 232.6
palm 64.4 232.5
rain 71.5 232.6
rain 115.3 232.4
palm 123.4 233.5
palm 143.4 233.5
rain 151.5 233.6
rain 155.3 232.4
rain 212.5 232.6
rain 255.3 232.4
rain 272.5 232.6
rain 295.3 232.4
rain 315.3 232.4
rain 335.3 232.4
palm 343.4 232.5
palm 363.4 232.5
rain 395.3 232.4
rain 471.5 232.6
rain 475.3 232.4
rain 496.3 232.4
rain 186.5 235.6
palm 210.4 235.5
rain 213.3 235.4
rain 514.3 235.4
rain 1.3 241.4
rain 9.5 242.6
rain 29.5 241.6
palm 65.4 241.5
palm 125.4 241.5
rain 129.5 241.6
rain 150.5 241.6
palm 166.4 241.5
rain 169.5 241.6
palm 186.4 241.5
rain 209.5 241.6
rain 241.3 241.4
rain 281.3 241.4
rain 341.3 241.4
palm 445.4 241.5
rain 449.5 241.6
rain 461.3 241.4
palm 465.4 241.5
rain 469.5 241.6
rain 509.5 241.6
palm 12.4 244.5
rain 59.3 244.4
rain 100.3 244.4
rain 103.5 244.6
palm 211.4 244.5
rain 219.3 244.4
palm 251.4 244.5
rain 280.3 244.4
rain 299.3 244.4
rain 343.5 244.6
palm 351.4 244.5
rain 443.5 245.6
rain 1.5 247.6
rain 66.3 247.4
rain 126.3 248.4
rain 165.3 248.4
palm 213.4 247.5
rain 241.5 247.6
palm 253.4 247.5
palm 274.4 247.5
rain 281.5 247.6
palm 333.4 247.5
rain 341.5 247.6
rain 362.5 248.6
palm 374.4 248.5
rain 385.3 248.4
rain 405.3 247.4
palm 413.4 247.5
rain 441.5 248.6
palm 514.4 247.5
rain 19.5 256.6
rain 51.3 256.4
rain 71.3 256.4
rain 112.3 256.4
rain 131.3 256.4
rain 211.3 256.4
rain 491.3 256.4
palm 1.4 259.4
rain 13.5 260.6
rain 70.3 259.4
palm 121.4 259.4
rain 209.3 259.4
rain 213.5 259.6
rain 373.5 259.6
rain 429.3 259.4
rain 473.5 259.6
rain 493.5 259.6
rain 509.3 259.4
rain 514.5 259.6
palm 44.4 262.4
rain 51.5 262.6
rain 71.5 262.6
palm 163.4 263.4
rain 211.5 262.6
rain 372.5 262.6
palm 444.4 262.4
palm 463.4 262.4
rain 491.5 262.6
rain 186.5 265.6
palm 209.4 265.4
rain 213.3 265.4
rain 514.3 265.4
rain 1.3 271.4
rain 22.3 271.4
palm 25.4 271.4
rain 29.5 271.6
rain 41.3 271.4
rain 61.3 272.4
rain 69.5 272.6
rain 82.3 271.4
rain 149.5 271.6
rain 161.3 271.4
palm 165.4 271.4
palm 186.4 271.4
rain 189.5 271.6
rain 210.5 271.6
rain 221.3 271.4
palm 225.4 271.4
rain 229.5 271.6
rain 241.3 271.4
rain 250.5 271.6
rain 261.3 271.4
palm 265.4 271.4
rain 289.5 271.6
rain 301.3 271.4
rain 321.3 271.4
palm 325.4 271.4
rain 329.5 271.6
rain 341.3 271.4
palm 345.4 271.4
rain 349.5 271.6
rain 381.3 271.4
palm 385.4 271.4
rain 389.5 271.6
palm 406.4 271.4
rain 409.5 271.6
rain 421.3 271.4
palm 52.4 274.4
rain 83.5 274.6
rain 99.3 274.4
rain 103.5 274.6
palm 191.4 275.4
palm 212.4 274.4
rain 219.3 274.4
rain 223.5 274.6
palm 231.4 274.4
palm 251.4 274.4
rain 259.3 274.4
rain 263.5 274.6
palm 291.4 274.4
rain 299.3 274.4
rain 303.5 274.6
rain 320.3 274.4
rain 323.5 274.6
palm 331.4 274.4
rain 343.5 274.6
palm 351.4 274.4
rain 379.3 274.4
rain 383.5 274.6
palm 411.4 274.4
rain 419.3 274.4
rain 1.5 277.6
rain 22.5 278.6
palm 33.4 278.4
rain 42.5 277.6
palm 113.4 277.4
rain 122.5 277.6
rain 125.3 277.4
rain 165.3 278.4
rain 186.3 277.4
rain 221.5 277.6
rain 225.3 277.4
palm 233.4 277.4
palm 253.4 277.4
rain 261.5 277.6
rain 265.3 277.4
palm 273.4 278.4
rain 282.5 277.6
rain 285.3 277.4
palm 293.4 277.4
rain 301.5 277.6
rain 321.5 277.6
rain 325.3 277.4
palm 333.4 277.4
rain 341.5 277.6
rain 345.3 277.4
palm 353.4 277.4
palm 373.4 277.4
rain 381.5 277.6
rain 385.3 277.4
rain 406.3 277.4
palm 413.4 277.4
rain 421.5 277.6
rain 441.5 277.6
rain 445.3 278.4
palm 493.4 278.4
palm 514.4 277.4
rain 51.3 286.4
rain 120.5 286.6
rain 151.3 287.4
rain 171.3 287.4
rain 179.5 287.6
rain 191.3 286.4
palm 195.4 286.4
rain 219.5 286.6
palm 235.4 286.4
palm 255.4 286.4
rain 259.5 286.6
palm 276.4 286.4
rain 279.5 286.6
rain 291.3 286.4
rain 311.3 286.4
rain 331.3 286.4
palm 335.4 286.4
rain 351.3 286.4
palm 355.4 286.4
rain 359.5 286.6
rain 371.3 286.4
rain 391.3 286.4
palm 395.4 286.4
rain 399.5 286.6
rain 411.3 286.4
palm 415.4 286.4
rain 419.5 286.6
palm 1.4 289.4
rain 49.3 289.4
rain 69.3 289.4
rain 110.3 290.4
rain 114.5 289.6
rain 130.3 289.4
rain 133.5 290.6
palm 161.4 290.4
rain 189.3 289.4
rain 193.5 289.6
palm 221.4 289.4
rain 233.5 289.6
palm 281.4 289.4
rain 289.3 289.4
rain 309.3 289.4
rain 313.5 289.6
rain 330.3 289.4
rain 333.5 289.6
palm 341.4 289.4
rain 349.3 289.4
rain 353.5 289.6
palm 361.4 289.4
rain 369.3 289.4
rain 393.5 289.6
palm 401.4 289.4
rain 409.3 289.4
rain 413.5 289.6
palm 421.4 289.4
rain 429.3 290.4
palm 441.4 289.4
rain 514.5 289.6
palm 43.4 292.4
rain 51.5 292.6
palm 104.4 292.4
rain 191.5 292.6
rain 195.3 292.4
palm 223.4 292.4
rain 235.3 292.4
rain 255.3 292.4
rain 276.3 292.4
rain 291.5 292.6
rain 311.5 292.6
rain 331.5 292.6
rain 335.3 292.4
palm 343.4 292.4
rain 351.5 292.6
rain 355.3 292.4
palm 363.4 292.4
rain 371.5 292.6
rain 375.3 293.4
rain 391.5 292.6
rain 395.3 292.4
palm 403.4 292.4
rain 411.5 292.6
rain 415.3 292.4
rain 431.5 293.6
palm 443.4 292.4
rain 6.5 295.6
rain 25.5 295.6
palm 49.4 295.4
palm 69.4 295.4
palm 110.4 295.4
rain 125.5 295.6
rain 186.5 295.6
palm 189.4 295.4
rain 193.3 295.4
rain 225.5 295.6
rain 514.3 295.4
rain 1.3 301.4
palm 6.4 301.4
palm 25.4 301.4
rain 49.5 301.6
palm 66.4 301.4
rain 69.5 301.6
rain 81.3 301.4
palm 85.4 301.4
palm 105.4 301.4
rain 161.3 301.4
palm 205.4 302.4
rain 241.3 301.4
palm 245.4 301.4
rain 249.5 301.6
rain 261.3 301.4
palm 265.4 301.4
rain 269.5 301.6
rain 301.3 301.4
palm 305.4 301.4
rain 309.5 301.6
rain 321.3 301.4
palm 325.4 301.4
rain 329.5 301.6
rain 341.3 301.4
palm 345.4 301.4
rain 349.5 301.6
rain 361.3 301.4
palm 365.4 301.4
rain 369.5 301.6
palm 386.4 301.4
rain 389.5 301.6
rain 401.3 301.4
palm 405.4 301.4
rain 409.5 301.6
rain 421.3 301.4
palm 445.4 301.4
palm 466.4 301.4
rain 469.5 301.6
palm 486.4 301.4
rain 489.5 301.6
palm 506.4 301.4
rain 509.5 301.6
rain 43.5 304.6
rain 143.5 304.6
rain 160.3 304.4
palm 171.4 305.4
rain 180.3 304.4
palm 191.4 305.4
rain 239.3 304.4
rain 243.5 304.6
palm 251.4 304.4
rain 259.3 304.4
rain 263.5 304.6
palm 271.4 304.4
palm 292.4 305.4
rain 299.3 304.4
rain 303.5 304.6
palm 311.4 304.4
rain 319.3 304.4
rain 323.5 304.6
palm 331.4 304.4
rain 343.5 304.6
palm 351.4 304.4
rain 359.3 304.4
rain 363.5 304.6
palm 371.4 304.4
rain 399.3 304.4
rain 403.5 304.6
palm 411.4 304.4
rain 419.3 304.4
rain 1.5 307.6
rain 6.3 307.4
rain 25.3 307.4
rain 66.3 307.4
rain 125.3 307.4
palm 133.4 307.4
palm 154.4 307.4
rain 161.5 307.6
rain 205.3 307.4
palm 233.4 307.4
rain 241.5 307.6
rain 245.3 307.4
palm 253.4 307.4
rain 261.5 307.6
rain 265.3 307.4
palm 273.4 307.4
rain 285.3 307.4
palm 293.4 308.4
rain 301.5 307.6
rain 305.3 307.4
palm 313.4 307.4
rain 321.5 307.6
rain 325.3 307.4
palm 333.4 307.4
rain 341.5 307.6
rain 345.3 307.4
palm 353.4 307.4
rain 361.5 307.6
rain 365.3 307.4
palm 373.4 308.4
rain 385.3 307.4
palm 393.4 307.4
rain 401.5 307.6
rain 405.3 307.4
palm 413.4 307.4
rain 421.5 307.6
rain 445.3 307.4
rain 466.3 307.4
rain 486.3 307.4
rain 506.3 307.4
palm 514.4 307.4
rain 43.3 310.4
rain 75.5 310.6
rain 84.3 310.4
rain 115.5 310.6
rain 124.3 310.4
rain 143.3 310.4
rain 155.5 310.6
rain 235.5 310.6
palm 239.4 310.4
rain 243.3 310.4
rain 255.5 310.6
palm 259.4 310.4
rain 263.3 310.4
rain 275.5 310.6
rain 296.5 310.6
palm 299.4 310.4
rain 303.3 310.4
rain 315.5 310.6
palm 319.4 310.4
rain 323.3 310.4
rain 335.5 310.6
rain 343.3 310.4
rain 355.5 310.6
palm 359.4 310.4
rain 363.3 310.4
rain 383.3 310.4
rain 395.5 310.6
palm 399.4 310.4
rain 403.3 310.4
rain 415.5 310.6
palm 419.4 310.4
`);
