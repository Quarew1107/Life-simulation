// Hand-designed map: Mixed town, bandaraya size (700 to 2,000 founders). Drawn as rows of neighbourhoods in tools/map-plans.py and
// measured by tools/draw-maps.py: change the plan there and run it again, not this file. How to read it: js/data/town-maps.js.
//
// The idea: a river city with an old and a new heart. The west bank is the old city: the station, the padang, the first bank and
// the shophouse quarter by the bridge, with villages, farms and woods in the north-west and flats, markets and works to the
// south. The east bank is the new city: malls, offices and night life by the bridge, condos behind them, the bungalow hills in
// the north-east, a campus on the avenue and a chain of lakes and factories in the south.
LES.TownMaps.add('mixed', 'bandaraya', `
size 397 209
river 8  0:190 26:188 56:182 84:181 106:186 132:192 162:193 190:187 214:183
centre 150 114

# streets: kind, h (east-west) or v (north-south), x, y, length, width
trunk h 0 109 397 4
street h 3 16 174 2
street h 3 32 2 2
street h 70 32 107 2
street h 3 47 391 2
street h 3 63 174 2
street h 3 78 391 2
street h 3 94 174 2
street h 3 127 174 2
street h 3 142 391 2
street h 3 158 174 2
street h 3 174 174 2
street h 3 189 174 2
street h 3 204 174 2
street h 204 15 190 2
street h 204 31 190 2
street h 204 62 190 2
street h 204 94 190 2
street h 204 126 190 2
street h 204 158 190 2
street h 204 173 190 2
street h 204 189 190 2
street h 204 204 190 2
street v 130 16 49 2
street v 117 63 17 2
street v 3 16 80 2
street v 43 47 49 2
street v 104 78 18 2
street v 148 78 18 2
street v 16 94 19 2
street v 124 94 19 2
street v 44 109 20 2
street v 104 109 35 2
street v 144 109 35 2
street v 42 142 18 2
street v 136 158 18 2
street v 44 174 17 2
main v 70 16 193 3
main v 174 16 190 3
street v 3 109 97 2
street v 113 158 48 2
street v 153 174 32 2
street v 249 15 18 2
street v 368 15 18 2
street v 332 15 34 2
street v 262 31 18 2
street v 249 47 17 2
street v 328 62 18 2
street v 374 62 34 2
street v 341 78 35 2
street v 323 109 19 2
street v 357 109 19 2
street v 257 78 66 2
street v 336 126 18 2
street v 319 142 18 2
street v 355 142 18 2
street v 244 142 33 2
street v 257 173 18 2
street v 366 173 18 2
street v 204 15 191 2
main v 293 15 194 3
street v 392 15 191 2
street v 329 173 33 2
street v 241 189 17 2
street v 353 189 17 2

# neighbourhoods: name | district letter | x y w h, then what stands in it
place Station Road | N | 0 101 14 8
rail 0 101 s 14x2
station 3 103 s
place Hill | m | 8 4 14 11
hill 8 4 s
place Wood | f | 25 3 14 11
forest 25 3 s
place Wood 2 | f | 42 4 14 11
forest 42 4 s
place Padi Fields | A | 58 3 14 11
padi 58 3 s 14x6
kampung 58 11 s
kampung 63 10 s
kampung 69 11 s
place Kampung | K | 74 5 14 10
kampung 74 6 s
kampung 79 5 s
kampung 85 6 s
kampung 75 12 s
kampung 80 11 s
kampung 85 12 s
place Padi Fields 2 | A | 90 3 15 11
padi 90 8 s 15x6
kampung 90 3 s
kampung 96 4 s
kampung 102 3 s
place Kampung 2 | K | 107 6 17 9
kampung 107 6 e
kampung 107 11 s
kampung 113 7 s
kampung 114 12 s
kampung 120 6 s
kampung 120 11 e
place Lake | k | 126 3 14 11
lake 126 3 s
place Lake 2 | k | 142 4 14 11
lake 142 4 s
place Park | P | 158 3 14 11
park 158 3 s
gym 167 5 s
place Wood 3 | f | 11 20 14 11
forest 11 20 s
place Kampung 3 | K | 31 19 13 11
kampung 31 19 s
kampung 36 19 s
kampung 41 20 s
kampung 31 26 e
kampung 36 27 s
kampung 41 26 s
place Hill 2 | m | 50 20 14 11
hill 50 20 s
place Taman | T | 76 19 13 10
terrace 76 19 s
terrace 77 23 s
terrace 76 27 s
place Kampung 4 | K | 92 24 19 7
kampung 92 24 s
kampung 97 25 s
kampung 102 24 s
kampung 107 25 s
kampung 94 28 s
kampung 104 28 s
place Food Court | D | 114 19 13 10
mamak 114 19 s
hawker 120 19 s
mamak 116 25 s
place Taman 2 | T | 136 20 12 11
terrace 136 20 s
terrace 136 25 s
terrace 136 29 s
place Worship Row | J | 152 19 19 10
masjid 152 19 s
tokong 160 19 s
kuil 160 25 s
gereja 166 22 s
place Kampung 5 | K | 10 36 14 10
kampung 10 37 s
kampung 15 36 s
kampung 21 37 s
kampung 11 43 s
kampung 16 42 s
kampung 21 43 s
place Padi Fields 3 | A | 29 35 18 10
padi 34 35 s 13x6
kampung 29 35 s
kampung 29 40 s
kampung 38 42 s
place Taman 3 | T | 76 35 16 10
terrace 76 35 s
terrace 80 39 s
terrace 77 43 s
place Kampung 6 | K | 95 37 17 9
kampung 95 37 e
kampung 95 42 s
kampung 101 38 s
kampung 102 43 s
kampung 108 37 s
kampung 108 42 e
place School and Clinic | Q | 115 38 13 8
hospital 115 38 s
school 123 38 s
place Taman 4 | T | 134 40 25 6
terrace 134 40 s
terrace 147 40 s
terrace 140 44 s
place Shophouses | S | 161 35 12 10
shoplot 161 35 s
shoplot 165 35 s
shoplot 169 35 s
shoplot 161 42 s
shoplot 165 42 s
shoplot 169 42 s
place Kampung 7 | K | 9 51 13 11
kampung 9 51 s
kampung 14 51 s
kampung 19 52 s
kampung 9 58 e
kampung 14 59 s
kampung 19 58 s
place Taman 5 | T | 26 50 13 10
terrace 26 50 s
terrace 27 54 s
terrace 26 58 s
place Park 2 | P | 51 50 14 11
gym 51 54 s
park 57 50 s
place Taman 6 | T | 78 51 12 11
terrace 78 51 s
terrace 78 56 s
terrace 78 60 s
place Flats | F | 95 50 9 11
flat 95 50 s*
flat 95 56 s*
place Taman 7 | T | 109 50 17 12
terrace 109 50 e
terrace 114 51 s
terrace 114 57 s
place Night Out | V | 137 50 13 11
cinema 137 50 s
karaoke 144 50 s
bowling 137 57 s
futsal 144 56 s
place Shophouses 2 | S | 154 52 16 10
shoplot 154 59 s
shoplot 158 59 s
shoplot 162 59 s
shoplot 166 59 s
shoplot 156 53 s
shoplot 163 53 s
place Flats 2 | F | 9 67 12 10
flat 9 68 s
flat 16 67 s
place Flats 3 | F | 50 66 15 9
flat 50 66 e*
flat 56 69 s*
place School and Clinic 2 | Q | 74 68 16 9
school 74 69 s*
hospital 83 68 s
place Taman 8 | T | 91 71 25 6
terrace 91 71 s
terrace 104 71 s
terrace 97 75 s
place College and Library | E | 122 66 13 10
kolej 122 66 s
library 129 66 s
hall 125 72 s
place Worship Row 2 | J | 138 68 19 9
tokong 138 68 s
gereja 138 74 s
masjid 144 68 s
kuil 152 71 s
place Taman 9 | T | 159 66 13 10
terrace 159 66 s
terrace 160 70 s
terrace 159 74 s
place Flats 4 | F | 7 87 20 6
flat 7 87 s*
flat 18 88 s*
place Taman 10 | T | 29 81 12 11
terrace 29 81 s
terrace 29 86 s
terrace 29 90 s
place Park 3 | P | 51 81 14 11
park 51 81 s
gym 60 83 s
place Flats 5 | F | 76 82 9 11
flat 76 82 s*
flat 76 88 s*
place School and Clinic 3 | Q | 88 84 13 9
school 88 85 s
hospital 94 84 s
place Taman 11 | T | 111 81 13 10
terrace 111 81 s
terrace 112 85 s
terrace 111 89 s
place Shophouses 3 | S | 129 82 15 11
shoplot 141 82 e
shoplot 141 86 e
shoplot 129 90 s
shoplot 133 90 s
shoplot 137 90 s
shoplot 133 83 s
place Mall | M | 157 84 11 9
mall 157 84 s
shoplot 164 84 s
shoplot 164 90 s
place Padang | g | 25 99 20 9
townhall 25 99 s
padang 34 99 s 11x9
place College and Library 2 | E | 51 97 13 10
hall 51 97 s
library 51 102 s
kolej 58 100 s
place Offices | O | 75 97 13 11
office 75 97 s
bank 81 97 s
bursa 81 103 s
place Night Out 2 | V | 89 97 13 11
futsal 89 97 s
bowling 96 98 s
cinema 96 103 s
karaoke 89 104 s
place Shophouses 4 | S | 103 100 20 8
shoplot 103 105 s
shoplot 107 105 s
shoplot 111 105 s
shoplot 115 105 s
shoplot 119 105 s
shoplot 111 100 s
place Shophouses 5 | S | 128 98 12 10
shoplot 128 98 s
shoplot 132 98 s
shoplot 136 98 s
shoplot 128 105 s
shoplot 132 105 s
shoplot 136 105 s
place Offices 2 | O | 141 97 15 10
office 141 97 s*
office 141 103 s*
bank 152 100 s
place Shophouses 6 | S | 157 98 16 10
shoplot 157 105 s
shoplot 161 105 s
shoplot 165 105 s
shoplot 169 105 s
shoplot 159 99 s
shoplot 166 99 s
place Gateway Square | G | 9 118 13 8
depot 9 120 s
memorial 16 118 s
place Food Court 2 | D | 26 117 14 9
hawker 26 121 s
mamak 34 117 s
mamak 35 122 s
place School and Clinic 4 | Q | 52 118 13 8
hospital 52 118 s
school 60 118 s
place Flats 6 | F | 75 116 12 10
flat 75 117 s
flat 82 116 s
place Shophouses 7 | S | 88 114 15 11
shoplot 100 114 e
shoplot 100 118 e
shoplot 88 122 s
shoplot 92 122 s
shoplot 96 122 s
shoplot 92 115 s
place Worship Row 3 | J | 108 114 19 10
masjid 108 114 s
tokong 116 114 s
kuil 116 120 s
gereja 122 117 s
place Flats 7 | F | 128 117 15 9
flat 128 117 e*
flat 134 120 s*
place Food Court 3 | D | 148 115 12 11
hawker 148 115 s
mamak 148 122 s
mamak 156 116 e
place Shophouses 8 | S | 161 114 12 10
shoplot 161 114 s
shoplot 165 114 s
shoplot 169 114 s
shoplot 161 121 s
shoplot 165 121 s
shoplot 169 121 s
place Flats 8 | F | 8 135 20 6
flat 8 135 s*
flat 19 136 s*
place Flats 9 | F | 31 130 9 11
flat 31 130 s*
flat 31 136 s*
place Taman 12 | T | 43 135 25 6
terrace 43 135 s
terrace 56 135 s
terrace 49 139 s
place Welfare Home | R | 75 130 13 9
welfare 75 131 s
flat 83 130 s
place Park 4 | P | 110 130 14 11
gym 110 134 s
park 116 130 s
place Flats 10 | F | 128 130 12 10
flat 128 131 s
flat 135 130 s
place Night Out 3 | V | 150 130 20 10
cinema 150 135 s
karaoke 157 136 s
bowling 164 135 s
futsal 158 130 s
place Flats 11 | F | 25 148 15 9
flat 25 148 e*
flat 31 151 s*
place Kampung 8 | K | 48 150 19 7
kampung 48 150 s
kampung 53 151 s
kampung 58 150 s
kampung 63 151 s
kampung 50 154 s
kampung 60 154 s
place Taman 13 | T | 75 146 12 11
terrace 75 146 s
terrace 75 151 s
terrace 75 155 s
place Flats 12 | F | 89 145 9 11
flat 89 145 s*
flat 89 151 s*
place School and Clinic 5 | Q | 100 149 13 8
hospital 100 149 s
school 108 149 s
place Flats 13 | F | 115 145 9 11
flat 115 145 s*
flat 115 151 s*
place Worship Row 4 | J | 126 147 19 10
masjid 126 147 s
tokong 134 147 s
kuil 134 153 s
gereja 140 150 s
place Taman 14 | T | 147 145 12 11
terrace 147 145 s
terrace 147 150 s
terrace 147 154 s
place Food Court 4 | D | 160 147 13 10
mamak 160 147 s
hawker 166 147 s
mamak 162 153 s
place Works | W | 8 164 14 9
construction 8 169 s
workshop 8 164 s
warehouse 16 164 s
place Factory | I | 25 165 12 8
factory 25 165 s
place Flats 14 | F | 40 163 12 10
flat 40 164 s
flat 47 163 s
place Kampung 9 | K | 54 161 14 10
kampung 54 162 s
kampung 59 161 s
kampung 65 162 s
kampung 55 168 s
kampung 60 167 s
kampung 65 168 s
place Kampung 10 | K | 93 164 17 9
kampung 93 164 e
kampung 93 169 s
kampung 99 165 s
kampung 100 170 s
kampung 106 164 s
kampung 106 169 e
place School and Clinic 6 | Q | 119 164 13 9
school 119 165 s
hospital 125 164 s
place Park 5 | P | 141 161 14 11
park 141 161 s
gym 150 163 s
place Kampung 11 | K | 158 162 13 11
kampung 158 162 s
kampung 163 162 s
kampung 168 163 s
kampung 158 169 e
kampung 163 170 s
kampung 168 169 s
place Factory 2 | I | 9 178 14 10
factory 10 179 s
place Works 2 | W | 27 177 14 9
construction 27 177 s
workshop 35 182 s
warehouse 27 182 s
place Works 3 | W | 51 177 14 9
construction 51 182 s
workshop 51 177 s
warehouse 59 177 s
place Factory 3 | I | 78 180 12 8
factory 78 180 s
place Wood 4 | f | 117 177 14 11
forest 117 177 s
place Kampung 12 | K | 133 181 19 7
kampung 133 181 s
kampung 138 182 s
kampung 143 181 s
kampung 148 182 s
kampung 135 185 s
kampung 145 185 s
place Lake 3 | k | 7 192 14 11
lake 7 192 s
place Lake 4 | k | 23 192 14 11
lake 23 192 s
place Factory 4 | I | 39 193 14 10
factory 40 194 s
place Works 4 | W | 55 192 14 9
construction 55 192 s
workshop 63 197 s
warehouse 55 197 s
place Justice Quarter | j | 77 192 15 11
police 77 192 s
jail 82 192 s
court 86 192 s
prison 77 197 s
rehab 88 197 s
place Works 5 | W | 96 194 14 9
construction 96 199 s
workshop 96 194 s
warehouse 104 194 s
place Hill 3 | m | 119 192 14 11
hill 119 192 s
place Hill 4 | m | 136 192 14 11
hill 136 192 s
place Wood 5 | f | 158 192 14 11
forest 158 192 s
place Hill 5 | m | 208 3 14 11
hill 208 3 s
place Hill 6 | m | 224 3 14 11
hill 224 3 s
place Hill 7 | m | 240 3 14 11
hill 240 3 s
place Hill 8 | m | 255 3 14 11
hill 255 3 s
place Golf Club | Z | 270 3 14 11
golf 270 3 s
place Bungalow Hill | B | 285 3 13 10
bungalow 285 3 s
bungalow 292 4 s
bungalow 286 9 s
bungalow 293 9 s
place Bungalow Hill 2 | B | 299 3 12 11
bungalow 299 3 e
bungalow 305 3 s
bungalow 299 10 s
bungalow 306 9 e
place Park 6 | P | 312 3 14 11
gym 312 7 s
park 318 3 s
place Bungalow Hill 3 | B | 327 5 19 9
bungalow 327 5 s
bungalow 334 5 s
bungalow 341 6 s
bungalow 331 10 s
place Wood 6 | f | 347 3 14 11
forest 347 3 s
place Lake 5 | k | 362 3 14 11
lake 362 3 s
place Wood 7 | f | 377 3 14 11
forest 377 3 s
place Hill 9 | m | 212 19 14 11
hill 212 19 s
place Bungalow Hill 4 | B | 231 18 13 10
bungalow 231 18 s
bungalow 238 19 s
bungalow 232 24 s
bungalow 239 24 s
place Bungalow Hill 5 | B | 257 18 12 11
bungalow 257 18 e
bungalow 263 18 s
bungalow 257 25 s
bungalow 264 24 e
place Condos | C | 275 20 13 10
condo 275 20 s
condo 280 21 s
condo 285 20 s
place Bungalow Hill 6 | B | 299 21 19 9
bungalow 299 21 s
bungalow 306 21 s
bungalow 313 22 s
bungalow 303 26 s
place Condos 2 | C | 321 18 9 11
condo 321 18 s*
condo 321 22 s*
condo 321 26 s*
place Dining Corner | Y | 337 18 12 10
finedine 337 18 s
spa 337 24 s
lounge 345 18 s
place School and Clinic 7 | Q | 352 22 13 8
hospital 352 22 s
school 360 22 s
place Bungalow Hill 7 | B | 210 36 13 10
bungalow 210 36 s
bungalow 217 37 s
bungalow 211 42 s
bungalow 218 42 s
place Condos 3 | C | 227 34 14 10
condo 227 34 e*
condo 232 35 e*
condo 237 34 e*
place Hill 10 | m | 245 35 14 11
hill 245 35 s
place Park 7 | P | 265 34 14 11
park 265 34 s
gym 274 36 s
place Bungalow Hill 8 | B | 280 35 12 11
bungalow 280 35 e
bungalow 286 35 s
bungalow 280 42 s
bungalow 287 41 e
place Condos 4 | C | 297 37 14 9
condo 297 37 s
condo 302 37 s*
condo 302 42 s*
place Bungalow Hill 9 | B | 312 37 19 9
bungalow 312 37 s
bungalow 319 37 s
bungalow 326 38 s
bungalow 316 42 s
place Condos 5 | C | 337 34 13 10
condo 337 34 s
condo 342 35 s
condo 347 34 s
place Worship Row 5 | J | 353 37 19 9
tokong 353 37 s
gereja 353 43 s
masjid 359 37 s
kuil 367 40 s
place Condos 6 | C | 207 50 9 11
condo 207 50 s*
condo 207 54 s*
condo 207 58 s*
place School and Clinic 8 | Q | 217 50 16 9
school 217 51 s*
hospital 226 50 s
place Condos 7 | C | 253 50 9 11
condo 253 50 s*
condo 253 54 s*
condo 253 58 s*
place Dining Corner 2 | Y | 264 51 11 10
lounge 264 51 s
finedine 269 51 s
spa 269 57 s
place Condos 8 | C | 277 50 14 9
condo 277 50 s
condo 282 50 s*
condo 282 55 s*
place Condos 9 | C | 298 51 13 10
condo 298 51 s
condo 303 52 s
condo 308 51 s
place Food Court 5 | D | 313 50 14 9
hawker 313 54 s
mamak 321 50 s
mamak 322 55 s
place Taman 15 | T | 329 51 16 10
terrace 329 51 s
terrace 333 55 s
terrace 330 59 s
place Park 8 | P | 347 50 14 11
gym 347 54 s
park 353 50 s
place Taman 16 | T | 363 50 12 11
terrace 363 50 s
terrace 363 55 s
terrace 363 59 s
place Offices 3 | O | 208 66 16 11
office 208 66 s
office 214 67 s
bank 220 71 s
place Tech Corner | H | 226 65 13 10
techhub 226 65 s
shoplot 231 65 s
shoplot 235 65 s
shoplot 231 72 s
shoplot 235 72 s
place Shophouses 9 | S | 241 67 12 10
shoplot 241 67 s
shoplot 245 67 s
shoplot 249 67 s
shoplot 241 74 s
shoplot 245 74 s
shoplot 249 74 s
place Mall 2 | M | 255 65 9 10
mall 255 65 s*
shoplot 255 72 s
shoplot 259 72 s
place Food Court 6 | D | 266 66 12 11
hawker 266 66 s
mamak 266 73 s
mamak 274 67 e
place Night Out 4 | V | 279 65 13 11
cinema 279 65 s
karaoke 286 65 s
bowling 279 72 s
futsal 286 71 s
place Condos 10 | C | 298 65 9 11
condo 298 65 s*
condo 298 69 s*
condo 298 73 s*
place Worship Row 6 | J | 308 67 19 10
masjid 308 67 s
tokong 316 67 s
kuil 316 73 s
gereja 322 70 s
place Night Out 5 | V | 332 66 13 11
futsal 332 66 s
bowling 339 67 s
cinema 339 72 s
karaoke 332 73 s
place Taman 17 | T | 346 65 12 11
terrace 346 65 s
terrace 346 70 s
terrace 346 74 s
place Condos 11 | C | 359 67 14 10
condo 359 67 e*
condo 364 68 e*
condo 369 67 e*
place College and Library 3 | E | 378 65 13 10
kolej 378 65 s
library 385 65 s
hall 381 71 s
place Offices 4 | O | 208 83 15 10
office 208 83 s*
office 208 89 s*
bank 219 86 s
place Shophouses 10 | S | 224 81 12 10
shoplot 224 81 s
shoplot 228 81 s
shoplot 232 81 s
shoplot 224 88 s
shoplot 228 88 s
shoplot 232 88 s
place Worship Row 7 | J | 237 83 19 10
masjid 237 83 s
tokong 245 83 s
kuil 245 89 s
gereja 251 86 s
place Offices 5 | O | 261 81 16 11
office 261 81 s
office 267 82 s
bank 273 86 s
place Campus | U | 279 84 13 9
university 279 84 s
place Condos 12 | C | 301 84 14 9
condo 301 84 s
condo 306 84 s*
condo 306 89 s*
place Taman 18 | T | 320 81 17 12
terrace 320 81 e
terrace 325 82 s
terrace 325 88 s
place School and Clinic 9 | Q | 344 84 13 9
school 344 85 s
hospital 350 84 s
place Flats 15 | F | 358 84 15 9
flat 358 84 e*
flat 364 87 s*
place Tech Corner 2 | H | 209 98 14 10
techhub 219 98 s
shoplot 209 99 s
shoplot 214 99 s
shoplot 209 105 s
shoplot 213 105 s
place Mall 3 | M | 226 97 11 9
mall 226 97 s
shoplot 233 97 s
shoplot 233 103 s
place Park 9 | P | 240 97 14 11
park 240 97 s
gym 249 99 s
place Dining Corner 3 | Y | 262 97 12 10
finedine 262 97 s
spa 262 103 s
lounge 270 97 s
place Night Out 6 | V | 300 98 20 10
cinema 300 103 s
karaoke 307 104 s
bowling 314 103 s
futsal 308 98 s
place Shophouses 11 | S | 323 97 15 11
shoplot 335 97 e
shoplot 335 101 e
shoplot 323 105 s
shoplot 327 105 s
shoplot 331 105 s
shoplot 327 98 s
place Condos 13 | C | 345 97 13 10
condo 345 97 s
condo 350 98 s
condo 355 97 s
place Food Court 7 | D | 360 98 13 10
mamak 360 98 s
hawker 366 98 s
mamak 362 104 s
place Taman 19 | T | 375 97 16 10
terrace 375 97 s
terrace 379 101 s
terrace 376 105 s
place Shophouses 12 | S | 213 117 20 8
shoplot 213 122 s
shoplot 217 122 s
shoplot 221 122 s
shoplot 225 122 s
shoplot 229 122 s
shoplot 221 117 s
place Shophouses 13 | S | 239 114 12 10
shoplot 239 114 s
shoplot 243 114 s
shoplot 247 114 s
shoplot 239 121 s
shoplot 243 121 s
shoplot 247 121 s
place Tech Corner 3 | H | 262 114 13 10
techhub 262 114 s
shoplot 267 114 s
shoplot 271 114 s
shoplot 267 121 s
shoplot 271 121 s
place Condos 14 | C | 298 114 9 11
condo 298 114 s*
condo 298 118 s*
condo 298 122 s*
place School and Clinic 10 | Q | 309 117 13 8
hospital 309 117 s
school 317 117 s
place Condos 15 | C | 327 114 14 10
condo 327 114 e*
condo 332 115 e*
condo 337 114 e*
place Taman 20 | T | 343 114 12 11
terrace 343 114 s
terrace 343 119 s
terrace 343 123 s
place Food Court 8 | D | 361 116 14 9
hawker 361 120 s
mamak 369 116 s
mamak 370 121 s
place Taman 21 | T | 377 114 13 10
terrace 377 114 s
terrace 378 118 s
terrace 377 122 s
place Mall 4 | M | 210 131 9 10
mall 210 131 s*
shoplot 210 138 s
shoplot 214 138 s
place Condos 16 | C | 223 132 14 9
condo 223 132 s
condo 228 132 s*
condo 228 137 s*
place Park 10 | P | 240 130 14 11
gym 240 134 s
park 246 130 s
place Food Court 9 | D | 262 129 12 11
hawker 262 129 s
mamak 262 136 s
mamak 270 130 e
place Condos 17 | C | 299 131 13 10
condo 299 131 s
condo 304 132 s
condo 309 131 s
place Worship Row 8 | J | 315 132 19 9
tokong 315 132 s
gereja 315 138 s
masjid 321 132 s
kuil 329 135 s
place Taman 22 | T | 340 129 12 11
terrace 340 129 s
terrace 340 134 s
terrace 340 138 s
place Flats 16 | F | 370 135 20 6
flat 370 135 s*
flat 381 136 s*
place Shophouses 14 | S | 209 147 16 10
shoplot 209 154 s
shoplot 213 154 s
shoplot 217 154 s
shoplot 221 154 s
shoplot 211 148 s
shoplot 218 148 s
place Campus 2 | U | 227 145 15 10
university 228 146 s
place College and Library 4 | E | 252 145 13 10
hall 252 145 s
library 252 150 s
kolej 259 148 s
place Taman 23 | T | 271 145 17 12
terrace 271 145 e
terrace 276 146 s
terrace 276 152 s
place Condos 18 | C | 298 146 9 11
condo 298 146 s*
condo 298 150 s*
condo 298 154 s*
place Flats 17 | F | 309 145 9 11
flat 309 145 s*
flat 309 151 s*
place Flats 18 | F | 323 145 12 10
flat 323 146 s
flat 330 145 s
place School and Clinic 11 | Q | 337 148 16 9
school 337 149 s*
hospital 346 148 s
place Food Court 10 | D | 359 147 13 10
mamak 359 147 s
hawker 365 147 s
mamak 361 153 s
place Taman 24 | T | 374 145 16 10
terrace 374 145 s
terrace 378 149 s
terrace 375 153 s
place Night Out 7 | V | 210 161 13 11
cinema 210 161 s
karaoke 217 161 s
bowling 210 168 s
futsal 217 167 s
place Taman 25 | T | 227 161 13 10
terrace 227 161 s
terrace 228 165 s
terrace 227 169 s
place Flats 19 | F | 248 161 15 9
flat 248 161 e*
flat 254 164 s*
place Factory 5 | I | 265 164 12 8
factory 265 164 s
place Works 6 | W | 278 161 14 9
construction 278 161 s
workshop 286 166 s
warehouse 278 166 s
place Park 11 | P | 299 161 14 11
park 299 161 s
gym 308 163 s
place Flats 20 | F | 332 161 9 11
flat 332 161 s*
flat 332 167 s*
place Welfare Home 2 | R | 343 161 10 9
flat 343 165 s*
welfare 345 161 s
place Worship Row 9 | J | 355 162 19 10
masjid 355 162 s
tokong 363 162 s
kuil 363 168 s
gereja 369 165 s
place Factory 6 | I | 376 161 14 10
factory 377 162 s
place Lake 6 | k | 214 177 14 11
lake 214 177 s
place Lake 7 | k | 236 176 14 11
lake 236 176 s
place Taman 26 | T | 263 176 12 11
terrace 263 176 s
terrace 263 181 s
terrace 263 185 s
place Factory 7 | I | 278 180 12 8
factory 278 180 s
place Flats 21 | F | 300 177 9 11
flat 300 177 s*
flat 300 183 s*
place School and Clinic 12 | Q | 335 179 13 9
school 335 180 s
hospital 341 179 s
place Flats 22 | F | 351 178 12 10
flat 351 179 s
flat 358 178 s
place Works 7 | W | 373 179 14 9
construction 373 184 s
workshop 373 179 s
warehouse 381 179 s
place Lake 8 | k | 209 192 14 11
lake 209 192 s
place Lake 9 | k | 225 192 14 11
lake 225 192 s
place Lake 10 | k | 245 192 14 11
lake 245 192 s
place Lake 11 | k | 261 192 14 11
lake 261 192 s
place Hill 11 | m | 277 192 14 11
hill 277 192 s
place Wood 8 | f | 298 192 14 11
forest 298 192 s
place Justice Quarter 2 | j | 313 192 15 11
prison 319 192 s
rehab 313 192 s
police 313 199 s
jail 318 199 s
court 322 199 s
place Lake 12 | k | 335 192 14 11
lake 335 192 s
place Works 8 | W | 358 194 14 9
construction 358 194 s
workshop 366 199 s
warehouse 358 199 s
place Factory 8 | I | 375 192 14 10
factory 376 193 s

# plots the town grows on, in the order they are built
grow 89 130 palm
grow 158 177 scrub
grow 95 177 forest
grow 76 161 palm
grow 277 114 scrub
grow 277 97 forest
grow 234 50 palm
grow 277 130 scrub
grow 25 66 forest
grow 52 35 palm
grow 8 146 scrub
grow 316 161 forest
grow 354 130 palm
grow 312 176 scrub
grow 377 82 forest
grow 377 50 palm
grow 375 34 scrub
grow 374 19 forest

# trees
palm 200.4 5.4
bush 186.4 6.4
bush 200.4 9.4
palm 186.4 11.4
palm 200.4 14.4
bush 186.4 15.4
bush 199.4 18.4
palm 185.4 20.4
palm 199.4 23.4
bush 185.4 24.4
bush 198.4 27.4
palm 184.4 29.4
palm 197.4 32.4
bush 183.4 33.4
bush 197.4 36.4
palm 182.4 38.4
palm 195.4 41.4
bush 181.4 42.4
bush 195.4 45.4
palm 193.4 50.4
bush 179.4 51.4
bush 193.4 54.4
palm 179.4 56.4
palm 192.4 59.4
bush 192.4 63.4
palm 191.4 68.4
bush 191.4 72.4
bush 191.4 81.4
palm 192.4 86.4
bush 192.4 90.4
palm 179.4 92.4
palm 194.4 95.4
bush 180.4 96.4
bush 195.4 99.4
palm 181.4 101.4
palm 196.4 104.4
bush 182.4 105.4
bush 184.4 114.4
bush 199.4 117.4
palm 186.4 119.4
palm 201.4 122.4
bush 187.4 123.4
bush 201.4 126.4
palm 188.4 128.4
bush 189.4 132.4
palm 189.4 137.4
palm 190.4 146.4
bush 190.4 150.4
palm 190.4 155.4
bush 190.4 159.4
palm 189.4 164.4
bush 189.4 168.4
palm 188.4 173.4
palm 201.4 176.4
bush 187.4 177.4
bush 200.4 180.4
palm 185.4 182.4
palm 199.4 185.4
bush 184.4 186.4
bush 198.4 189.4
palm 183.4 191.4
palm 197.4 194.4
bush 182.4 195.4
bush 196.4 198.4
palm 181.4 200.4
palm 195.4 203.4
bush 181.4 204.4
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
rain 3.5 4.5
rain 23.5 4.5
rain 40.3 4.3
rain 83.5 4.5
rain 100.3 4.3
palm 111.4 4.5
rain 119.3 4.3
rain 123.5 4.5
rain 179.3 4.3
rain 183.5 4.5
rain 203.5 4.5
palm 311.4 4.5
rain 340.3 4.3
rain 343.5 4.5
palm 392.4 4.5
rain 1.5 7.5
rain 5.3 7.3
palm 173.4 7.5
rain 181.5 7.5
rain 205.3 7.3
palm 393.4 7.5
rain 3.3 10.4
rain 23.3 10.4
palm 40.4 10.5
rain 175.5 10.6
palm 179.4 10.5
rain 183.3 10.4
rain 203.3 10.4
palm 339.4 10.5
rain 395.5 10.6
rain 179.5 16.6
palm 395.4 16.4
palm 1.4 19.4
rain 9.3 19.4
rain 29.3 19.4
rain 74.5 19.6
rain 89.3 19.4
rain 93.5 19.6
palm 101.4 19.4
rain 109.3 19.4
rain 133.5 19.6
rain 149.3 19.4
rain 169.3 19.4
palm 181.4 19.4
palm 202.4 19.4
rain 209.3 19.4
rain 229.3 19.4
rain 253.5 19.6
rain 269.3 19.4
rain 273.5 19.6
palm 281.4 19.4
rain 289.3 19.4
palm 301.4 19.4
rain 309.3 19.4
rain 313.5 19.6
rain 350.3 19.4
rain 353.5 19.6
palm 361.4 19.4
rain 389.3 19.4
rain 75.3 22.4
rain 91.5 22.6
rain 95.3 22.4
palm 103.4 22.4
rain 111.5 22.6
rain 135.3 23.4
palm 144.4 23.4
rain 172.5 22.6
palm 244.4 22.4
rain 252.5 22.6
rain 255.3 22.4
rain 271.5 22.6
rain 291.5 22.6
rain 335.3 22.4
rain 371.5 22.6
rain 395.3 22.4
rain 6.5 25.6
palm 9.4 25.4
rain 26.5 25.6
palm 29.4 25.4
rain 45.5 25.6
rain 65.5 25.6
rain 74.3 25.4
palm 90.4 25.4
rain 113.3 25.4
rain 125.5 25.6
rain 133.3 26.4
palm 149.4 25.4
palm 170.4 26.4
palm 209.4 25.4
palm 229.4 25.4
rain 245.5 25.6
rain 253.3 25.4
palm 270.4 25.4
rain 273.3 25.4
palm 289.4 25.4
palm 310.4 26.4
palm 350.4 25.4
rain 366.5 25.6
palm 389.4 25.4
rain 1.3 31.4
palm 6.4 31.4
rain 9.5 31.6
rain 21.3 32.3
palm 26.4 31.4
rain 29.5 31.6
rain 41.3 31.4
palm 45.4 31.4
rain 49.5 32.5
rain 61.3 32.3
palm 65.4 31.4
rain 201.3 31.4
palm 11.4 34.4
rain 19.3 35.3
rain 24.5 34.5
palm 91.4 35.4
rain 99.3 35.3
rain 103.5 35.5
palm 111.4 35.4
rain 119.3 35.3
rain 123.5 35.5
rain 139.3 35.3
rain 143.5 35.5
palm 151.4 35.4
rain 159.3 35.3
rain 179.3 34.3
rain 200.3 34.3
palm 211.4 34.4
rain 219.3 34.3
rain 223.5 34.5
rain 243.5 34.5
rain 260.3 34.3
rain 299.3 34.3
rain 303.5 34.5
palm 311.4 34.4
rain 319.3 34.3
rain 323.5 34.5
palm 351.4 34.4
rain 359.3 34.3
rain 363.5 34.5
palm 371.4 34.4
rain 1.5 37.5
rain 6.3 37.3
rain 25.3 37.3
palm 74.4 37.4
palm 93.4 38.4
rain 106.3 37.3
palm 113.4 38.4
palm 133.4 37.4
rain 141.5 38.5
rain 146.3 37.3
palm 154.4 37.4
rain 201.5 37.5
rain 225.3 37.3
rain 242.5 37.5
palm 373.4 37.4
palm 19.4 40.4
rain 24.3 41.3
rain 75.5 40.5
palm 99.4 40.4
palm 160.4 40.4
rain 163.3 40.3
palm 199.4 40.4
rain 223.3 40.3
rain 243.3 40.3
palm 260.4 40.4
rain 335.5 40.5
rain 395.5 40.5
palm 395.4 46.4
palm 1.4 49.4
palm 21.4 50.4
palm 41.4 50.4
rain 49.3 50.3
rain 53.5 50.5
rain 74.5 50.5
rain 93.5 50.5
rain 133.5 50.5
rain 153.5 50.5
palm 161.4 50.4
rain 169.3 50.3
palm 201.4 50.4
palm 302.4 50.4
rain 313.5 50.5
palm 342.4 50.4
rain 349.3 50.3
palm 24.4 52.4
rain 75.3 53.3
rain 91.5 53.5
rain 112.5 52.5
rain 135.3 53.3
rain 151.5 53.5
rain 172.5 52.5
rain 196.3 52.3
rain 316.3 52.3
palm 343.4 53.4
palm 363.4 53.4
rain 371.5 53.5
rain 375.3 53.3
rain 395.3 52.3
rain 6.5 55.5
palm 9.4 56.4
rain 13.3 56.3
rain 25.5 55.5
rain 46.5 55.5
palm 49.4 55.4
rain 66.5 55.5
rain 74.3 56.3
rain 93.3 56.3
rain 105.5 55.5
rain 113.3 55.3
rain 125.5 55.5
rain 133.3 56.3
rain 154.3 55.3
palm 169.4 55.4
palm 329.4 55.4
rain 1.3 61.3
palm 6.4 61.4
palm 25.4 61.4
rain 29.5 61.5
rain 41.3 61.3
palm 46.4 61.4
rain 49.5 61.5
palm 66.4 61.4
palm 105.4 61.4
rain 121.3 61.3
palm 125.4 61.4
rain 201.3 61.3
rain 199.3 64.3
rain 219.3 65.3
rain 223.5 65.5
rain 240.3 65.3
rain 243.5 65.5
palm 251.4 65.5
palm 311.4 65.5
rain 319.3 65.3
rain 323.5 65.5
rain 339.3 65.3
rain 343.5 65.5
rain 359.3 65.3
rain 363.5 65.5
palm 371.4 65.5
rain 1.5 67.5
rain 6.3 67.3
rain 22.5 67.5
rain 41.5 67.5
rain 46.3 67.3
rain 61.5 67.5
rain 65.3 67.3
palm 74.4 67.5
rain 81.5 67.5
palm 93.4 67.5
rain 101.5 67.5
rain 105.3 67.3
palm 113.4 67.5
palm 153.4 67.5
palm 194.4 67.5
rain 201.5 67.5
rain 221.5 68.5
rain 322.5 68.5
rain 326.3 67.3
rain 346.3 68.3
palm 354.4 68.5
rain 23.3 70.3
palm 40.4 70.5
palm 120.4 70.5
rain 136.5 70.5
rain 195.5 70.5
palm 199.4 70.5
rain 235.5 70.5
palm 239.4 70.5
rain 395.5 70.5
rain 40.5 76.5
rain 51.3 76.3
palm 55.4 76.5
rain 59.5 76.5
palm 75.4 76.5
rain 79.5 76.5
rain 91.3 76.3
palm 95.4 76.5
rain 111.3 76.3
palm 115.4 76.5
rain 120.5 76.5
rain 132.3 76.3
palm 135.4 76.5
palm 156.4 76.5
rain 172.3 76.3
rain 191.3 76.3
palm 195.4 76.5
rain 199.5 76.5
rain 219.5 76.5
rain 239.5 76.5
rain 272.3 76.3
palm 275.4 76.5
rain 379.5 76.5
palm 395.4 76.5
palm 1.4 79.5
rain 11.5 82.5
rain 15.3 82.3
palm 23.4 82.5
rain 91.5 82.5
rain 95.3 82.3
palm 124.4 82.5
rain 131.5 82.5
rain 151.5 82.5
rain 155.3 82.3
palm 163.4 82.5
rain 171.5 82.5
rain 195.3 82.3
rain 251.5 82.5
rain 255.3 82.3
rain 272.5 82.5
rain 275.3 82.3
palm 283.4 82.5
rain 291.5 82.5
palm 303.4 82.5
rain 311.5 82.5
rain 315.3 82.3
palm 323.4 82.5
palm 344.4 82.5
rain 351.5 82.5
rain 355.3 82.3
palm 363.4 82.5
rain 371.5 82.5
rain 395.3 82.3
rain 6.5 85.5
palm 9.4 85.5
rain 13.3 85.3
rain 25.5 85.5
rain 46.5 85.5
palm 49.4 85.5
rain 66.5 85.5
rain 74.3 85.3
rain 86.5 85.5
palm 109.4 85.5
rain 125.5 85.5
palm 129.4 85.5
rain 146.5 85.5
rain 153.3 85.3
palm 169.4 85.5
rain 225.5 86.5
palm 229.4 86.5
rain 233.3 86.3
rain 325.5 85.5
palm 329.4 86.5
rain 333.3 85.3
rain 365.5 85.5
palm 369.4 85.5
rain 1.3 91.3
palm 46.4 91.5
rain 49.5 91.5
rain 61.3 91.3
palm 65.4 91.5
palm 86.4 91.5
rain 102.3 91.3
rain 109.5 91.5
rain 121.3 92.3
palm 125.4 91.5
rain 142.3 91.3
palm 145.4 91.5
rain 169.5 91.5
rain 201.3 91.3
rain 221.3 92.3
palm 265.4 92.5
palm 325.4 91.5
rain 329.5 92.5
rain 199.3 94.3
rain 1.5 97.5
rain 5.3 97.3
palm 13.4 97.5
rain 21.5 97.5
rain 25.3 97.3
palm 33.4 97.5
rain 41.5 97.5
rain 45.3 97.3
rain 61.5 97.5
rain 65.3 97.3
rain 86.3 97.3
rain 105.3 97.3
palm 113.4 97.5
rain 121.5 97.5
palm 153.4 97.5
rain 161.5 97.5
rain 165.3 97.3
rain 201.5 97.5
palm 213.4 97.5
palm 253.4 97.5
rain 301.5 97.5
rain 305.3 97.3
rain 321.5 97.5
rain 325.3 97.3
palm 333.4 97.5
palm 19.4 100.5
rain 23.3 100.3
rain 103.3 100.3
rain 116.5 100.5
palm 119.4 100.5
rain 164.3 100.3
palm 199.4 100.5
rain 224.3 100.3
rain 255.5 100.5
palm 260.4 100.5
rain 275.5 100.5
palm 299.4 100.5
rain 303.3 100.3
rain 315.5 100.5
palm 319.4 100.5
rain 323.3 100.3
rain 375.5 100.5
rain 395.5 100.5
rain 19.5 106.5
rain 59.5 107.5
rain 152.3 106.3
palm 155.4 106.5
rain 179.5 106.5
rain 199.5 106.5
rain 231.3 107.3
rain 251.3 107.3
palm 255.4 106.5
rain 260.5 106.5
palm 275.4 106.5
palm 336.4 106.5
rain 339.5 106.5
rain 359.5 106.5
rain 371.3 106.3
palm 395.4 106.5
rain 6.5 115.5
palm 9.4 115.5
rain 13.3 115.3
rain 25.5 115.5
palm 29.4 115.5
rain 33.3 115.3
palm 49.4 115.5
rain 53.3 115.3
rain 65.5 115.5
rain 74.3 115.3
palm 89.4 115.5
rain 125.5 115.5
palm 129.4 115.5
rain 133.3 115.3
palm 209.4 115.5
rain 213.3 115.3
rain 225.5 115.5
palm 229.4 115.5
rain 233.3 115.3
rain 253.3 115.3
palm 309.4 115.5
rain 313.3 115.3
rain 365.5 115.5
palm 390.4 115.5
rain 1.3 121.3
palm 6.4 121.5
rain 41.3 121.3
rain 49.5 121.5
palm 66.4 121.5
rain 122.3 122.3
palm 126.4 121.5
rain 181.3 121.3
rain 209.5 121.5
rain 341.3 121.3
rain 390.5 121.5
rain 23.5 124.5
palm 111.4 125.5
rain 120.3 125.3
rain 123.5 125.5
rain 159.3 124.3
rain 179.3 124.3
rain 183.5 124.5
palm 211.4 124.5
palm 252.4 124.5
rain 260.3 124.3
rain 339.3 124.3
rain 1.5 127.5
rain 181.5 127.5
rain 185.3 127.3
rain 15.5 130.6
palm 19.4 130.5
rain 23.3 130.4
rain 43.3 130.4
rain 55.5 130.6
palm 59.4 130.5
rain 63.3 130.4
rain 155.5 130.6
palm 179.4 130.5
rain 183.3 130.4
palm 220.4 130.5
rain 223.3 130.4
rain 235.5 130.6
palm 239.4 130.5
rain 243.3 130.4
rain 255.5 130.6
palm 260.4 130.5
rain 303.3 130.4
rain 315.5 130.6
palm 319.4 130.5
rain 323.3 130.4
rain 375.5 130.6
palm 379.4 130.5
rain 383.3 130.4
rain 395.5 130.6
palm 75.4 136.5
rain 79.5 136.6
rain 171.3 136.4
rain 179.5 136.6
rain 220.5 136.6
palm 255.4 136.5
rain 260.5 136.6
rain 271.3 136.4
palm 275.4 136.5
palm 395.4 136.5
palm 1.4 139.5
rain 29.3 139.4
palm 41.4 139.5
palm 62.4 139.5
rain 74.5 139.6
palm 81.4 139.5
rain 134.5 140.6
palm 141.4 139.5
rain 169.3 140.4
palm 181.4 139.5
rain 189.3 140.4
palm 221.4 139.5
rain 269.3 139.4
rain 273.5 139.6
rain 313.5 139.6
rain 333.5 140.6
rain 395.3 142.4
rain 6.5 145.6
rain 25.5 145.6
palm 29.4 145.5
rain 33.3 145.4
rain 45.5 145.6
palm 49.4 145.5
rain 53.3 145.4
rain 65.5 145.6
rain 105.5 145.6
palm 109.4 145.5
rain 113.3 145.4
rain 125.5 145.6
palm 129.4 145.5
rain 133.3 145.4
rain 145.5 145.6
rain 165.5 145.6
palm 169.4 145.5
rain 185.5 145.6
palm 209.4 145.5
rain 213.3 145.4
rain 225.5 145.6
palm 249.4 145.5
rain 265.5 145.6
palm 269.4 145.5
rain 274.3 145.4
palm 289.4 145.5
rain 345.5 145.6
palm 349.4 145.5
rain 353.3 145.4
rain 365.5 145.6
palm 369.4 145.5
palm 389.4 145.5
rain 1.3 151.4
palm 6.4 151.5
palm 45.4 151.5
rain 181.3 151.4
palm 185.4 151.5
rain 209.5 151.6
rain 222.3 152.4
palm 225.4 151.5
rain 242.3 151.4
rain 249.5 151.6
palm 266.4 151.5
rain 269.5 151.6
rain 289.5 151.6
rain 389.5 152.6
rain 23.5 154.6
rain 140.3 155.4
rain 144.5 154.6
rain 160.3 154.4
palm 171.4 154.5
rain 179.3 154.4
rain 183.5 154.6
rain 259.3 154.4
rain 264.5 154.6
rain 279.3 155.4
rain 284.5 155.6
palm 291.4 154.5
rain 343.5 155.6
rain 359.3 154.4
palm 371.4 154.5
rain 1.5 157.6
rain 181.5 157.6
rain 185.3 157.4
rain 15.5 161.6
palm 19.4 161.5
rain 23.3 161.4
rain 35.5 161.6
palm 39.4 161.5
rain 43.3 161.4
rain 63.3 161.4
rain 95.5 161.6
palm 99.4 161.5
rain 103.3 161.4
rain 116.5 161.6
palm 119.4 161.5
rain 123.3 161.4
palm 139.4 161.5
rain 155.5 161.6
palm 179.4 160.5
rain 183.3 160.4
rain 224.3 161.4
palm 240.4 161.5
rain 255.5 161.6
palm 259.4 161.5
rain 263.3 161.4
rain 275.5 161.6
rain 343.3 161.4
rain 375.5 161.6
rain 395.5 160.6
rain 91.3 166.4
rain 111.3 166.4
palm 116.4 166.5
rain 139.5 166.6
palm 156.4 166.5
rain 159.5 167.6
rain 172.3 166.4
rain 179.5 166.6
palm 375.4 166.5
palm 395.4 166.5
palm 1.4 169.5
rain 53.5 169.6
rain 74.5 169.6
rain 133.5 169.6
rain 154.5 170.6
palm 181.4 169.5
palm 202.4 170.5
palm 241.4 169.5
rain 254.5 170.6
palm 261.4 170.5
rain 314.5 169.6
rain 353.5 169.6
rain 369.3 170.4
rain 373.5 169.6
rain 390.3 169.4
palm 23.4 172.5
palm 63.4 172.5
rain 91.5 172.6
palm 104.4 172.5
rain 111.5 172.6
rain 116.3 172.4
rain 151.5 172.6
rain 172.5 172.6
palm 183.4 172.5
rain 395.3 172.4
palm 209.4 176.5
palm 229.4 176.5
rain 233.3 176.4
rain 253.3 176.4
rain 285.5 176.6
palm 289.4 176.5
palm 310.4 176.5
rain 333.3 176.4
rain 345.5 176.6
palm 349.4 176.5
rain 353.3 176.4
palm 369.4 176.5
rain 373.3 176.4
rain 385.5 176.6
palm 389.4 176.5
rain 1.3 181.4
palm 6.4 181.5
palm 25.4 181.5
rain 42.3 181.4
rain 49.5 181.6
palm 66.4 181.5
rain 110.5 181.6
rain 181.3 181.4
rain 209.5 181.6
rain 229.5 181.6
rain 261.3 181.4
rain 310.5 181.6
rain 349.5 181.6
rain 369.5 181.6
rain 389.5 181.6
rain 23.5 184.6
palm 91.4 184.5
palm 111.4 184.5
rain 179.3 184.4
palm 211.4 184.5
palm 231.4 184.5
palm 251.4 184.5
rain 260.3 184.4
palm 291.4 184.5
palm 332.4 184.5
rain 364.5 184.6
palm 371.4 184.5
rain 1.5 187.6
rain 6.3 187.4
rain 25.3 187.4
palm 33.4 187.5
rain 41.5 187.6
palm 53.4 187.5
rain 61.5 187.6
rain 65.3 187.4
palm 74.4 187.5
palm 93.4 187.5
palm 133.4 187.5
rain 141.5 187.6
rain 181.5 187.6
rain 202.5 187.6
palm 233.4 187.5
palm 253.4 187.5
rain 261.5 187.6
palm 333.4 187.5
palm 179.4 190.5
rain 395.5 190.6
palm 75.4 196.5
rain 111.3 196.4
palm 116.4 196.5
rain 151.3 196.4
palm 156.4 196.5
rain 179.5 196.6
rain 200.5 196.6
rain 332.3 196.4
rain 351.3 196.4
palm 356.4 196.5
palm 395.4 196.5
palm 1.4 199.5
rain 53.5 199.6
rain 74.5 199.6
rain 93.5 199.6
rain 134.5 199.6
palm 201.4 199.5
rain 333.5 199.6
rain 350.3 199.4
rain 373.5 199.6
rain 389.3 199.4
rain 55.3 202.4
palm 63.4 202.5
rain 75.3 202.4
rain 111.5 202.6
rain 116.3 202.4
rain 151.5 202.6
rain 156.3 202.4
rain 332.5 202.6
rain 351.5 202.6
rain 356.3 202.4
rain 375.3 202.4
palm 384.4 202.5
rain 395.3 202.4
`);
