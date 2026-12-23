// Hand-designed map: Farming town, bandaraya size (700 to 2,000 founders). Drawn as rows of neighbourhoods in tools/map-plans.py and
// measured by tools/draw-maps.py: change the plan there and run it again, not this file. How to read it: js/data/town-maps.js.
//
// The idea: a market town among its fields. Padi and kampung houses lie all around, up and down the small river, with woods
// and hills at the edges and lakes for the water. The town itself is close together where the station road meets the bridge: the
// padang, two or three streets of shophouses, the food courts and the school, with a few terraces and flats behind. The rice mills
// and works stand beside the railway in the west.
LES.TownMaps.add('farming', 'bandaraya', `
size 364 209
river 6  0:138 38:167 75:193 115:178 157:157 209:204
centre 166 104

# streets: kind, h (east-west) or v (north-south), x, y, length, width
trunk h 0 93 364 4
street h 3 16 132 2
street h 3 31 358 2
street h 3 47 166 2
street h 3 62 358 2
street h 3 78 166 2
street h 3 111 166 2
street h 3 126 358 2
street h 3 142 150 2
street h 3 157 358 2
street h 3 173 150 2
street h 3 188 176 2
street h 3 204 176 2
street h 186 15 175 2
street h 186 46 175 2
street h 202 77 159 2
street h 202 110 159 2
street h 181 141 180 2
street h 181 172 180 2
street h 199 188 162 2
street h 212 203 149 2
street v 85 16 17 2
main v 132 16 17 3
street v 64 31 18 2
street v 101 31 18 2
main v 153 31 18 3
street v 37 47 17 2
street v 88 47 17 2
street v 127 47 17 2
street v 3 16 64 2
street v 75 62 35 2
street v 16 78 19 2
main v 166 47 66 3
street v 110 93 20 2
street v 38 93 35 2
street v 51 126 18 2
street v 112 126 18 2
street v 37 142 17 2
street v 84 111 64 2
main v 150 111 79 3
street v 3 93 113 2
street v 50 188 18 2
street v 111 188 18 2
main v 176 188 18 3
street v 186 15 33 2
street v 226 31 17 2
street v 274 31 17 2
street v 319 31 33 2
street v 252 46 18 2
street v 275 62 17 2
street v 306 62 17 2
street v 237 77 20 2
street v 288 77 20 2
street v 320 77 35 2
street v 251 93 19 2
street v 202 46 82 2
street v 232 110 18 2
street v 270 110 18 2
street v 300 110 18 2
street v 333 110 18 2
street v 253 126 17 2
street v 287 126 33 2
street v 181 126 48 2
street v 212 157 17 2
street v 261 157 17 2
street v 323 157 17 2
street v 199 172 18 2
street v 233 172 18 2
street v 359 15 190 2
street v 285 172 33 2
street v 212 188 17 2

# neighbourhoods: name | district letter | x y w h, then what stands in it
place Station Road | N | 0 85 14 8
rail 0 85 s 14x2
station 3 87 s
place Hill | m | 9 4 14 11
hill 9 4 s
place Hill 2 | m | 27 3 14 11
hill 27 3 s
place Padi Fields | A | 50 3 14 11
padi 50 3 s 14x6
kampung 50 11 s
kampung 55 10 s
kampung 61 11 s
place Hill 3 | m | 68 4 14 11
hill 68 4 s
place Hill 4 | m | 91 4 14 11
hill 91 4 s
place Worship Row | J | 109 3 19 10
masjid 109 3 s
tokong 117 3 s
kuil 117 9 s
gereja 123 6 s
place Wood | f | 7 19 14 11
forest 7 19 s
place Kampung | K | 23 19 14 10
kampung 23 20 s
kampung 28 19 s
kampung 34 20 s
kampung 24 26 s
kampung 29 25 s
kampung 34 26 s
place Padi Fields 2 | A | 39 19 15 11
padi 39 24 s 15x6
kampung 39 19 s
kampung 45 20 s
kampung 51 19 s
place Kampung 2 | K | 56 19 13 11
kampung 56 19 s
kampung 61 19 s
kampung 66 20 s
kampung 56 26 e
kampung 61 27 s
kampung 66 26 s
place Kampung 3 | K | 71 19 13 11
kampung 71 19 s
kampung 76 19 s
kampung 81 20 s
kampung 71 26 e
kampung 76 27 s
kampung 81 26 s
place School and Clinic | Q | 89 22 13 8
hospital 89 22 s
school 97 22 s
place Lake | k | 103 19 14 11
lake 103 19 s
place Taman | T | 118 19 13 10
terrace 118 19 s
terrace 119 23 s
terrace 118 27 s
place Padi Fields 3 | A | 7 36 18 10
padi 12 36 s 13x6
kampung 7 36 s
kampung 7 41 s
kampung 16 43 s
place Kampung 4 | K | 27 39 19 7
kampung 27 39 s
kampung 32 40 s
kampung 37 39 s
kampung 42 40 s
kampung 29 43 s
kampung 39 43 s
place Kampung 5 | K | 48 36 14 10
kampung 48 37 s
kampung 53 36 s
kampung 59 37 s
kampung 49 43 s
kampung 54 42 s
kampung 59 43 s
place Lake 2 | k | 69 34 14 11
lake 69 34 s
place Park | P | 85 35 14 11
park 85 35 s
gym 94 37 s
place Lake 3 | k | 121 34 14 11
lake 121 34 s
place Lake 4 | k | 137 35 14 11
lake 137 35 s
place Wood 2 | f | 7 50 14 11
forest 7 50 s
place Wood 3 | f | 22 50 14 11
forest 22 50 s
place Taman 2 | T | 57 50 12 11
terrace 57 50 s
terrace 57 55 s
terrace 57 59 s
place Kampung 6 | K | 70 50 17 9
kampung 70 50 e
kampung 70 55 s
kampung 76 51 s
kampung 77 56 s
kampung 83 50 s
kampung 83 55 e
place Park 2 | P | 93 50 14 11
gym 93 54 s
park 99 50 s
place Lake 5 | k | 110 50 14 11
lake 110 50 s
place Food Court | D | 133 50 13 10
mamak 133 50 s
hawker 139 50 s
mamak 135 56 s
place Lake 6 | k | 149 50 14 11
lake 149 50 s
place School and Clinic 2 | Q | 7 69 13 8
hospital 7 69 s
school 15 69 s
place Taman 3 | T | 22 65 12 11
terrace 22 65 s
terrace 22 70 s
terrace 22 74 s
place Shophouses | S | 36 67 12 10
shoplot 36 67 s
shoplot 40 67 s
shoplot 44 67 s
shoplot 36 74 s
shoplot 40 74 s
shoplot 44 74 s
place Taman 4 | T | 49 65 12 11
terrace 49 65 s
terrace 49 70 s
terrace 49 74 s
place Shophouses 2 | S | 62 67 12 10
shoplot 62 67 s
shoplot 66 67 s
shoplot 70 67 s
shoplot 62 74 s
shoplot 66 74 s
shoplot 70 74 s
place Offices | O | 79 65 13 11
office 79 65 s
bank 85 65 s
bursa 85 71 s
place Dining Corner | Y | 94 67 12 10
finedine 94 67 s
spa 94 73 s
lounge 102 67 s
place Shophouses 3 | S | 108 65 12 10
shoplot 108 65 s
shoplot 112 65 s
shoplot 116 65 s
shoplot 108 72 s
shoplot 112 72 s
shoplot 116 72 s
place Food Court 2 | D | 122 66 12 11
hawker 122 66 s
mamak 122 73 s
mamak 130 67 e
place Park 3 | P | 136 65 14 11
park 136 65 s
gym 145 67 s
place Tech Corner | H | 152 67 13 10
techhub 152 67 s
shoplot 157 67 s
shoplot 161 67 s
shoplot 157 74 s
shoplot 161 74 s
place Worship Row 2 | J | 21 83 19 9
tokong 21 83 s
gereja 21 89 s
masjid 27 83 s
kuil 35 86 s
place Taman 5 | T | 43 81 13 10
terrace 43 81 s
terrace 44 85 s
terrace 43 89 s
place Flats | F | 78 81 9 11
flat 78 81 s*
flat 78 87 s*
place Taman 6 | T | 88 81 12 11
terrace 88 81 s
terrace 88 86 s
terrace 88 90 s
place Park 4 | P | 101 81 14 11
gym 101 85 s
park 107 81 s
place Padang | g | 116 83 20 9
townhall 116 83 s
padang 125 83 s 11x9
place Shophouses 4 | S | 137 81 12 10
shoplot 137 81 s
shoplot 141 81 s
shoplot 145 81 s
shoplot 137 88 s
shoplot 141 88 s
shoplot 145 88 s
place Offices 2 | O | 150 82 15 10
office 150 82 s*
office 150 88 s*
bank 161 85 s
place Wood 4 | f | 23 98 14 11
forest 23 98 s
place Park 5 | P | 42 98 14 11
park 42 98 s
gym 51 100 s
place Taman 7 | T | 58 99 12 11
terrace 58 99 s
terrace 58 104 s
terrace 58 108 s
place Food Court 3 | D | 71 98 12 11
hawker 71 98 s
mamak 71 105 s
mamak 79 99 e
place Flats 2 | F | 84 100 12 10
flat 84 101 s
flat 91 100 s
place Shophouses 5 | S | 97 98 12 10
shoplot 97 98 s
shoplot 101 98 s
shoplot 105 98 s
shoplot 97 105 s
shoplot 101 105 s
shoplot 105 105 s
place Mall | M | 114 101 11 9
mall 114 101 s
shoplot 121 101 s
shoplot 121 107 s
place Taman 8 | T | 127 98 12 11
terrace 127 98 s
terrace 127 103 s
terrace 127 107 s
place Flats 3 | F | 141 99 9 11
flat 141 99 s*
flat 141 105 s*
place Tech Corner 2 | H | 151 98 14 10
techhub 161 98 s
shoplot 151 99 s
shoplot 156 99 s
shoplot 151 105 s
shoplot 155 105 s
place Works | W | 7 116 14 9
construction 7 121 s
workshop 7 116 s
warehouse 15 116 s
place Gateway Square | G | 23 117 13 8
depot 23 119 s
memorial 30 117 s
place Works 2 | W | 41 114 14 9
construction 41 114 s
workshop 49 119 s
warehouse 41 119 s
place Factory | I | 56 117 12 8
factory 56 117 s
place Factory 2 | I | 69 114 14 10
factory 70 115 s
place Taman 9 | T | 87 115 13 10
terrace 87 115 s
terrace 88 119 s
terrace 87 123 s
place Flats 4 | F | 101 114 9 11
flat 101 114 s*
flat 101 120 s*
place Shophouses 6 | S | 111 115 12 10
shoplot 111 115 s
shoplot 115 115 s
shoplot 119 115 s
shoplot 111 122 s
shoplot 115 122 s
shoplot 119 122 s
place Taman 10 | T | 124 114 12 11
terrace 124 114 s
terrace 124 119 s
terrace 124 123 s
place Shophouses 7 | S | 137 115 12 10
shoplot 137 115 s
shoplot 141 115 s
shoplot 145 115 s
shoplot 137 122 s
shoplot 141 122 s
shoplot 145 122 s
place Factory 3 | I | 7 133 12 8
factory 7 133 s
place Factory 4 | I | 21 129 14 10
factory 22 130 s
place Works 3 | W | 36 132 14 9
construction 36 137 s
workshop 36 132 s
warehouse 44 132 s
place Works 4 | W | 55 132 14 9
construction 55 132 s
workshop 63 137 s
warehouse 55 137 s
place School and Clinic 3 | Q | 70 132 13 9
school 70 133 s
hospital 76 132 s
place Flats 5 | F | 87 130 9 11
flat 87 130 s*
flat 87 136 s*
place Food Court 4 | D | 115 129 13 10
mamak 115 129 s
hawker 121 129 s
mamak 117 135 s
place Shophouses 8 | S | 129 133 20 8
shoplot 129 138 s
shoplot 133 138 s
shoplot 137 138 s
shoplot 141 138 s
shoplot 145 138 s
shoplot 137 133 s
place Works 5 | W | 7 147 14 9
construction 7 152 s
workshop 7 147 s
warehouse 15 147 s
place Works 6 | W | 22 145 14 9
construction 22 145 s
workshop 30 150 s
warehouse 22 150 s
place Factory 5 | I | 41 148 12 8
factory 41 148 s
place Factory 6 | I | 54 146 14 10
factory 55 147 s
place Taman 11 | T | 88 146 16 10
terrace 88 146 s
terrace 92 150 s
terrace 89 154 s
place Food Court 5 | D | 106 145 14 9
hawker 106 149 s
mamak 114 145 s
mamak 115 150 s
place Flats 6 | F | 122 146 12 10
flat 122 147 s
flat 129 146 s
place Park 6 | P | 135 145 14 11
gym 135 149 s
park 141 145 s
place School and Clinic 4 | Q | 7 164 13 8
hospital 7 164 s
school 15 164 s
place Works 7 | W | 22 163 14 9
construction 22 168 s
workshop 22 163 s
warehouse 30 163 s
place Works 8 | W | 37 163 14 9
construction 37 163 s
workshop 45 168 s
warehouse 37 168 s
place Flats 7 | F | 52 163 15 9
flat 52 163 e*
flat 58 166 s*
place Justice Quarter | j | 68 161 15 11
police 68 161 s
jail 73 161 s
court 77 161 s
prison 68 166 s
rehab 79 166 s
place Flats 8 | F | 88 160 9 11
flat 88 160 s*
flat 88 166 s*
place Worship Row 3 | J | 99 163 25 9
tokong 99 168 s
masjid 105 163 s
kuil 113 168 s
gereja 119 169 s
place Taman 12 | T | 126 160 12 11
terrace 126 160 s
terrace 126 165 s
terrace 126 169 s
place Flats 9 | F | 140 161 9 11
flat 140 161 s*
flat 140 167 s*
place Kampung 7 | K | 8 176 13 11
kampung 8 176 s
kampung 13 176 s
kampung 18 177 s
kampung 8 183 e
kampung 13 184 s
kampung 18 183 s
place Padi Fields 4 | A | 23 176 14 11
padi 23 176 s 14x6
kampung 23 184 s
kampung 28 183 s
kampung 34 184 s
place Justice Quarter 2 | j | 39 176 15 11
prison 45 176 s
rehab 39 176 s
police 39 183 s
jail 44 183 s
court 48 183 s
place Kampung 8 | K | 56 180 19 7
kampung 56 180 s
kampung 61 181 s
kampung 66 180 s
kampung 71 181 s
kampung 58 184 s
kampung 68 184 s
place Kampung 9 | K | 77 177 14 10
kampung 77 178 s
kampung 82 177 s
kampung 88 178 s
kampung 78 184 s
kampung 83 183 s
kampung 88 184 s
place Welfare Home | R | 93 176 13 9
welfare 93 177 s
flat 101 176 s
place Welfare Home 2 | R | 108 178 10 9
flat 108 182 s*
welfare 110 178 s
place Food Court 6 | D | 136 176 12 11
hawker 136 176 s
mamak 136 183 s
mamak 144 177 e
place Padi Fields 5 | A | 10 192 15 11
padi 10 197 s 15x6
kampung 10 192 s
kampung 16 193 s
kampung 22 192 s
place Kampung 10 | K | 29 194 17 9
kampung 29 194 e
kampung 29 199 s
kampung 35 195 s
kampung 36 200 s
kampung 42 194 s
kampung 42 199 e
place Padi Fields 6 | A | 56 191 18 10
padi 61 191 s 13x6
kampung 56 191 s
kampung 56 196 s
kampung 65 198 s
place Kampung 11 | K | 95 191 13 11
kampung 95 191 s
kampung 100 191 s
kampung 105 192 s
kampung 95 198 e
kampung 100 199 s
kampung 105 198 s
place Worship Row 4 | J | 117 193 19 10
masjid 117 193 s
tokong 125 193 s
kuil 125 199 s
gereja 131 196 s
place School and Clinic 5 | Q | 140 194 16 9
school 140 195 s*
hospital 149 194 s
place Lake 7 | k | 159 192 14 11
lake 159 192 s
place Park 7 | P | 180 3 14 11
park 180 3 s
gym 189 5 s
place Padi Fields 7 | A | 196 3 14 11
padi 196 3 s 14x6
kampung 196 11 s
kampung 201 10 s
kampung 207 11 s
place Kampung 12 | K | 217 7 19 7
kampung 217 7 s
kampung 222 8 s
kampung 227 7 s
kampung 232 8 s
kampung 219 11 s
kampung 229 11 s
place Padi Fields 8 | A | 238 3 15 11
padi 238 8 s 15x6
kampung 238 3 s
kampung 244 4 s
kampung 250 3 s
place Hill 5 | m | 259 3 14 11
hill 259 3 s
place Hill 6 | m | 275 3 14 11
hill 275 3 s
place Hill 7 | m | 291 3 14 11
hill 291 3 s
place Hill 8 | m | 311 3 14 11
hill 311 3 s
place Hill 9 | m | 327 3 14 11
hill 327 3 s
place Hill 10 | m | 343 3 14 11
hill 343 3 s
place Park 8 | P | 190 19 14 11
gym 190 23 s
park 196 19 s
place School and Clinic 6 | Q | 206 21 13 9
school 206 22 s
hospital 212 21 s
place Mall 2 | M | 221 20 9 10
mall 221 20 s*
shoplot 221 27 s
shoplot 225 27 s
place Kampung 13 | K | 248 20 14 10
kampung 248 21 s
kampung 253 20 s
kampung 259 21 s
kampung 249 27 s
kampung 254 26 s
kampung 259 27 s
place School and Clinic 7 | Q | 264 22 13 8
hospital 264 22 s
school 272 22 s
place Kampung 14 | K | 279 19 13 11
kampung 279 19 s
kampung 284 19 s
kampung 289 20 s
kampung 279 26 e
kampung 284 27 s
kampung 289 26 s
place Taman 13 | T | 294 18 12 11
terrace 294 18 s
terrace 294 23 s
terrace 294 27 s
place Kampung 15 | K | 308 19 13 11
kampung 308 19 s
kampung 313 19 s
kampung 318 20 s
kampung 308 26 e
kampung 313 27 s
kampung 318 26 s
place Padi Fields 9 | A | 323 18 18 10
padi 328 18 s 13x6
kampung 323 18 s
kampung 323 23 s
kampung 332 25 s
place Hill 11 | m | 343 19 14 11
hill 343 19 s
place Worship Row 5 | J | 206 34 19 9
tokong 206 34 s
gereja 206 40 s
masjid 212 34 s
kuil 220 37 s
place Park 9 | P | 230 34 14 11
park 230 34 s
gym 239 36 s
place Taman 14 | T | 246 34 12 11
terrace 246 34 s
terrace 246 39 s
terrace 246 43 s
place Padi Fields 10 | A | 259 34 14 11
padi 259 34 s 14x6
kampung 259 42 s
kampung 264 41 s
kampung 270 42 s
place Bungalow Hill | B | 278 35 13 10
bungalow 278 35 s
bungalow 285 36 s
bungalow 279 41 s
bungalow 286 41 s
place Worship Row 6 | J | 293 34 25 9
tokong 293 39 s
masjid 299 34 s
kuil 307 39 s
gereja 313 40 s
place Kampung 16 | K | 323 38 19 7
kampung 323 38 s
kampung 328 39 s
kampung 333 38 s
kampung 338 39 s
kampung 325 42 s
kampung 335 42 s
place Kampung 17 | K | 344 35 14 10
kampung 344 36 s
kampung 349 35 s
kampung 355 36 s
kampung 345 42 s
kampung 350 41 s
kampung 355 42 s
place Shophouses 9 | S | 207 51 12 10
shoplot 207 51 s
shoplot 211 51 s
shoplot 215 51 s
shoplot 207 58 s
shoplot 211 58 s
shoplot 215 58 s
place Tech Corner 3 | H | 222 49 13 10
techhub 222 49 s
shoplot 227 49 s
shoplot 231 49 s
shoplot 227 56 s
shoplot 231 56 s
place College and Library | E | 237 51 13 10
kolej 237 51 s
library 244 51 s
hall 240 57 s
place Taman 15 | T | 257 49 12 11
terrace 257 49 s
terrace 257 54 s
terrace 257 58 s
place Bungalow Hill 2 | B | 287 49 12 11
bungalow 287 49 e
bungalow 293 49 s
bungalow 287 56 s
bungalow 294 55 e
place School and Clinic 8 | Q | 301 52 16 9
school 301 53 s*
hospital 310 52 s
place Bungalow Hill 3 | B | 323 52 19 9
bungalow 323 52 s
bungalow 330 52 s
bungalow 337 53 s
bungalow 327 57 s
place Golf Club | Z | 344 49 14 11
golf 344 49 s
place Flats 10 | F | 206 66 12 10
flat 206 67 s
flat 213 66 s
place Food Court 7 | D | 219 65 13 10
mamak 219 65 s
hawker 225 65 s
mamak 221 71 s
place Taman 16 | T | 233 66 13 10
terrace 233 66 s
terrace 234 70 s
terrace 233 74 s
place Condos | C | 247 65 13 10
condo 247 65 s
condo 252 66 s
condo 257 65 s
place College and Library 2 | E | 261 66 13 10
hall 261 66 s
library 261 71 s
kolej 268 69 s
place Taman 17 | T | 279 65 12 11
terrace 279 65 s
terrace 279 70 s
terrace 279 74 s
place Bungalow Hill 4 | B | 292 66 13 10
bungalow 292 66 s
bungalow 299 67 s
bungalow 293 72 s
bungalow 300 72 s
place Taman 18 | T | 311 66 16 10
terrace 311 66 s
terrace 315 70 s
terrace 312 74 s
place Bungalow Hill 5 | B | 329 65 12 11
bungalow 329 65 e
bungalow 335 65 s
bungalow 329 72 s
bungalow 336 71 e
place Shophouses 10 | S | 206 82 16 10
shoplot 206 89 s
shoplot 210 89 s
shoplot 214 89 s
shoplot 218 89 s
shoplot 208 83 s
shoplot 215 83 s
place College and Library 3 | E | 223 80 13 10
kolej 223 80 s
library 230 80 s
hall 226 86 s
place Night Out | V | 241 80 13 11
cinema 241 80 s
karaoke 248 80 s
bowling 241 87 s
futsal 248 86 s
place Offices 3 | O | 255 81 16 11
office 255 81 s
office 261 82 s
bank 267 86 s
place Shophouses 11 | S | 272 80 15 11
shoplot 284 80 e
shoplot 284 84 e
shoplot 272 88 s
shoplot 276 88 s
shoplot 280 88 s
shoplot 276 81 s
place Night Out 2 | V | 291 81 13 11
futsal 291 81 s
bowling 298 82 s
cinema 298 87 s
karaoke 291 88 s
place Park 10 | P | 305 80 14 11
gym 305 84 s
park 311 80 s
place Condos 2 | C | 324 80 9 11
condo 324 80 s*
condo 324 84 s*
condo 324 88 s*
place Flats 11 | F | 334 81 9 11
flat 334 81 s*
flat 334 87 s*
place Condos 3 | C | 344 80 14 10
condo 344 80 e*
condo 349 81 e*
condo 354 80 e*
place Dining Corner 2 | Y | 205 99 11 10
lounge 205 99 s
finedine 210 99 s
spa 210 105 s
place School and Clinic 9 | Q | 217 98 13 9
school 217 99 s
hospital 223 98 s
place Worship Row 7 | J | 231 99 19 10
masjid 231 99 s
tokong 239 99 s
kuil 239 105 s
gereja 245 102 s
place Condos 4 | C | 254 98 14 9
condo 254 98 s
condo 259 98 s*
condo 259 103 s*
place Flats 12 | F | 269 98 9 11
flat 269 98 s*
flat 269 104 s*
place Taman 19 | T | 279 98 12 11
terrace 279 98 s
terrace 279 103 s
terrace 279 107 s
place College and Library 4 | E | 292 99 13 10
hall 292 99 s
library 292 104 s
kolej 299 102 s
place Condos 5 | C | 306 98 13 10
condo 306 98 s
condo 311 99 s
condo 316 98 s
place Taman 20 | T | 325 99 13 10
terrace 325 99 s
terrace 326 103 s
terrace 325 107 s
place Kampung 18 | K | 340 98 17 9
kampung 340 98 e
kampung 340 103 s
kampung 346 99 s
kampung 347 104 s
kampung 353 98 s
kampung 353 103 e
place Mall 3 | M | 205 116 11 9
mall 205 116 s
shoplot 212 116 s
shoplot 212 122 s
place Food Court 8 | D | 217 116 14 9
hawker 217 120 s
mamak 225 116 s
mamak 226 121 s
place Mall 4 | M | 235 113 9 10
mall 235 113 s*
shoplot 235 120 s
shoplot 239 120 s
place Flats 13 | F | 245 114 9 11
flat 245 114 s*
flat 245 120 s*
place Park 11 | P | 255 113 14 11
park 255 113 s
gym 264 115 s
place Shophouses 12 | S | 274 115 12 10
shoplot 274 115 s
shoplot 278 115 s
shoplot 282 115 s
shoplot 274 122 s
shoplot 278 122 s
shoplot 282 122 s
place Taman 21 | T | 287 113 12 11
terrace 287 113 s
terrace 287 118 s
terrace 287 122 s
place Night Out 3 | V | 319 114 13 11
cinema 319 114 s
karaoke 326 114 s
bowling 319 121 s
futsal 326 120 s
place Condos 6 | C | 336 114 9 11
condo 336 114 s*
condo 336 118 s*
condo 336 122 s*
place Taman 22 | T | 346 113 12 11
terrace 346 113 s
terrace 346 118 s
terrace 346 122 s
place Night Out 4 | V | 184 129 13 11
cinema 184 129 s
karaoke 191 129 s
bowling 184 136 s
futsal 191 135 s
place Shophouses 13 | S | 198 129 12 10
shoplot 198 129 s
shoplot 202 129 s
shoplot 206 129 s
shoplot 198 136 s
shoplot 202 136 s
shoplot 206 136 s
place Night Out 5 | V | 211 129 13 11
futsal 211 129 s
bowling 218 130 s
cinema 218 135 s
karaoke 211 136 s
place Condos 7 | C | 225 129 14 10
condo 225 129 e*
condo 230 130 e*
condo 235 129 e*
place Food Court 9 | D | 240 129 12 11
hawker 240 129 s
mamak 240 136 s
mamak 248 130 e
place Taman 23 | T | 257 129 16 10
terrace 257 129 s
terrace 261 133 s
terrace 258 137 s
place Flats 14 | F | 274 130 12 10
flat 274 131 s
flat 281 130 s
place Condos 8 | C | 292 131 14 9
condo 292 131 s
condo 297 131 s*
condo 297 136 s*
place Kampung 19 | K | 326 129 13 11
kampung 326 129 s
kampung 331 129 s
kampung 336 130 s
kampung 326 136 e
kampung 331 137 s
kampung 336 136 s
place Wood 5 | f | 342 129 14 11
forest 342 129 s
place Flats 15 | F | 185 145 9 11
flat 185 145 s*
flat 185 151 s*
place Shophouses 14 | S | 196 144 12 10
shoplot 196 144 s
shoplot 200 144 s
shoplot 204 144 s
shoplot 196 151 s
shoplot 200 151 s
shoplot 204 151 s
place Food Court 10 | D | 210 146 13 10
mamak 210 146 s
hawker 216 146 s
mamak 212 152 s
place Flats 16 | F | 225 144 9 11
flat 225 144 s*
flat 225 150 s*
place Night Out 6 | V | 235 145 13 11
cinema 235 145 s
karaoke 242 145 s
bowling 235 152 s
futsal 242 151 s
place Campus | U | 249 147 13 9
university 249 147 s
place Condos 9 | C | 263 146 13 10
condo 263 146 s
condo 268 147 s
condo 273 146 s
place Flats 17 | F | 277 144 9 11
flat 277 144 s*
flat 277 150 s*
place Campus 2 | U | 291 144 15 10
university 292 145 s
place Kampung 20 | K | 308 145 13 11
kampung 308 145 s
kampung 313 145 s
kampung 318 146 s
kampung 308 152 e
kampung 313 153 s
kampung 318 152 s
place School and Clinic 10 | Q | 323 148 13 8
hospital 323 148 s
school 331 148 s
place Worship Row 8 | J | 338 147 19 9
tokong 338 147 s
gereja 338 153 s
masjid 344 147 s
kuil 352 150 s
place Night Out 7 | V | 185 160 13 11
cinema 185 160 s
karaoke 192 160 s
bowling 185 167 s
futsal 192 166 s
place Flats 18 | F | 199 160 12 10
flat 199 161 s
flat 206 160 s
place Lake 8 | k | 216 160 14 11
lake 216 160 s
place Lake 9 | k | 246 160 14 11
lake 246 160 s
place School and Clinic 11 | Q | 265 162 16 9
school 265 163 s*
hospital 274 162 s
place Condos 10 | C | 282 160 9 11
condo 282 160 s*
condo 282 164 s*
condo 282 168 s*
place Flats 19 | F | 292 162 15 9
flat 292 162 e*
flat 298 165 s*
place Lake 10 | k | 308 160 14 11
lake 308 160 s
place Padi Fields 11 | A | 327 160 15 11
padi 327 165 s 15x6
kampung 327 160 s
kampung 333 161 s
kampung 339 160 s
place Wood 6 | f | 344 160 14 11
forest 344 160 s
place Lake 11 | k | 203 176 14 11
lake 203 176 s
place Kampung 21 | K | 218 175 14 10
kampung 218 176 s
kampung 223 175 s
kampung 229 176 s
kampung 219 182 s
kampung 224 181 s
kampung 229 182 s
place Lake 12 | k | 237 175 14 11
lake 237 175 s
place Kampung 22 | K | 253 178 17 9
kampung 253 178 e
kampung 253 183 s
kampung 259 179 s
kampung 260 184 s
kampung 266 178 s
kampung 266 183 e
place Kampung 23 | K | 271 175 13 11
kampung 271 175 s
kampung 276 175 s
kampung 281 176 s
kampung 271 182 e
kampung 276 183 s
kampung 281 182 s
place Kampung 24 | K | 305 180 19 7
kampung 305 180 s
kampung 310 181 s
kampung 315 180 s
kampung 320 181 s
kampung 307 184 s
kampung 317 184 s
place Padi Fields 12 | A | 325 177 18 10
padi 330 177 s 13x6
kampung 325 177 s
kampung 325 182 s
kampung 334 184 s
place Wood 7 | f | 344 175 14 11
forest 344 175 s
place School and Clinic 12 | Q | 244 191 13 9
school 244 192 s
hospital 250 191 s
place Padi Fields 13 | A | 264 191 14 11
padi 264 191 s 14x6
kampung 264 199 s
kampung 269 198 s
kampung 275 199 s
place Worship Row 9 | J | 292 191 25 9
tokong 292 196 s
masjid 298 191 s
kuil 306 196 s
gereja 312 197 s
place Padi Fields 14 | A | 322 191 15 11
padi 322 196 s 15x6
kampung 322 191 s
kampung 328 192 s
kampung 334 191 s
place Wood 8 | f | 341 191 14 11
forest 341 191 s

# plots the town grows on, in the order they are built
grow 97 129 palm
grow 190 34 scrub
grow 164 3 forest
grow 120 176 palm
grow 105 35 scrub
grow 59 81 forest
grow 231 160 palm
grow 69 145 scrub
grow 7 99 forest
grow 232 18 palm
grow 222 191 scrub
grow 304 113 forest
grow 271 50 palm
grow 41 50 scrub
grow 78 192 forest
grow 309 129 palm
grow 289 176 scrub
grow 343 65 forest

# trees
palm 149.4 5.4
bush 137.4 6.4
bush 151.4 9.4
palm 141.4 11.4
palm 155.4 14.4
bush 144.4 15.4
bush 159.4 18.4
palm 148.4 20.4
palm 163.4 23.4
bush 152.4 24.4
bush 166.4 27.4
palm 156.4 29.4
bush 174.4 36.4
palm 164.4 38.4
palm 178.4 41.4
bush 167.4 42.4
bush 181.4 45.4
palm 171.4 47.4
palm 186.4 50.4
bush 174.4 51.4
bush 189.4 54.4
palm 179.4 56.4
palm 193.4 59.4
bush 182.4 60.4
palm 186.4 65.4
palm 199.4 68.4
bush 188.4 69.4
palm 189.4 74.4
bush 190.4 78.4
palm 189.4 83.4
bush 188.4 87.4
bush 199.4 90.4
bush 195.4 99.4
palm 182.4 101.4
palm 192.4 104.4
bush 180.4 105.4
bush 190.4 108.4
palm 177.4 110.4
palm 187.4 113.4
bush 175.4 114.4
bush 186.4 117.4
palm 172.4 119.4
palm 183.4 122.4
bush 170.4 123.4
palm 176.4 131.4
bush 163.4 132.4
bush 173.4 135.4
palm 159.4 137.4
palm 169.4 140.4
bush 157.4 141.4
bush 167.4 144.4
palm 165.4 149.4
bush 165.4 153.4
bush 168.4 162.4
palm 157.4 164.4
palm 171.4 167.4
bush 160.4 168.4
bush 175.4 171.4
palm 164.4 173.4
palm 180.4 176.4
bush 169.4 177.4
bush 184.4 180.4
palm 175.4 182.4
palm 190.4 185.4
bush 179.4 186.4
bush 195.4 189.4
palm 185.4 191.4
palm 200.4 194.4
bush 189.4 195.4
bush 204.4 198.4
palm 194.4 200.4
palm 209.4 203.4
bush 198.4 204.4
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
rain 361.3 1.4
rain 3.5 4.5
rain 24.5 4.5
rain 43.5 4.5
rain 83.5 4.5
rain 123.5 4.5
palm 131.4 4.5
palm 152.4 4.5
rain 159.3 4.3
palm 211.4 4.5
rain 219.3 4.3
rain 223.5 4.5
palm 231.4 4.5
rain 359.3 4.3
rain 1.5 7.5
rain 5.3 7.3
rain 25.3 7.3
rain 42.5 7.5
rain 45.3 7.3
rain 65.3 7.3
rain 85.3 7.3
rain 106.3 7.3
palm 133.4 7.5
palm 154.4 7.5
rain 161.5 7.5
palm 213.4 7.5
palm 254.4 7.5
rain 306.3 7.3
rain 361.5 7.5
rain 3.3 10.4
rain 24.3 10.4
rain 43.3 10.4
palm 59.4 10.5
rain 83.3 10.4
rain 123.3 11.4
rain 135.5 10.6
rain 155.5 10.6
palm 159.4 10.5
rain 215.5 10.6
rain 236.5 10.6
rain 255.5 10.6
palm 359.4 10.5
palm 136.4 16.4
rain 139.5 16.6
rain 171.3 16.4
palm 175.4 16.4
rain 179.5 16.6
palm 1.4 19.4
rain 49.3 19.4
rain 89.3 19.4
rain 93.5 19.6
palm 101.4 19.4
palm 141.4 19.4
palm 162.4 19.4
rain 169.3 19.4
rain 173.5 19.6
palm 181.4 19.4
rain 189.3 19.4
rain 193.5 19.6
rain 209.3 19.4
rain 213.5 19.6
rain 249.3 19.4
palm 261.4 19.4
rain 269.3 19.4
rain 273.5 19.6
palm 362.4 19.4
rain 32.5 22.6
palm 43.4 22.4
palm 64.4 23.4
rain 136.3 22.4
palm 143.4 22.4
rain 171.5 22.6
rain 175.3 22.4
palm 183.4 22.4
rain 311.5 23.6
rain 316.3 23.4
rain 145.5 25.6
palm 149.4 25.4
palm 169.4 25.4
rain 173.3 25.4
rain 285.5 25.6
palm 329.4 25.4
rain 1.3 31.4
rain 362.3 31.4
palm 11.4 34.4
rain 19.3 34.3
rain 23.5 34.5
palm 31.4 34.4
rain 39.3 34.3
rain 43.5 34.5
palm 51.4 34.4
rain 59.3 34.3
rain 99.3 34.3
rain 159.3 34.3
rain 179.3 34.3
rain 183.5 34.5
rain 220.3 34.3
rain 223.5 34.5
rain 239.3 34.3
rain 243.5 34.5
rain 284.5 34.5
palm 291.4 34.4
palm 311.4 34.4
rain 323.5 34.5
palm 331.4 34.4
rain 339.3 34.3
rain 343.5 34.5
rain 1.5 37.5
rain 26.3 37.3
palm 33.4 37.4
rain 41.5 37.5
rain 45.3 37.3
rain 161.5 37.5
rain 181.5 37.5
rain 245.3 37.3
palm 254.4 37.4
palm 293.4 37.4
palm 313.4 37.4
rain 341.5 37.5
palm 353.4 37.4
rain 362.5 37.5
rain 56.5 40.5
palm 159.4 40.4
rain 163.3 41.3
rain 183.3 40.3
rain 343.3 41.3
palm 1.4 49.4
palm 81.4 50.4
rain 93.5 50.5
rain 130.3 50.3
rain 170.3 50.3
rain 189.3 49.3
rain 193.5 49.5
rain 209.3 49.3
rain 213.5 49.5
palm 241.4 49.4
rain 249.3 49.3
palm 301.4 49.4
rain 309.3 49.3
rain 313.5 49.5
palm 322.4 49.4
rain 329.3 49.3
rain 333.5 49.5
palm 341.4 49.4
palm 362.4 49.4
rain 56.3 53.3
rain 91.5 53.5
rain 96.3 52.3
rain 131.5 53.5
palm 164.4 52.4
rain 171.5 53.5
rain 192.5 52.5
rain 195.3 52.3
rain 235.3 53.3
rain 255.3 52.3
rain 74.3 55.3
rain 125.5 55.5
palm 130.4 56.4
rain 133.3 56.3
rain 145.5 56.5
palm 170.4 56.4
rain 174.3 55.3
rain 193.3 55.3
rain 205.5 55.5
palm 209.4 56.4
rain 213.3 56.3
rain 1.3 61.3
rain 362.3 61.3
palm 11.4 65.5
rain 19.3 65.3
rain 39.3 65.3
rain 43.5 65.5
rain 63.5 65.5
palm 71.4 65.5
palm 91.4 65.5
rain 99.3 65.3
rain 103.5 65.5
palm 131.4 65.5
palm 151.4 65.5
rain 159.3 65.3
rain 163.5 65.5
palm 171.4 65.5
rain 179.3 65.3
rain 183.5 65.5
rain 199.3 65.3
palm 211.4 65.5
palm 271.4 65.5
rain 299.3 65.3
rain 303.5 65.5
rain 324.5 65.5
rain 1.5 67.5
rain 6.3 67.3
palm 14.4 67.5
rain 21.5 68.5
rain 25.3 68.3
palm 33.4 68.5
palm 174.4 67.5
rain 181.5 68.5
rain 185.3 68.3
rain 281.5 68.5
rain 325.3 68.3
rain 341.5 67.5
rain 362.5 67.5
rain 35.5 71.5
rain 115.5 70.5
palm 119.4 70.5
rain 175.5 70.5
palm 179.4 71.5
rain 183.3 71.3
palm 219.4 71.5
rain 91.3 76.3
rain 120.5 76.5
rain 131.3 76.3
rain 171.3 76.3
palm 175.4 76.5
rain 179.5 76.5
palm 1.4 79.5
rain 170.3 79.3
rain 173.5 79.5
palm 181.4 79.5
rain 209.3 80.3
rain 213.5 80.5
palm 221.4 80.5
palm 261.4 80.5
rain 269.3 80.3
rain 273.5 80.5
palm 281.4 80.5
palm 301.4 80.5
rain 309.3 80.3
palm 362.4 79.5
palm 3.4 82.5
rain 11.5 82.5
rain 35.3 82.3
rain 56.3 82.3
palm 103.4 82.5
palm 163.4 82.5
rain 171.5 82.5
rain 175.3 82.3
palm 183.4 82.5
rain 271.5 83.5
rain 145.5 86.5
palm 170.4 85.5
rain 173.3 85.3
rain 185.5 85.5
rain 205.5 85.5
rain 213.3 85.3
rain 274.3 85.3
rain 1.3 91.3
rain 41.3 91.3
rain 161.3 91.3
rain 170.5 91.5
rain 181.3 91.3
palm 185.4 91.5
palm 225.4 91.5
palm 266.4 91.5
palm 285.4 91.5
rain 309.5 91.5
palm 345.4 91.5
rain 349.5 91.5
rain 362.3 91.3
rain 1.5 98.5
palm 53.4 98.5
rain 85.3 98.3
palm 93.4 98.5
palm 113.4 98.5
rain 121.5 98.5
rain 125.3 98.3
palm 173.4 98.5
rain 181.5 98.5
rain 245.3 98.3
rain 301.5 98.5
rain 362.5 98.5
rain 135.5 101.5
palm 139.4 101.5
rain 176.5 100.5
palm 179.4 101.5
palm 199.4 100.5
palm 279.4 101.5
rain 304.3 100.3
rain 323.3 100.3
rain 344.3 101.3
palm 55.4 107.5
rain 79.5 106.5
rain 171.3 106.3
palm 175.4 106.5
palm 195.4 106.5
rain 199.5 106.5
rain 259.5 107.5
rain 351.3 106.3
palm 355.4 107.5
palm 1.4 109.5
palm 81.4 109.5
rain 170.3 109.3
rain 173.5 109.5
rain 193.5 109.5
palm 362.4 109.5
rain 171.5 112.5
rain 191.5 112.5
rain 195.3 112.3
rain 211.5 113.5
rain 215.3 113.3
palm 223.4 113.5
palm 264.4 113.5
rain 275.3 113.3
palm 283.4 113.5
rain 25.5 115.5
palm 29.4 115.5
rain 33.3 115.3
rain 65.5 115.5
rain 154.3 115.3
rain 165.5 115.5
palm 169.4 115.5
palm 190.4 115.5
rain 193.3 115.3
palm 289.4 116.5
rain 346.5 116.5
palm 349.4 116.5
rain 354.3 116.3
rain 1.3 121.3
rain 161.3 121.3
palm 165.4 121.5
palm 186.4 121.5
rain 189.5 121.5
rain 362.3 121.3
rain 23.5 124.5
palm 71.4 124.5
rain 79.3 124.3
rain 159.3 124.3
rain 163.5 124.5
palm 191.4 124.5
rain 199.3 124.3
rain 243.5 124.5
rain 264.5 124.5
rain 1.5 127.5
rain 362.5 127.5
rain 15.5 130.6
palm 19.4 130.5
rain 35.5 130.6
palm 39.4 130.5
rain 43.3 130.4
rain 55.5 130.6
palm 59.4 130.5
rain 63.3 130.4
rain 75.5 130.6
palm 79.4 130.5
rain 135.5 130.6
palm 139.4 130.5
rain 143.3 130.4
rain 155.5 130.6
palm 159.4 130.5
palm 179.4 130.5
rain 324.3 130.4
palm 340.4 130.5
rain 20.5 136.6
palm 115.4 136.5
rain 131.3 136.4
palm 135.4 136.5
palm 155.4 136.5
palm 176.4 136.5
rain 179.5 136.6
rain 251.3 136.4
palm 256.4 136.5
rain 271.3 136.4
rain 340.5 136.6
palm 1.4 139.5
palm 21.4 139.5
rain 30.3 139.4
rain 33.5 139.6
palm 121.4 140.5
rain 154.5 139.6
rain 173.5 139.6
rain 234.5 139.6
rain 249.3 139.4
rain 290.3 139.4
palm 362.4 139.5
rain 172.5 142.6
rain 175.3 142.4
rain 6.5 145.6
palm 9.4 145.5
rain 13.3 145.4
rain 45.5 145.6
palm 49.4 145.5
rain 53.3 145.4
rain 65.5 145.6
rain 105.5 145.6
palm 109.4 145.5
rain 125.5 145.6
rain 154.3 145.4
palm 170.4 145.5
rain 173.3 145.4
palm 249.4 145.5
rain 253.3 145.4
palm 269.4 145.5
palm 290.4 145.5
rain 306.5 145.6
rain 325.5 145.6
palm 329.4 145.5
rain 333.3 145.4
rain 345.5 145.6
palm 349.4 145.5
rain 353.3 145.4
rain 1.3 151.4
rain 89.5 151.6
rain 169.5 151.6
rain 209.5 151.6
rain 221.3 152.4
rain 290.5 151.6
palm 306.4 151.5
rain 362.3 151.4
rain 103.5 154.6
palm 111.4 155.5
rain 119.3 155.4
palm 171.4 154.5
rain 179.3 154.4
rain 219.3 155.4
rain 223.5 155.6
palm 291.4 155.5
rain 300.3 155.4
rain 303.5 155.6
rain 1.5 157.6
rain 362.5 157.6
rain 15.5 160.6
palm 19.4 160.5
rain 23.3 160.4
rain 35.5 160.6
palm 39.4 160.5
rain 43.3 160.4
rain 55.5 160.6
palm 59.4 160.5
rain 63.3 160.4
palm 99.4 160.5
rain 103.3 160.4
rain 115.5 160.6
palm 119.4 160.5
rain 123.3 160.4
rain 155.5 160.6
rain 175.5 160.6
palm 179.4 160.5
rain 264.3 160.4
rain 275.5 160.6
palm 279.4 160.5
rain 295.5 160.6
palm 299.4 160.5
rain 303.3 160.4
rain 99.5 166.6
palm 115.4 166.5
rain 119.5 166.6
palm 155.4 167.5
palm 175.4 166.5
rain 179.5 166.6
palm 1.4 169.5
rain 154.5 170.6
rain 210.3 170.4
rain 269.3 170.4
palm 362.4 169.5
rain 155.3 173.4
rain 6.5 176.6
rain 65.5 176.6
palm 69.4 176.5
rain 73.3 176.4
rain 86.5 176.6
palm 89.4 176.5
palm 109.4 176.5
rain 113.3 176.4
rain 154.3 176.4
rain 165.5 176.6
rain 185.5 175.6
palm 189.4 175.5
rain 193.3 175.4
rain 253.3 175.4
rain 265.5 175.6
palm 269.4 175.5
rain 305.5 175.6
palm 309.4 175.5
rain 313.3 175.4
rain 325.5 175.6
palm 329.4 175.5
rain 333.3 175.4
rain 1.3 181.4
palm 6.4 181.5
rain 9.5 181.6
rain 21.3 181.4
rain 81.3 182.4
palm 85.4 181.5
rain 142.3 182.4
rain 161.3 181.4
palm 165.4 181.5
rain 169.5 181.6
rain 189.5 181.6
rain 362.3 181.4
palm 32.4 184.5
rain 64.5 185.6
palm 92.4 184.5
rain 99.3 184.4
rain 143.5 185.6
rain 159.3 184.4
rain 163.5 184.6
palm 171.4 184.5
rain 264.5 184.6
rain 304.5 185.6
rain 323.5 185.6
palm 331.4 184.5
rain 339.3 184.4
rain 1.5 187.6
rain 362.5 187.6
rain 15.5 191.6
palm 19.4 191.5
rain 35.5 191.6
palm 39.4 191.5
rain 43.3 191.4
rain 75.5 191.6
rain 115.5 191.6
palm 119.4 191.5
rain 123.3 191.4
rain 135.5 191.6
palm 139.4 191.5
rain 143.3 191.4
rain 155.5 191.6
palm 180.4 190.5
palm 199.4 191.5
rain 203.3 191.4
rain 215.5 191.6
palm 219.4 191.5
palm 239.4 191.5
palm 259.4 191.5
palm 279.4 191.5
rain 283.3 191.4
rain 295.5 191.6
rain 315.5 191.6
palm 319.4 191.5
palm 339.4 191.5
rain 356.5 191.6
rain 39.5 196.6
palm 75.4 196.5
palm 95.4 196.5
rain 99.5 196.6
palm 115.4 196.5
rain 180.5 196.6
palm 215.4 196.5
rain 219.5 196.6
rain 239.5 196.6
rain 259.5 196.6
rain 279.5 196.6
rain 319.5 196.6
rain 339.5 196.6
palm 356.4 196.5
palm 1.4 199.5
rain 33.5 199.6
rain 53.5 199.6
palm 61.4 199.5
rain 69.3 199.4
rain 73.5 199.6
rain 93.5 199.6
rain 109.3 199.4
rain 114.5 199.6
rain 174.5 199.6
palm 181.4 199.5
rain 189.3 199.4
rain 209.3 199.4
palm 241.4 199.5
rain 250.3 200.4
palm 261.4 199.5
rain 273.5 199.6
palm 281.4 199.5
rain 289.3 199.4
palm 362.4 199.5
rain 55.3 202.4
palm 63.4 202.5
rain 71.5 202.6
rain 75.3 202.4
rain 95.3 202.4
rain 115.3 202.4
rain 131.5 202.6
rain 135.3 202.4
palm 143.4 202.5
palm 183.4 202.5
rain 191.5 202.6
rain 195.3 203.4
rain 185.5 205.6
palm 189.4 205.5
rain 193.3 206.4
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
`);
