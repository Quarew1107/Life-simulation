// Hand-designed map: Industrial town, bandaraya size (700 to 2,000 founders). Drawn as rows of neighbourhoods in tools/map-plans.py and
// measured by tools/draw-maps.py: change the plan there and run it again, not this file. How to read it: js/data/town-maps.js.
//
// The idea: a town that works. The railway and the main road serve one long belt of factories and works in the south, on both
// banks. A green belt of woods, lakes and playing fields keeps it away from the homes: rows of terraces and workers' flats in the
// north-west, each with its food courts and shops, the old centre by the bridge, and a small hill of bungalows upwind in the
// north-east.
LES.TownMaps.add('industrial', 'bandaraya', `
size 392 209
river 8  0:216 52:235 104:251 157:235 209:259
centre 167 96

# streets: kind, h (east-west) or v (north-south), x, y, length, width
trunk h 0 93 392 4
street h 3 16 210 2
street h 3 31 386 2
street h 3 47 226 2
street h 3 62 386 2
street h 3 78 226 2
street h 3 111 226 2
street h 3 126 386 2
street h 3 142 226 2
street h 3 157 386 2
street h 3 173 226 2
street h 3 188 241 2
street h 3 204 241 2
street h 245 15 144 2
street h 245 46 144 2
street h 262 77 127 2
street h 262 110 127 2
street h 262 141 127 2
street h 262 172 127 2
street h 275 188 114 2
street h 275 203 114 2
street v 154 16 17 2
street v 53 16 33 2
main v 210 16 33 3
street v 140 31 18 2
street v 174 31 18 2
street v 38 47 17 2
street v 75 47 17 2
street v 161 47 17 2
street v 3 16 64 2
street v 138 62 18 2
street v 188 62 18 2
street v 16 78 19 2
street v 70 78 19 2
street v 173 78 19 2
street v 50 93 20 2
street v 34 111 17 2
street v 78 111 17 2
street v 141 111 17 2
street v 188 111 17 2
street v 60 126 18 2
street v 169 142 17 2
street v 47 142 33 2
street v 147 157 18 2
main v 226 47 143 3
street v 187 157 33 2
street v 62 173 17 2
main v 106 16 193 3
street v 3 93 113 2
street v 161 188 18 2
street v 200 188 18 2
main v 241 188 18 3
street v 280 15 18 2
street v 334 15 18 2
street v 245 15 33 2
street v 317 31 17 2
street v 302 46 18 2
street v 330 46 18 2
street v 295 77 20 2
street v 315 93 19 2
street v 298 110 18 2
street v 351 77 82 2
street v 318 141 18 2
street v 262 46 128 2
street v 300 157 17 2
street v 338 157 17 2
street v 313 172 18 2
street v 351 172 18 2
street v 387 15 190 2
street v 275 172 33 2
street v 338 188 17 2

# neighbourhoods: name | district letter | x y w h, then what stands in it
place Station Road | N | 0 85 14 8
rail 0 85 s 14x2
station 3 87 s
place Kampung | K | 7 5 14 10
kampung 7 6 s
kampung 12 5 s
kampung 18 6 s
kampung 8 12 s
kampung 13 11 s
kampung 18 12 s
place Kampung 2 | K | 22 6 17 9
kampung 22 6 e
kampung 22 11 s
kampung 28 7 s
kampung 29 12 s
kampung 35 6 s
kampung 35 11 e
place Padi Fields | A | 44 3 14 11
padi 44 3 s 14x6
kampung 44 11 s
kampung 49 10 s
kampung 55 11 s
place Kampung 3 | K | 59 4 13 11
kampung 59 4 s
kampung 64 4 s
kampung 69 5 s
kampung 59 11 e
kampung 64 12 s
kampung 69 11 s
place Kampung 4 | K | 73 3 13 11
kampung 73 3 s
kampung 78 3 s
kampung 83 4 s
kampung 73 10 e
kampung 78 11 s
kampung 83 10 s
place Taman | T | 91 5 13 10
terrace 91 5 s
terrace 92 9 s
terrace 91 13 s
place Kampung 5 | K | 105 3 14 10
kampung 105 4 s
kampung 110 3 s
kampung 116 4 s
kampung 106 10 s
kampung 111 9 s
kampung 116 10 s
place Kampung 6 | K | 124 6 17 9
kampung 124 6 e
kampung 124 11 s
kampung 130 7 s
kampung 131 12 s
kampung 137 6 s
kampung 137 11 e
place Kampung 7 | K | 157 3 13 11
kampung 157 3 s
kampung 162 3 s
kampung 167 4 s
kampung 157 10 e
kampung 162 11 s
kampung 167 10 s
place Kampung 8 | K | 175 8 19 7
kampung 175 8 s
kampung 180 9 s
kampung 185 8 s
kampung 190 9 s
kampung 177 12 s
kampung 187 12 s
place Hill | m | 195 3 14 11
hill 195 3 s
place Kampung 9 | K | 12 20 14 10
kampung 12 21 s
kampung 17 20 s
kampung 23 21 s
kampung 13 27 s
kampung 18 26 s
kampung 23 27 s
place Padi Fields 2 | A | 32 19 15 11
padi 32 24 s 15x6
kampung 32 19 s
kampung 38 20 s
kampung 44 19 s
place Taman 2 | T | 59 19 12 11
terrace 59 19 s
terrace 59 24 s
terrace 59 28 s
place Shophouses | S | 74 20 12 10
shoplot 74 20 s
shoplot 78 20 s
shoplot 82 20 s
shoplot 74 27 s
shoplot 78 27 s
shoplot 82 27 s
place Park | P | 89 19 14 11
park 89 19 s
gym 98 21 s
place Shophouses 2 | S | 113 20 16 10
shoplot 113 27 s
shoplot 117 27 s
shoplot 121 27 s
shoplot 125 27 s
shoplot 115 21 s
shoplot 122 21 s
place Worship Row | J | 132 19 19 10
masjid 132 19 s
tokong 140 19 s
kuil 140 25 s
gereja 146 22 s
place School and Clinic | Q | 159 22 13 8
hospital 159 22 s
school 167 22 s
place Taman 3 | T | 175 20 16 10
terrace 175 20 s
terrace 179 24 s
terrace 176 28 s
place Food Court | D | 194 19 13 10
mamak 194 19 s
hawker 200 19 s
mamak 196 25 s
place Taman 4 | T | 7 35 12 11
terrace 7 35 s
terrace 7 40 s
terrace 7 44 s
place Shophouses 3 | S | 21 34 15 11
shoplot 33 34 e
shoplot 33 38 e
shoplot 21 42 s
shoplot 25 42 s
shoplot 29 42 s
shoplot 25 35 s
place Taman 5 | T | 38 36 13 10
terrace 38 36 s
terrace 39 40 s
terrace 38 44 s
place Food Court 2 | D | 57 37 14 9
hawker 57 41 s
mamak 65 37 s
mamak 66 42 s
place Shophouses 4 | S | 72 38 20 8
shoplot 72 43 s
shoplot 76 43 s
shoplot 80 43 s
shoplot 84 43 s
shoplot 88 43 s
shoplot 80 38 s
place Taman 6 | T | 93 34 12 11
terrace 93 34 s
terrace 93 39 s
terrace 93 43 s
place Park 2 | P | 125 34 14 11
gym 125 38 s
park 131 34 s
place Taman 7 | T | 143 34 17 12
terrace 143 34 e
terrace 148 35 s
terrace 148 41 s
place Food Court 3 | D | 161 35 12 11
hawker 161 35 s
mamak 161 42 s
mamak 169 36 e
place School and Clinic 2 | Q | 178 37 16 9
school 178 38 s*
hospital 187 37 s
place Park 3 | P | 195 34 14 11
park 195 34 s
gym 204 36 s
place Shophouses 5 | S | 8 51 12 10
shoplot 8 51 s
shoplot 12 51 s
shoplot 16 51 s
shoplot 8 58 s
shoplot 12 58 s
shoplot 16 58 s
place Park 4 | P | 22 50 14 11
gym 22 54 s
park 28 50 s
place Taman 8 | T | 43 50 12 11
terrace 43 50 s
terrace 43 55 s
terrace 43 59 s
place Shophouses 6 | S | 57 51 16 10
shoplot 57 58 s
shoplot 61 58 s
shoplot 65 58 s
shoplot 69 58 s
shoplot 59 52 s
shoplot 66 52 s
place Taman 9 | T | 80 51 13 10
terrace 80 51 s
terrace 81 55 s
terrace 80 59 s
place Flats | F | 95 50 9 11
flat 95 50 s*
flat 95 56 s*
place Taman 10 | T | 112 50 12 11
terrace 112 50 s
terrace 112 55 s
terrace 112 59 s
place Taman 11 | T | 127 51 16 10
terrace 127 51 s
terrace 131 55 s
terrace 128 59 s
place Park 5 | P | 145 50 14 11
park 145 50 s
gym 154 52 s
place Worship Row 2 | J | 187 50 19 9
tokong 187 50 s
gereja 187 56 s
masjid 193 50 s
kuil 201 53 s
place Mall | M | 211 52 11 9
mall 211 52 s
shoplot 218 52 s
shoplot 218 58 s
place Taman 12 | T | 8 66 12 11
terrace 8 66 s
terrace 8 71 s
terrace 8 75 s
place Flats 2 | F | 23 65 12 10
flat 23 66 s
flat 30 65 s
place Shophouses 7 | S | 38 66 15 11
shoplot 50 66 e
shoplot 50 70 e
shoplot 38 74 s
shoplot 42 74 s
shoplot 46 74 s
shoplot 42 67 s
place Food Court 4 | D | 73 67 13 10
mamak 73 67 s
hawker 79 67 s
mamak 75 73 s
place Flats 3 | F | 89 68 15 9
flat 89 68 e*
flat 95 71 s*
place Mall 2 | M | 112 65 9 10
mall 112 65 s*
shoplot 112 72 s
shoplot 116 72 s
place Tech Corner | H | 123 67 13 10
techhub 123 67 s
shoplot 128 67 s
shoplot 132 67 s
shoplot 128 74 s
shoplot 132 74 s
place Food Court 5 | D | 142 68 14 9
hawker 142 72 s
mamak 150 68 s
mamak 151 73 s
place Dining Corner | Y | 158 65 12 10
finedine 158 65 s
spa 158 71 s
lounge 166 65 s
place Tech Corner 2 | H | 172 67 14 10
techhub 182 67 s
shoplot 172 68 s
shoplot 177 68 s
shoplot 172 74 s
shoplot 176 74 s
place Taman 13 | T | 193 65 17 12
terrace 193 65 e
terrace 198 66 s
terrace 198 72 s
place Dining Corner 2 | Y | 213 67 11 10
lounge 213 67 s
finedine 218 67 s
spa 218 73 s
place Taman 14 | T | 20 81 12 11
terrace 20 81 s
terrace 20 86 s
terrace 20 90 s
place Flats 4 | F | 34 86 20 6
flat 34 86 s*
flat 45 87 s*
place Park 6 | P | 55 81 14 11
gym 55 85 s
park 61 81 s
place Taman 15 | T | 74 81 16 10
terrace 74 81 s
terrace 78 85 s
terrace 75 89 s
place Food Court 6 | D | 92 81 12 11
hawker 92 81 s
mamak 92 88 s
mamak 100 82 e
place Offices | O | 111 81 13 11
office 111 81 s
bank 117 81 s
bursa 117 87 s
place Mall 3 | M | 125 81 11 9
mall 125 81 s
shoplot 132 81 s
shoplot 132 87 s
place Shophouses 8 | S | 137 82 12 10
shoplot 137 82 s
shoplot 141 82 s
shoplot 145 82 s
shoplot 137 89 s
shoplot 141 89 s
shoplot 145 89 s
place Mall 4 | M | 150 81 9 10
mall 150 81 s*
shoplot 150 88 s
shoplot 154 88 s
place Shophouses 9 | S | 160 82 12 10
shoplot 160 82 s
shoplot 164 82 s
shoplot 168 82 s
shoplot 160 89 s
shoplot 164 89 s
shoplot 168 89 s
place Park 7 | P | 177 81 14 11
park 177 81 s
gym 186 83 s
place Offices 2 | O | 193 82 15 10
office 193 82 s*
office 193 88 s*
bank 204 85 s
place Shophouses 10 | S | 209 81 16 10
shoplot 209 88 s
shoplot 213 88 s
shoplot 217 88 s
shoplot 221 88 s
shoplot 211 82 s
shoplot 218 82 s
place Flats 5 | F | 9 99 9 11
flat 9 99 s*
flat 9 105 s*
place Worship Row 3 | J | 22 101 25 9
tokong 22 106 s
masjid 28 101 s
kuil 36 106 s
gereja 42 107 s
place School and Clinic 3 | Q | 55 101 13 9
school 55 102 s
hospital 61 101 s
place Shophouses 11 | S | 88 98 15 11
shoplot 100 98 e
shoplot 100 102 e
shoplot 88 106 s
shoplot 92 106 s
shoplot 96 106 s
shoplot 92 99 s
place Food Court 7 | D | 111 99 12 11
hawker 111 99 s
mamak 111 106 s
mamak 119 100 e
place Padang | g | 125 101 20 9
townhall 125 101 s
padang 134 101 s 11x9
place Offices 3 | O | 147 99 16 11
office 147 99 s
office 153 100 s
bank 159 104 s
place Offices 4 | O | 165 98 15 10
office 165 98 s*
office 165 104 s*
bank 176 101 s
place Night Out | V | 182 99 13 11
cinema 182 99 s
karaoke 189 99 s
bowling 182 106 s
futsal 189 105 s
place School and Clinic 4 | Q | 212 102 13 8
hospital 212 102 s
school 220 102 s
place Flats 6 | F | 7 115 12 10
flat 7 116 s
flat 14 115 s
place Gateway Square | G | 20 117 13 8
depot 20 119 s
memorial 27 117 s
place Welfare Home | R | 38 114 13 9
welfare 38 115 s
flat 46 114 s
place Flats 7 | F | 52 116 15 9
flat 52 116 e*
flat 58 119 s*
place Flats 8 | F | 68 114 9 11
flat 68 114 s*
flat 68 120 s*
place Flats 9 | F | 82 114 9 11
flat 82 114 s*
flat 82 120 s*
place Flats 10 | F | 93 114 12 10
flat 93 115 s
flat 100 114 s
place Park 8 | P | 110 114 14 11
gym 110 118 s
park 116 114 s
place Flats 11 | F | 125 116 15 9
flat 125 116 e*
flat 131 119 s*
place Shophouses 12 | S | 144 115 12 10
shoplot 144 115 s
shoplot 148 115 s
shoplot 152 115 s
shoplot 144 122 s
shoplot 148 122 s
shoplot 152 122 s
place Night Out 2 | V | 157 114 13 11
futsal 157 114 s
bowling 164 115 s
cinema 164 120 s
karaoke 157 121 s
place Offices 5 | O | 171 114 16 11
office 171 114 s
office 177 115 s
bank 183 119 s
place Night Out 3 | V | 192 114 13 11
cinema 192 114 s
karaoke 199 114 s
bowling 192 121 s
futsal 199 120 s
place Worship Row 4 | J | 206 115 19 10
masjid 206 115 s
tokong 214 115 s
kuil 214 121 s
gereja 220 118 s
place Welfare Home 2 | R | 28 132 10 9
flat 28 136 s*
welfare 30 132 s
place Food Court 8 | D | 42 132 14 9
hawker 42 136 s
mamak 50 132 s
mamak 51 137 s
place Lake | k | 87 130 14 11
lake 87 130 s
place School and Clinic 5 | Q | 112 132 16 9
school 112 133 s*
hospital 121 132 s
place Shophouses 13 | S | 148 131 12 10
shoplot 148 131 s
shoplot 152 131 s
shoplot 156 131 s
shoplot 148 138 s
shoplot 152 138 s
shoplot 156 138 s
place Food Court 9 | D | 163 129 12 11
hawker 163 129 s
mamak 163 136 s
mamak 171 130 e
place Night Out 4 | V | 178 130 13 11
cinema 178 130 s
karaoke 185 130 s
bowling 178 137 s
futsal 185 136 s
place Night Out 5 | V | 193 129 13 11
futsal 193 129 s
bowling 200 130 s
cinema 200 135 s
karaoke 193 136 s
place Shophouses 14 | S | 208 131 16 10
shoplot 208 138 s
shoplot 212 138 s
shoplot 216 138 s
shoplot 220 138 s
shoplot 210 132 s
shoplot 217 132 s
place Wood | f | 10 145 14 11
forest 10 145 s
place Lake 2 | k | 29 145 14 11
lake 29 145 s
place School and Clinic 6 | Q | 53 145 13 9
school 53 146 s
hospital 59 145 s
place Park 9 | P | 70 145 14 11
park 70 145 s
gym 79 147 s
place Wood 2 | f | 88 145 14 11
forest 88 145 s
place Wood 3 | f | 113 145 14 11
forest 113 145 s
place Worship Row 5 | J | 130 145 19 9
tokong 130 145 s
gereja 130 151 s
masjid 136 145 s
kuil 144 148 s
place Wood 4 | f | 152 145 14 11
forest 152 145 s
place Lake 3 | k | 175 145 14 11
lake 175 145 s
place Park 10 | P | 192 145 14 11
gym 192 149 s
park 198 145 s
place Lake 4 | k | 209 145 14 11
lake 209 145 s
place Factory | I | 11 164 12 8
factory 11 164 s
place Factory 2 | I | 28 160 14 10
factory 29 161 s
place Lake 5 | k | 54 160 14 11
lake 54 160 s
place Lake 6 | k | 72 161 14 11
lake 72 161 s
place Factory 3 | I | 90 164 12 8
factory 90 164 s
place Lake 7 | k | 113 161 14 11
lake 113 161 s
place Lake 8 | k | 130 160 14 11
lake 130 160 s
place Factory 4 | I | 153 160 14 10
factory 154 161 s
place Wood 5 | f | 193 161 14 11
forest 193 161 s
place Factory 5 | I | 211 164 12 8
factory 211 164 s
place Factory 6 | I | 10 177 14 10
factory 11 178 s
place Factory 7 | I | 28 179 12 8
factory 28 179 s
place Factory 8 | I | 70 176 14 10
factory 71 177 s
place Factory 9 | I | 89 179 12 8
factory 89 179 s
place Factory 10 | I | 112 177 14 10
factory 113 178 s
place Factory 11 | I | 129 179 12 8
factory 129 179 s
place Worship Row 6 | J | 144 178 25 9
tokong 144 183 s
masjid 150 178 s
kuil 158 183 s
gereja 164 184 s
place School and Clinic 7 | Q | 172 179 13 8
hospital 172 179 s
school 180 179 s
place Factory 12 | I | 193 176 14 10
factory 194 177 s
place Factory 13 | I | 211 179 12 8
factory 211 179 s
place Factory 14 | I | 21 193 14 10
factory 22 194 s
place Factory 15 | I | 50 195 12 8
factory 50 195 s
place Factory 16 | I | 77 193 14 10
factory 78 194 s
place Factory 17 | I | 112 195 12 8
factory 112 195 s
place Factory 18 | I | 127 193 14 10
factory 128 194 s
place Works | W | 144 194 14 9
construction 144 199 s
workshop 144 194 s
warehouse 152 194 s
place Factory 19 | I | 167 195 12 8
factory 167 195 s
place Factory 20 | I | 183 191 14 10
factory 184 192 s
place School and Clinic 8 | Q | 222 194 16 9
school 222 195 s*
hospital 231 194 s
place Hill 2 | m | 249 3 14 11
hill 249 3 s
place Hill 3 | m | 265 3 14 11
hill 265 3 s
place Bungalow Hill | B | 281 4 13 10
bungalow 281 4 s
bungalow 288 5 s
bungalow 282 10 s
bungalow 289 10 s
place Hill 4 | m | 301 3 14 11
hill 301 3 s
place Hill 5 | m | 318 3 14 11
hill 318 3 s
place Hill 6 | m | 339 3 14 11
hill 339 3 s
place Hill 7 | m | 355 3 14 11
hill 355 3 s
place Hill 8 | m | 371 3 14 11
hill 371 3 s
place School and Clinic 9 | Q | 249 21 13 9
school 249 22 s
hospital 255 21 s
place Hill 9 | m | 264 18 14 11
hill 264 18 s
place Bungalow Hill 2 | B | 284 18 12 11
bungalow 284 18 e
bungalow 290 18 s
bungalow 284 25 s
bungalow 291 24 e
place Bungalow Hill 3 | B | 298 21 19 9
bungalow 298 21 s
bungalow 305 21 s
bungalow 312 22 s
bungalow 302 26 s
place Hill 10 | m | 319 18 14 11
hill 319 18 s
place Bungalow Hill 4 | B | 339 20 13 10
bungalow 339 20 s
bungalow 346 21 s
bungalow 340 26 s
bungalow 347 26 s
place Bungalow Hill 5 | B | 355 18 12 11
bungalow 355 18 e
bungalow 361 18 s
bungalow 355 25 s
bungalow 362 24 e
place Hill 11 | m | 370 19 14 11
hill 370 19 s
place Taman 16 | T | 249 34 12 11
terrace 249 34 s
terrace 249 39 s
terrace 249 43 s
place Food Court 10 | D | 279 35 13 10
mamak 279 35 s
hawker 285 35 s
mamak 281 41 s
place Condos | C | 293 34 13 10
condo 293 34 s
condo 298 35 s
condo 303 34 s
place Condos 2 | C | 307 34 9 11
condo 307 34 s*
condo 307 38 s*
condo 307 42 s*
place Bungalow Hill 6 | B | 321 34 19 9
bungalow 321 34 s
bungalow 328 34 s
bungalow 335 35 s
bungalow 325 39 s
place Condos 3 | C | 342 35 14 10
condo 342 35 e*
condo 347 36 e*
condo 352 35 e*
place Condos 4 | C | 358 34 14 9
condo 358 34 s
condo 363 34 s*
condo 363 39 s*
place Bungalow Hill 7 | B | 373 35 13 10
bungalow 373 35 s
bungalow 380 36 s
bungalow 374 41 s
bungalow 381 41 s
place Condos 5 | C | 265 51 13 10
condo 265 51 s
condo 270 52 s
condo 275 51 s
place Condos 6 | C | 279 49 9 11
condo 279 49 s*
condo 279 53 s*
condo 279 57 s*
place Taman 17 | T | 289 50 12 11
terrace 289 50 s
terrace 289 55 s
terrace 289 59 s
place Condos 7 | C | 305 49 9 11
condo 305 49 s*
condo 305 53 s*
condo 305 57 s*
place Condos 8 | C | 315 52 14 9
condo 315 52 s
condo 320 52 s*
condo 320 57 s*
place Worship Row 7 | J | 334 51 19 10
masjid 334 51 s
tokong 342 51 s
kuil 342 57 s
gereja 348 54 s
place Taman 18 | T | 354 49 17 12
terrace 354 49 e
terrace 359 50 s
terrace 359 56 s
place Golf Club | Z | 372 50 14 11
golf 372 50 s
place Condos 9 | C | 266 66 13 10
condo 266 66 s
condo 271 67 s
condo 276 66 s
place Condos 10 | C | 281 65 9 11
condo 281 65 s*
condo 281 69 s*
condo 281 73 s*
place College and Library | E | 292 66 13 10
kolej 292 66 s
library 299 66 s
hall 295 72 s
place Taman 19 | T | 323 66 16 10
terrace 323 66 s
terrace 327 70 s
terrace 324 74 s
place School and Clinic 10 | Q | 341 68 13 8
hospital 341 68 s
school 349 68 s
place Condos 11 | C | 356 66 14 10
condo 356 66 e*
condo 361 67 e*
condo 366 66 e*
place Condos 12 | C | 372 65 14 9
condo 372 65 s
condo 377 65 s*
condo 377 70 s*
place Taman 20 | T | 266 81 12 11
terrace 266 81 s
terrace 266 86 s
terrace 266 90 s
place Condos 13 | C | 280 80 13 10
condo 280 80 s
condo 285 81 s
condo 290 80 s
place Park 11 | P | 299 80 14 11
park 299 80 s
gym 308 82 s
place College and Library 2 | E | 315 82 13 10
hall 315 82 s
library 315 87 s
kolej 322 85 s
place Flats 12 | F | 330 86 20 6
flat 330 86 s*
flat 341 87 s*
place Campus | U | 356 83 13 9
university 356 83 s
place Tech Corner 3 | H | 267 99 13 10
techhub 267 99 s
shoplot 272 99 s
shoplot 276 99 s
shoplot 272 106 s
shoplot 276 106 s
place Night Out 6 | V | 282 98 20 10
cinema 282 103 s
karaoke 289 104 s
bowling 296 103 s
futsal 290 98 s
place Condos 14 | C | 304 98 9 11
condo 304 98 s*
condo 304 102 s*
condo 304 106 s*
place Taman 21 | T | 320 98 13 10
terrace 320 98 s
terrace 321 102 s
terrace 320 106 s
place College and Library 3 | E | 336 99 13 10
kolej 336 99 s
library 343 99 s
hall 339 105 s
place Campus 2 | U | 357 99 15 10
university 358 100 s
place Flats 13 | F | 375 98 9 11
flat 375 98 s*
flat 375 104 s*
place College and Library 4 | E | 267 115 13 10
hall 267 115 s
library 267 120 s
kolej 274 118 s
place Flats 14 | F | 283 113 12 10
flat 283 114 s
flat 290 113 s
place Taman 22 | T | 303 113 12 11
terrace 303 113 s
terrace 303 118 s
terrace 303 122 s
place Flats 15 | F | 334 116 15 9
flat 334 116 e*
flat 340 119 s*
place Justice Quarter | j | 355 114 15 11
police 355 114 s
jail 360 114 s
court 364 114 s
prison 355 119 s
rehab 366 119 s
place Justice Quarter 2 | j | 371 113 15 11
prison 377 113 s
rehab 371 113 s
police 371 120 s
jail 376 120 s
court 380 120 s
place Night Out 7 | V | 266 129 13 11
cinema 266 129 s
karaoke 273 129 s
bowling 266 136 s
futsal 273 135 s
place Wood 6 | f | 281 129 14 11
forest 281 129 s
place Lake 9 | k | 297 129 14 11
lake 297 129 s
place Wood 7 | f | 313 129 14 11
forest 313 129 s
place Flats 16 | F | 329 134 20 6
flat 329 134 s*
flat 340 135 s*
place Wood 8 | f | 355 129 14 11
forest 355 129 s
place School and Clinic 11 | Q | 370 131 16 9
school 370 132 s*
hospital 379 131 s
place School and Clinic 12 | Q | 282 147 13 9
school 282 148 s
hospital 288 147 s
place Worship Row 8 | J | 297 147 19 9
tokong 297 147 s
gereja 297 153 s
masjid 303 147 s
kuil 311 150 s
place Lake 10 | k | 323 144 14 11
lake 323 144 s
place Flats 17 | F | 340 145 9 11
flat 340 145 s*
flat 340 151 s*
place Lake 11 | k | 355 145 14 11
lake 355 145 s
place Lake 12 | k | 371 144 14 11
lake 371 144 s
place Works 2 | W | 267 162 14 9
construction 267 162 s
workshop 275 167 s
warehouse 267 167 s
place Works 3 | W | 284 160 14 9
construction 284 165 s
workshop 284 160 s
warehouse 292 160 s
place Works 4 | W | 322 162 14 9
construction 322 162 s
workshop 330 167 s
warehouse 322 167 s
place Worship Row 9 | J | 343 162 25 9
tokong 343 167 s
masjid 349 162 s
kuil 357 167 s
gereja 363 168 s
place Works 5 | W | 371 160 14 9
construction 371 165 s
workshop 371 160 s
warehouse 379 160 s
place Works 6 | W | 280 178 14 9
construction 280 178 s
workshop 288 183 s
warehouse 280 183 s
place Works 7 | W | 297 178 14 9
construction 297 183 s
workshop 297 178 s
warehouse 305 178 s
place Works 8 | W | 318 178 14 9
construction 318 178 s
workshop 326 183 s
warehouse 318 183 s
place Works 9 | W | 335 178 14 9
construction 335 183 s
workshop 335 178 s
warehouse 343 178 s
place Works 10 | W | 355 178 14 9
construction 355 178 s
workshop 363 183 s
warehouse 355 183 s
place Works 11 | W | 371 178 14 9
construction 371 183 s
workshop 371 178 s
warehouse 379 178 s
place Works 12 | W | 282 193 14 9
construction 282 193 s
workshop 290 198 s
warehouse 282 198 s
place Works 13 | W | 301 191 14 9
construction 301 196 s
workshop 301 191 s
warehouse 309 191 s
place Works 14 | W | 320 193 14 9
construction 320 193 s
workshop 328 198 s
warehouse 320 198 s
place Works 15 | W | 347 191 14 9
construction 347 196 s
workshop 347 191 s
warehouse 355 191 s
place Works 16 | W | 367 193 14 9
construction 367 193 s
workshop 375 198 s
warehouse 367 198 s

# plots the town grows on, in the order they are built
grow 197 98 palm
grow 168 50 scrub
grow 131 129 forest
grow 170 161 palm
grow 71 99 scrub
grow 142 4 forest
grow 110 35 palm
grow 56 65 scrub
grow 68 129 forest
grow 205 191 palm
grow 263 34 scrub
grow 266 145 forest
grow 307 65 palm
grow 318 114 scrub
grow 10 130 forest
grow 44 176 palm
grow 305 160 scrub
grow 371 80 forest

# trees
palm 228.4 5.4
bush 214.4 6.4
bush 229.4 9.4
palm 215.4 11.4
palm 230.4 14.4
bush 217.4 15.4
bush 232.4 18.4
palm 219.4 20.4
palm 234.4 23.4
bush 220.4 24.4
bush 235.4 27.4
palm 222.4 29.4
bush 239.4 36.4
palm 226.4 38.4
palm 241.4 41.4
bush 228.4 42.4
palm 245.4 50.4
bush 231.4 51.4
bush 246.4 54.4
palm 233.4 56.4
palm 248.4 59.4
bush 234.4 60.4
palm 236.4 65.4
palm 252.4 68.4
bush 238.4 69.4
bush 253.4 72.4
palm 240.4 74.4
palm 255.4 77.4
bush 242.4 78.4
bush 257.4 81.4
palm 243.4 83.4
palm 258.4 86.4
bush 245.4 87.4
palm 247.4 101.4
bush 247.4 105.4
palm 247.4 110.4
bush 246.4 114.4
bush 259.4 117.4
palm 244.4 119.4
palm 257.4 122.4
bush 242.4 123.4
palm 253.4 131.4
bush 238.4 132.4
bush 251.4 135.4
palm 236.4 137.4
palm 249.4 140.4
bush 234.4 141.4
bush 247.4 144.4
palm 233.4 146.4
palm 246.4 149.4
bush 232.4 150.4
bush 246.4 153.4
palm 231.4 155.4
bush 246.4 162.4
palm 233.4 164.4
palm 248.4 167.4
bush 234.4 168.4
bush 250.4 171.4
palm 237.4 173.4
palm 252.4 176.4
bush 239.4 177.4
bush 255.4 180.4
palm 242.4 182.4
palm 258.4 185.4
bush 244.4 186.4
bush 260.4 189.4
palm 247.4 191.4
palm 263.4 194.4
bush 250.4 195.4
bush 265.4 198.4
palm 252.4 200.4
palm 268.4 203.4
bush 254.4 204.4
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
rain 19.3 4.3
rain 23.5 4.5
palm 31.4 4.5
rain 39.3 4.3
rain 120.3 4.3
rain 123.5 4.5
palm 131.4 4.5
rain 139.3 4.3
palm 171.4 4.5
rain 179.3 4.3
rain 183.5 4.5
palm 191.4 4.5
palm 211.4 4.5
palm 231.4 4.5
rain 239.3 4.3
rain 243.5 4.5
rain 299.3 4.3
rain 1.5 7.5
rain 5.3 7.3
palm 33.4 7.5
rain 41.5 7.5
rain 62.5 8.6
palm 73.4 8.5
rain 81.5 7.5
rain 86.3 8.4
palm 113.4 7.5
rain 121.5 7.5
palm 134.4 7.5
rain 161.5 8.6
rain 165.3 7.3
palm 173.4 7.5
rain 181.5 7.5
palm 193.4 7.5
palm 233.4 7.5
rain 241.5 7.5
rain 245.3 7.3
palm 294.4 7.5
palm 333.4 7.5
rain 386.3 7.3
rain 3.3 10.4
palm 40.4 10.5
palm 120.4 10.5
rain 135.5 10.6
rain 235.5 10.6
palm 239.4 10.5
rain 243.3 10.4
palm 280.4 10.5
rain 295.5 10.6
palm 299.4 10.5
rain 316.5 10.6
rain 335.5 10.6
palm 235.4 16.4
rain 239.5 16.6
palm 1.4 19.4
rain 9.3 19.4
rain 13.5 19.6
palm 21.4 19.4
rain 29.3 19.4
palm 42.4 19.4
rain 49.3 19.4
palm 101.4 19.4
rain 110.3 19.4
rain 113.5 19.6
palm 121.4 19.4
rain 129.3 19.4
rain 149.3 19.4
palm 161.4 19.4
rain 169.3 19.4
rain 173.5 19.6
rain 189.3 19.4
rain 214.5 19.6
palm 241.4 19.4
rain 249.3 19.4
rain 253.5 19.6
palm 261.4 19.4
palm 301.4 19.4
rain 309.3 19.4
rain 313.5 19.6
rain 349.3 19.4
rain 353.5 19.6
rain 390.3 19.4
rain 36.3 22.4
rain 51.5 22.6
rain 56.3 22.4
rain 71.5 22.6
palm 104.4 22.4
rain 111.5 22.6
rain 152.5 22.6
rain 175.3 23.4
rain 191.5 22.6
rain 215.3 22.4
palm 243.4 22.4
rain 296.3 22.4
rain 352.5 22.6
rain 6.5 25.6
palm 9.4 25.4
rain 26.5 25.6
palm 29.4 25.4
palm 49.4 25.4
rain 73.3 25.4
rain 85.5 25.6
palm 110.4 25.4
rain 113.3 25.4
rain 126.5 25.6
palm 129.4 25.4
palm 150.4 26.4
rain 173.3 26.4
rain 193.3 25.4
rain 205.5 25.6
rain 214.3 25.4
palm 309.4 26.4
rain 353.3 25.4
rain 385.5 25.6
palm 390.4 25.4
rain 1.3 31.4
rain 390.5 31.6
rain 20.3 34.3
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
palm 91.4 34.4
palm 171.4 34.4
rain 179.3 34.3
rain 183.5 34.5
palm 191.4 34.4
rain 204.5 34.5
rain 219.3 34.3
rain 223.5 34.5
rain 243.5 34.5
rain 379.3 34.3
rain 383.5 34.5
rain 1.5 37.5
rain 6.3 38.3
rain 21.5 37.5
rain 61.5 37.5
palm 73.4 37.4
rain 85.3 37.3
palm 93.4 37.4
rain 101.5 37.5
rain 146.3 37.3
palm 214.4 37.4
rain 221.5 37.5
rain 242.5 37.5
rain 261.5 37.5
palm 20.4 40.4
rain 23.3 40.3
rain 75.5 40.5
rain 215.5 40.5
palm 219.4 40.4
rain 223.3 40.3
palm 279.4 41.4
palm 320.4 40.4
rain 323.3 40.3
rain 335.5 41.5
palm 339.4 40.4
rain 356.5 41.5
palm 1.4 49.4
palm 21.4 50.4
palm 41.4 50.4
palm 61.4 50.4
rain 69.3 50.3
rain 73.5 50.5
rain 93.5 50.5
rain 110.3 50.3
palm 141.4 50.4
rain 154.5 50.5
palm 201.4 50.4
rain 209.3 50.3
rain 213.5 50.5
palm 221.4 50.4
rain 249.3 49.3
rain 253.5 49.5
rain 269.3 49.3
rain 273.5 49.5
palm 321.4 49.4
rain 333.5 49.5
palm 341.4 49.4
rain 349.3 49.3
rain 390.3 49.3
palm 24.4 52.4
palm 43.4 53.4
rain 51.5 53.5
rain 56.3 52.3
palm 64.4 52.4
rain 71.5 53.5
rain 111.5 53.5
rain 115.3 53.3
palm 123.4 53.4
palm 143.4 53.4
palm 164.4 52.4
palm 183.4 52.4
palm 224.4 52.4
rain 251.5 52.5
rain 255.3 52.3
rain 291.5 53.5
rain 351.5 52.5
rain 6.5 55.5
palm 9.4 56.4
rain 13.3 56.3
rain 65.5 56.5
palm 70.4 56.4
rain 73.3 56.3
palm 110.4 56.4
rain 126.5 55.5
palm 129.4 55.4
rain 165.5 55.5
rain 185.5 55.5
palm 209.4 55.4
palm 230.4 55.4
palm 249.4 55.4
rain 253.3 55.3
palm 390.4 55.4
rain 1.3 61.3
rain 390.5 61.5
rain 39.3 65.3
rain 43.5 65.5
palm 71.4 65.5
rain 79.3 65.3
rain 83.5 65.5
palm 91.4 65.5
rain 99.3 65.3
rain 103.5 65.5
rain 123.5 65.5
palm 131.4 65.5
rain 143.5 65.5
palm 151.4 65.5
palm 171.4 65.5
rain 179.3 65.3
rain 183.5 65.5
palm 191.4 65.5
palm 211.4 65.5
rain 219.3 65.3
rain 223.5 65.5
palm 231.4 65.5
palm 251.4 65.5
rain 259.3 65.3
palm 271.4 65.5
rain 339.3 65.3
rain 343.5 65.5
palm 351.4 65.5
rain 360.3 65.3
rain 363.5 65.5
rain 1.5 67.5
rain 6.3 67.3
rain 21.5 67.5
rain 101.5 68.5
rain 141.5 68.5
rain 146.3 67.3
palm 233.4 68.5
rain 36.5 70.5
palm 39.4 70.5
rain 136.5 71.5
rain 144.3 70.3
rain 156.5 70.5
palm 199.4 70.5
rain 203.3 70.3
rain 235.5 71.5
rain 256.5 70.5
palm 259.4 70.5
rain 323.3 70.3
rain 31.3 76.3
palm 35.4 76.5
rain 51.3 76.3
rain 71.3 76.3
rain 111.3 76.3
rain 120.5 76.5
rain 191.3 76.3
palm 196.4 76.5
rain 199.5 76.5
rain 211.3 76.3
rain 231.3 76.3
palm 235.4 76.5
rain 239.5 77.5
rain 259.5 76.5
palm 1.4 79.5
rain 230.3 79.3
rain 233.5 79.5
rain 309.3 80.3
rain 313.5 80.5
palm 321.4 80.5
rain 329.3 80.3
rain 333.5 80.5
palm 341.4 80.5
rain 349.3 80.3
rain 354.5 80.5
palm 361.4 80.5
rain 369.3 80.3
rain 390.3 79.3
palm 3.4 82.5
rain 11.5 82.5
rain 35.3 82.3
palm 43.4 82.5
rain 51.5 82.5
rain 55.3 82.3
palm 123.4 82.5
palm 204.4 82.5
rain 216.3 82.3
palm 223.4 82.5
rain 231.5 82.5
rain 235.3 82.3
palm 324.4 82.5
rain 331.5 83.5
rain 336.3 82.3
palm 344.4 82.5
rain 45.5 85.5
palm 49.4 85.5
rain 53.3 85.3
rain 73.3 85.3
palm 209.4 85.5
palm 230.4 85.5
rain 233.3 85.3
rain 345.5 85.5
palm 349.4 85.5
rain 354.3 85.3
palm 390.4 85.5
rain 1.3 91.3
rain 89.5 91.5
rain 101.3 91.3
palm 125.4 91.5
rain 130.5 91.5
palm 186.4 91.5
rain 189.5 91.5
palm 205.4 91.5
rain 230.5 91.5
rain 241.3 91.3
palm 245.4 91.5
rain 281.3 91.3
rain 289.5 91.5
rain 309.5 91.5
rain 322.3 91.3
rain 390.5 91.5
rain 1.5 98.5
rain 6.3 98.3
rain 21.5 98.5
rain 25.3 98.3
palm 33.4 98.5
rain 41.5 98.5
rain 45.3 98.3
palm 53.4 98.5
rain 61.5 98.5
rain 65.3 98.3
rain 86.3 98.3
rain 121.5 98.5
rain 125.3 98.3
palm 133.4 98.5
rain 141.5 98.5
rain 145.3 98.3
palm 153.4 98.5
rain 161.5 98.5
palm 213.4 98.5
rain 221.5 98.5
palm 233.4 98.5
rain 241.5 98.5
rain 245.3 98.3
rain 265.3 98.3
rain 281.5 98.5
rain 285.3 98.3
rain 301.5 98.5
palm 333.4 98.5
palm 354.4 98.5
rain 361.5 98.5
rain 365.3 98.3
palm 373.4 98.5
rain 385.3 98.3
palm 19.4 101.5
rain 23.3 101.3
rain 36.5 100.5
palm 39.4 101.5
rain 43.3 101.3
rain 56.5 100.5
palm 159.4 101.5
rain 163.3 101.3
rain 216.5 100.5
rain 224.3 100.3
rain 236.5 100.5
palm 239.4 101.5
rain 243.3 101.3
rain 283.3 101.3
palm 299.4 101.5
palm 319.4 101.5
rain 355.5 101.5
rain 19.5 106.5
rain 119.5 106.5
palm 176.4 107.5
rain 180.5 106.5
rain 231.3 106.3
palm 235.4 106.5
rain 239.5 106.5
palm 335.4 106.5
palm 355.4 106.5
rain 372.3 106.3
palm 1.4 109.5
rain 53.5 109.5
rain 69.3 109.3
palm 101.4 109.5
palm 121.4 109.5
rain 173.5 109.5
rain 230.3 109.3
rain 233.5 109.5
palm 241.4 109.5
rain 390.3 109.3
rain 231.5 112.5
rain 235.3 112.3
palm 243.4 112.5
rain 271.5 113.5
rain 275.3 113.3
rain 296.3 113.3
rain 316.3 113.3
rain 335.3 113.3
palm 343.4 113.5
rain 25.5 115.5
palm 29.4 115.5
rain 65.5 115.5
palm 110.4 115.5
rain 113.3 115.3
rain 133.3 115.3
rain 185.5 115.5
palm 230.4 115.5
rain 233.3 115.3
rain 265.5 115.5
rain 274.3 116.3
rain 305.5 116.5
rain 313.3 116.3
rain 346.5 115.5
palm 349.4 115.5
palm 390.4 115.5
rain 1.3 121.3
rain 41.3 121.3
rain 230.5 121.5
palm 265.4 121.5
rain 281.3 121.3
rain 301.3 121.3
rain 390.5 121.5
rain 20.3 124.3
rain 39.3 124.3
rain 43.5 124.5
rain 99.3 124.3
rain 104.5 124.5
rain 220.3 124.3
rain 223.5 124.5
palm 231.4 124.5
rain 239.3 124.3
rain 260.3 124.3
rain 279.3 124.3
palm 291.4 124.5
rain 1.5 127.5
rain 35.5 130.6
palm 39.4 130.5
rain 43.3 130.4
rain 55.5 130.6
rain 63.3 130.4
rain 83.3 130.4
rain 103.3 130.4
rain 115.5 130.6
palm 119.4 130.5
rain 123.3 130.4
rain 215.5 130.6
palm 219.4 130.5
rain 223.3 130.4
rain 235.5 130.6
rain 256.5 130.6
palm 259.4 130.5
rain 335.5 130.6
palm 339.4 130.5
rain 343.3 130.4
rain 375.5 130.6
rain 39.5 136.6
rain 151.3 136.4
palm 155.4 136.5
rain 159.5 136.6
rain 171.3 136.4
palm 175.4 136.5
palm 215.4 136.5
rain 231.3 136.4
palm 255.4 136.5
rain 259.5 136.6
palm 1.4 139.5
palm 102.4 139.5
rain 110.3 139.4
rain 113.5 139.6
rain 129.3 139.4
palm 161.4 139.5
rain 169.3 139.4
rain 173.5 139.6
rain 230.3 139.4
rain 253.5 139.6
rain 370.3 139.4
rain 373.5 139.6
rain 390.3 139.4
rain 231.5 142.6
rain 252.5 142.6
rain 255.3 142.4
rain 6.5 145.6
rain 25.5 145.6
rain 45.5 145.6
palm 50.4 145.5
rain 85.5 145.6
palm 110.4 145.5
rain 145.5 145.6
palm 149.4 145.5
rain 173.3 145.4
palm 190.4 145.5
rain 193.3 145.4
palm 230.4 145.5
palm 250.4 145.5
rain 253.3 145.4
rain 285.5 145.6
palm 289.4 145.5
rain 293.3 145.4
rain 305.5 145.6
palm 309.4 145.5
rain 313.3 145.4
palm 390.4 145.5
rain 1.3 151.4
palm 6.4 151.5
palm 25.4 151.5
palm 45.4 151.5
rain 50.5 151.6
palm 85.4 151.5
rain 110.5 151.6
rain 150.5 151.6
rain 190.5 151.6
rain 249.5 151.6
rain 321.3 151.4
rain 390.5 151.6
rain 44.5 154.6
palm 51.4 154.5
rain 59.3 154.4
rain 64.5 154.6
rain 79.3 155.4
rain 83.5 154.6
rain 103.5 154.6
palm 111.4 154.5
rain 144.5 154.6
palm 172.4 154.5
rain 224.5 154.6
palm 251.4 154.5
rain 259.3 154.4
rain 1.5 157.6
rain 15.5 160.6
palm 19.4 160.5
rain 23.3 160.4
rain 43.3 160.4
rain 95.5 160.6
palm 99.4 160.5
rain 103.3 160.4
rain 215.5 160.6
palm 219.4 160.5
rain 223.3 160.4
rain 255.5 160.6
palm 259.4 160.5
rain 275.5 160.6
palm 279.4 160.5
rain 303.3 160.4
palm 320.4 160.5
rain 323.3 160.4
rain 335.5 160.6
rain 343.3 160.4
rain 355.5 160.6
palm 359.4 160.5
rain 363.3 160.4
rain 51.3 166.4
rain 111.3 166.4
rain 151.3 166.4
rain 191.3 166.4
rain 231.3 167.4
rain 251.3 166.4
palm 255.4 166.5
rain 259.5 166.6
rain 320.5 166.6
palm 1.4 169.5
rain 9.3 169.4
rain 29.3 170.4
palm 42.4 169.5
rain 50.3 169.4
rain 69.3 169.4
rain 110.3 169.4
rain 150.3 169.4
rain 153.5 170.6
palm 162.4 170.5
rain 190.3 169.4
rain 209.3 169.4
rain 230.3 170.4
rain 253.5 169.6
palm 282.4 169.5
rain 293.5 170.6
palm 341.4 169.5
rain 369.3 169.4
rain 373.5 170.6
palm 381.4 170.5
rain 390.3 169.4
rain 231.5 173.6
rain 255.3 172.4
rain 6.5 176.6
palm 9.4 176.5
rain 13.3 176.4
rain 25.5 176.6
palm 29.4 176.5
rain 33.3 176.4
rain 65.5 176.6
palm 69.4 176.5
rain 85.5 176.6
palm 89.4 176.5
rain 93.3 176.4
palm 110.4 176.5
rain 113.3 176.4
rain 125.5 176.6
palm 129.4 176.5
rain 133.3 176.4
rain 145.5 176.6
palm 149.4 176.5
rain 153.3 176.4
rain 165.5 176.6
palm 169.4 176.5
rain 173.3 176.4
rain 185.5 176.6
palm 190.4 176.5
palm 209.4 176.5
rain 213.3 176.4
palm 230.4 176.5
rain 234.3 175.4
rain 265.5 175.6
palm 269.4 175.5
rain 273.3 175.4
rain 285.5 175.6
palm 289.4 175.5
rain 293.3 175.4
rain 305.5 175.6
palm 309.4 175.5
rain 325.5 175.6
palm 329.4 175.5
rain 333.3 175.4
rain 345.5 175.6
palm 349.4 175.5
rain 354.3 175.4
rain 365.5 175.6
palm 369.4 175.5
rain 373.3 175.4
rain 385.5 175.6
palm 390.4 175.5
rain 1.3 181.4
palm 6.4 181.5
rain 9.5 181.6
palm 25.4 181.5
rain 41.3 181.4
palm 65.4 181.5
rain 69.5 181.6
palm 85.4 181.5
rain 102.3 181.4
rain 110.5 181.6
palm 126.4 181.5
rain 142.3 181.4
palm 145.4 181.5
rain 161.3 181.4
palm 165.4 181.5
rain 169.5 181.6
rain 190.5 181.6
rain 209.5 181.6
rain 230.5 181.6
rain 261.3 181.4
palm 265.4 181.5
rain 269.5 181.6
rain 390.5 181.6
rain 24.5 184.6
rain 59.3 184.4
rain 84.5 184.6
rain 103.5 184.6
palm 111.4 184.5
palm 191.4 184.5
rain 224.5 184.6
palm 231.4 184.5
rain 239.3 184.4
rain 263.5 184.6
palm 271.4 184.5
rain 1.5 187.6
rain 265.3 187.4
palm 273.4 187.5
rain 15.5 191.6
palm 19.4 191.5
rain 23.3 191.4
rain 35.5 191.6
palm 39.4 191.5
rain 43.3 191.4
rain 55.5 191.6
palm 59.4 191.5
rain 63.3 191.4
rain 75.5 191.6
palm 79.4 191.5
rain 83.3 191.4
rain 95.5 191.6
palm 99.4 191.5
rain 103.3 191.4
rain 115.5 191.6
palm 119.4 191.5
rain 123.3 191.4
rain 135.5 191.6
palm 139.4 191.5
rain 143.3 191.4
rain 155.5 191.6
palm 159.4 191.5
rain 164.3 191.4
rain 175.5 191.6
palm 179.4 191.5
rain 203.3 191.4
palm 220.4 191.5
rain 223.3 191.4
rain 235.5 191.6
palm 239.4 191.5
rain 263.3 190.4
palm 279.4 191.5
rain 283.3 191.4
rain 295.5 191.6
palm 299.4 191.5
rain 316.5 191.6
palm 319.4 191.5
rain 323.3 191.4
rain 335.5 191.6
rain 343.3 191.4
rain 363.3 191.4
rain 375.5 191.6
palm 379.4 191.5
rain 383.3 191.4
rain 11.3 196.4
palm 15.4 196.5
rain 19.5 196.6
palm 35.4 196.5
rain 39.5 196.6
rain 71.3 196.4
palm 75.4 196.5
rain 91.3 196.4
palm 95.4 196.5
rain 99.5 196.6
rain 159.5 196.6
rain 180.5 196.6
rain 220.5 196.6
rain 239.5 196.6
rain 271.3 196.4
rain 279.5 196.6
rain 299.5 196.6
palm 316.4 196.5
palm 335.4 196.5
palm 1.4 199.5
rain 9.3 199.4
rain 13.5 199.6
palm 41.4 199.5
rain 69.3 199.4
rain 73.5 199.6
rain 93.5 199.6
palm 101.4 199.5
rain 110.3 199.4
palm 141.4 199.5
palm 181.4 199.5
rain 249.3 199.4
rain 269.3 199.4
rain 273.5 199.6
palm 341.4 199.5
palm 362.4 199.5
palm 382.4 199.5
rain 390.3 199.4
rain 11.5 202.6
rain 15.3 202.4
rain 35.3 202.4
palm 43.4 202.5
palm 63.4 202.5
rain 71.5 202.6
rain 75.3 202.4
rain 91.5 202.6
rain 95.3 202.4
palm 103.4 202.5
palm 164.4 202.5
palm 183.4 202.5
rain 191.5 202.6
rain 195.3 202.4
palm 203.4 202.5
palm 223.4 202.5
rain 251.5 203.6
rain 271.5 202.6
rain 245.5 205.6
palm 249.4 206.5
palm 269.4 206.5
rain 273.3 205.4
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
rain 385.5 206.6
palm 390.4 205.5
`);
