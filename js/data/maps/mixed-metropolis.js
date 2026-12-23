// Hand-designed map: Mixed town, metropolis size (more than 2,000 founders). Drawn as rows of neighbourhoods in tools/map-plans.py and
// measured by tools/draw-maps.py: change the plan there and run it again, not this file. How to read it: js/data/town-maps.js.
//
// The idea: a capital-sized city with quarters that differ. North-west: villages, farms and woods. West: terraces, flats and
// temples of the old suburbs. By the station and the bridges: the padang, the shophouse city and the first offices. East of the
// river: towers, malls and night life, then condo quarters; bungalows and golf on the north-eastern hills. South: factories and
// works in the two corners, with a belt of lakes, woods and hills between them and the homes.
LES.TownMaps.add('mixed', 'metropolis', `
size 496 317
river 10  0:243 30:240 64:238 100:241 140:246 180:248 220:245 260:240 320:243
centre 200 150

# streets: kind, h (east-west) or v (north-south), x, y, length, width
trunk h 0 155 496 4
street h 3 16 231 2
street h 3 31 490 2
street h 3 47 2 2
street h 40 47 194 2
street h 3 62 231 2
street h 3 78 231 2
street h 3 93 231 2
street h 3 109 231 2
street h 3 124 490 2
street h 3 140 231 2
street h 3 173 231 2
street h 3 188 369 2
street h 3 204 231 2
street h 3 219 124 2
street h 161 219 73 2
street h 3 235 231 2
street h 3 250 231 2
street h 3 266 2 2
street h 44 266 190 2
street h 3 281 490 2
street h 3 297 231 2
street h 3 312 231 2
street h 261 15 232 2
street h 261 46 232 2
street h 261 62 232 2
street h 261 77 232 2
street h 261 93 232 2
street h 261 108 111 2
street h 404 108 89 2
street h 261 139 232 2
street h 261 172 232 2
street h 404 188 89 2
street h 261 203 232 2
street h 261 219 232 2
street h 261 234 232 2
street h 261 250 232 2
street h 261 265 232 2
street h 261 296 232 2
street h 261 312 232 2
street v 124 16 17 2
street v 191 16 17 2
street v 40 16 48 2
street v 126 47 17 2
street v 53 62 18 2
street v 31 78 17 2
street v 128 78 17 2
street v 197 47 64 2
street v 50 109 17 2
street v 125 109 17 2
street v 3 16 126 2
street v 37 124 18 2
street v 195 124 18 2
street v 16 140 19 2
street v 59 140 19 2
street v 200 155 20 2
street v 126 140 50 2
street v 125 204 33 2
street v 193 188 64 2
street v 44 155 128 2
street v 198 266 17 2
street v 57 281 18 2
main v 90 16 301 3
main v 161 16 301 3
main v 231 16 298 3
street v 3 155 159 2
street v 124 250 64 2
street v 40 297 17 2
street v 195 297 17 2
street v 372 15 18 2
street v 437 15 18 2
street v 367 46 18 2
street v 440 46 33 2
street v 442 93 33 2
street v 442 139 20 2
street v 298 15 190 2
street v 370 77 128 2
street v 440 172 33 2
street v 366 219 17 2
street v 441 219 17 2
street v 440 250 17 2
street v 299 219 64 2
street v 261 15 299 2
main v 333 15 302 3
main v 404 15 302 3
street v 491 15 299 2
street v 369 250 64 2
street v 440 281 33 2
street v 299 296 18 2

# neighbourhoods: name | district letter | x y w h, then what stands in it
place Station Road | N | 0 147 14 8
rail 0 147 s 14x2
station 3 149 s
place Wood | f | 8 4 14 11
forest 8 4 s
place Wood 2 | f | 25 3 14 11
forest 25 3 s
place Padi Fields | A | 42 4 14 11
padi 42 4 s 14x6
kampung 42 12 s
kampung 47 11 s
kampung 53 12 s
place Kampung | K | 59 3 14 10
kampung 59 4 s
kampung 64 3 s
kampung 70 4 s
kampung 60 10 s
kampung 65 9 s
kampung 70 10 s
place Kampung 2 | K | 76 6 17 9
kampung 76 6 e
kampung 76 11 s
kampung 82 7 s
kampung 83 12 s
kampung 89 6 s
kampung 89 11 e
place Padi Fields 2 | A | 96 3 15 11
padi 96 8 s 15x6
kampung 96 3 s
kampung 102 4 s
kampung 108 3 s
place Lake | k | 114 4 14 11
lake 114 4 s
place Lake 2 | k | 131 3 14 11
lake 131 3 s
place School and Clinic | Q | 148 7 13 8
hospital 148 7 s
school 156 7 s
place Kampung 3 | K | 163 3 13 11
kampung 163 3 s
kampung 168 3 s
kampung 173 4 s
kampung 163 10 e
kampung 168 11 s
kampung 173 10 s
place Kampung 4 | K | 178 8 19 7
kampung 178 8 s
kampung 183 9 s
kampung 188 8 s
kampung 193 9 s
kampung 180 12 s
kampung 190 12 s
place Kampung 5 | K | 215 5 14 10
kampung 215 6 s
kampung 220 5 s
kampung 226 6 s
kampung 216 12 s
kampung 221 11 s
kampung 226 12 s
place Wood 3 | f | 6 19 14 11
forest 6 19 s
place Padi Fields 3 | A | 21 19 18 10
padi 26 19 s 13x6
kampung 21 19 s
kampung 21 24 s
kampung 30 26 s
place Kampung 6 | K | 43 19 17 9
kampung 43 19 e
kampung 43 24 s
kampung 49 20 s
kampung 50 25 s
kampung 56 19 s
kampung 56 24 e
place Kampung 7 | K | 61 19 13 11
kampung 61 19 s
kampung 66 19 s
kampung 71 20 s
kampung 61 26 e
kampung 66 27 s
kampung 71 26 s
place Kampung 8 | K | 95 19 13 11
kampung 95 19 s
kampung 100 19 s
kampung 105 20 s
kampung 95 26 e
kampung 100 27 s
kampung 105 26 s
place Kampung 9 | K | 109 19 14 10
kampung 109 20 s
kampung 114 19 s
kampung 120 20 s
kampung 110 26 s
kampung 115 25 s
kampung 120 26 s
place Kampung 10 | K | 128 19 17 9
kampung 128 19 e
kampung 128 24 s
kampung 134 20 s
kampung 135 25 s
kampung 141 19 s
kampung 141 24 e
place Park | P | 146 19 14 11
park 146 19 s
gym 155 21 s
place Taman | T | 166 20 13 10
terrace 166 20 s
terrace 167 24 s
terrace 166 28 s
place Flats | F | 181 19 9 11
flat 181 19 s*
flat 181 25 s*
place Worship Row | J | 195 19 19 10
masjid 195 19 s
tokong 203 19 s
kuil 203 25 s
gereja 209 22 s
place Food Court | D | 216 20 13 10
mamak 216 20 s
hawker 222 20 s
mamak 218 26 s
place Kampung 11 | K | 6 35 13 11
kampung 6 35 s
kampung 11 35 s
kampung 16 36 s
kampung 6 42 e
kampung 11 43 s
kampung 16 42 s
place Kampung 12 | K | 20 39 19 7
kampung 20 39 s
kampung 25 40 s
kampung 30 39 s
kampung 35 40 s
kampung 22 43 s
kampung 32 43 s
place Padi Fields 4 | A | 44 34 14 11
padi 44 34 s 14x6
kampung 44 42 s
kampung 49 41 s
kampung 55 42 s
place Wood 4 | f | 75 34 14 11
forest 75 34 s
place Kampung 13 | K | 96 36 14 10
kampung 96 37 s
kampung 101 36 s
kampung 107 37 s
kampung 97 43 s
kampung 102 42 s
kampung 107 43 s
place School and Clinic 2 | Q | 113 37 16 9
school 113 38 s*
hospital 122 37 s
place Taman 2 | T | 131 35 12 11
terrace 131 35 s
terrace 131 40 s
terrace 131 44 s
place Food Court 2 | D | 167 37 14 9
hawker 167 41 s
mamak 175 37 s
mamak 176 42 s
place School and Clinic 3 | Q | 184 37 13 9
school 184 38 s
hospital 190 37 s
place Night Out | V | 200 34 13 11
cinema 200 34 s
karaoke 207 34 s
bowling 200 41 s
futsal 207 40 s
place Shophouses | S | 216 36 12 10
shoplot 216 36 s
shoplot 220 36 s
shoplot 224 36 s
shoplot 216 43 s
shoplot 220 43 s
shoplot 224 43 s
place Kampung 14 | K | 6 52 17 9
kampung 6 52 e
kampung 6 57 s
kampung 12 53 s
kampung 13 58 s
kampung 19 52 s
kampung 19 57 e
place Padi Fields 5 | A | 24 50 15 11
padi 24 55 s 15x6
kampung 24 50 s
kampung 30 51 s
kampung 36 50 s
place Park 2 | P | 44 50 14 11
gym 44 54 s
park 50 50 s
place Kampung 15 | K | 60 50 13 11
kampung 60 50 s
kampung 65 50 s
kampung 70 51 s
kampung 60 57 e
kampung 65 58 s
kampung 70 57 s
place Taman 3 | T | 95 51 16 10
terrace 95 51 s
terrace 99 55 s
terrace 96 59 s
place Flats 2 | F | 113 50 12 10
flat 113 51 s
flat 120 50 s
place Park 3 | P | 130 50 14 11
park 130 50 s
gym 139 52 s
place Kampung 16 | K | 146 50 13 11
kampung 146 50 s
kampung 151 50 s
kampung 156 51 s
kampung 146 57 e
kampung 151 58 s
kampung 156 57 s
place Flats 3 | F | 166 52 15 9
flat 166 52 e*
flat 172 55 s*
place Park 4 | P | 182 50 14 11
gym 182 54 s
park 188 50 s
place Taman 4 | T | 201 50 12 11
terrace 201 50 s
terrace 201 55 s
terrace 201 59 s
place Shophouses 2 | S | 214 51 16 10
shoplot 214 58 s
shoplot 218 58 s
shoplot 222 58 s
shoplot 226 58 s
shoplot 216 52 s
shoplot 223 52 s
place Taman 5 | T | 12 67 13 10
terrace 12 67 s
terrace 13 71 s
terrace 12 75 s
place Kampung 17 | K | 32 65 14 10
kampung 32 66 s
kampung 37 65 s
kampung 43 66 s
kampung 33 72 s
kampung 38 71 s
kampung 43 72 s
place School and Clinic 4 | Q | 59 69 13 8
hospital 59 69 s
school 67 69 s
place Taman 6 | T | 75 66 12 11
terrace 75 66 s
terrace 75 71 s
terrace 75 75 s
place Taman 7 | T | 111 65 17 12
terrace 111 65 e
terrace 116 66 s
terrace 116 72 s
place Flats 4 | F | 130 66 9 11
flat 130 66 s*
flat 130 72 s*
place Worship Row 2 | J | 141 68 19 9
tokong 141 68 s
gereja 141 74 s
masjid 147 68 s
kuil 155 71 s
place Shophouses 3 | S | 166 65 15 11
shoplot 178 65 e
shoplot 178 69 e
shoplot 166 73 s
shoplot 170 73 s
shoplot 174 73 s
shoplot 170 66 s
place Night Out 2 | V | 183 66 13 11
futsal 183 66 s
bowling 190 67 s
cinema 190 72 s
karaoke 183 73 s
place Shophouses 4 | S | 202 67 12 10
shoplot 202 67 s
shoplot 206 67 s
shoplot 210 67 s
shoplot 202 74 s
shoplot 206 74 s
shoplot 210 74 s
place Food Court 3 | D | 217 65 12 11
hawker 217 65 s
mamak 217 72 s
mamak 225 66 e
place Flats 5 | F | 6 81 9 11
flat 6 81 s*
flat 6 87 s*
place Taman 8 | T | 35 86 25 6
terrace 35 86 s
terrace 48 86 s
terrace 41 90 s
place Food Court 4 | D | 61 82 13 10
mamak 61 82 s
hawker 67 82 s
mamak 63 88 s
place Park 5 | P | 75 81 14 11
park 75 81 s
gym 84 83 s
place Taman 9 | T | 95 82 13 10
terrace 95 82 s
terrace 96 86 s
terrace 95 90 s
place School and Clinic 5 | Q | 110 81 16 9
school 110 82 s*
hospital 119 81 s
place Flats 6 | F | 133 81 12 10
flat 133 82 s
flat 140 81 s
place Taman 10 | T | 147 81 12 11
terrace 147 81 s
terrace 147 86 s
terrace 147 90 s
place Welfare Home | R | 167 83 13 9
welfare 167 84 s
flat 175 83 s
place Shophouses 5 | S | 183 81 12 10
shoplot 183 81 s
shoplot 187 81 s
shoplot 191 81 s
shoplot 183 88 s
shoplot 187 88 s
shoplot 191 88 s
place Night Out 3 | V | 200 81 13 11
cinema 200 81 s
karaoke 207 81 s
bowling 200 88 s
futsal 207 87 s
place Taman 11 | T | 214 82 16 10
terrace 214 82 s
terrace 218 86 s
terrace 215 90 s
place Taman 12 | T | 9 97 12 11
terrace 9 97 s
terrace 9 102 s
terrace 9 106 s
place Flats 7 | F | 24 99 15 9
flat 24 99 e*
flat 30 102 s*
place Worship Row 3 | J | 42 99 25 9
tokong 42 104 s
masjid 48 99 s
kuil 56 104 s
gereja 62 105 s
place Taman 13 | T | 70 96 17 12
terrace 70 96 e
terrace 75 97 s
terrace 75 103 s
place Park 6 | P | 95 96 14 11
gym 95 100 s
park 101 96 s
place Taman 14 | T | 127 96 16 10
terrace 127 96 s
terrace 131 100 s
terrace 128 104 s
place Shophouses 6 | S | 144 98 16 10
shoplot 144 105 s
shoplot 148 105 s
shoplot 152 105 s
shoplot 156 105 s
shoplot 146 99 s
shoplot 153 99 s
place School and Clinic 6 | Q | 168 99 13 9
school 168 100 s
hospital 174 99 s
place Flats 8 | F | 185 96 9 11
flat 185 96 s*
flat 185 102 s*
place Food Court 5 | D | 200 99 14 9
hawker 200 103 s
mamak 208 99 s
mamak 209 104 s
place Shophouses 7 | S | 215 97 15 11
shoplot 227 97 e
shoplot 227 101 e
shoplot 215 105 s
shoplot 219 105 s
shoplot 223 105 s
shoplot 219 98 s
place Flats 9 | F | 9 112 9 11
flat 9 112 s*
flat 9 118 s*
place Taman 15 | T | 22 117 25 6
terrace 22 117 s
terrace 35 117 s
terrace 28 121 s
place School and Clinic 7 | Q | 56 115 13 8
hospital 56 115 s
school 64 115 s
place Night Out 4 | V | 73 112 13 11
cinema 73 112 s
karaoke 80 112 s
bowling 73 119 s
futsal 80 118 s
place Taman 16 | T | 96 113 13 10
terrace 96 113 s
terrace 97 117 s
terrace 96 121 s
place Flats 10 | F | 111 112 12 10
flat 111 113 s
flat 118 112 s
place College and Library | E | 130 112 13 10
kolej 130 112 s
library 137 112 s
hall 133 118 s
place Park 7 | P | 166 112 14 11
park 166 112 s
gym 175 114 s
place Tech Corner | H | 182 112 13 10
techhub 182 112 s
shoplot 187 112 s
shoplot 191 112 s
shoplot 187 119 s
shoplot 191 119 s
place Shophouses 8 | S | 197 113 12 10
shoplot 197 113 s
shoplot 201 113 s
shoplot 205 113 s
shoplot 197 120 s
shoplot 201 120 s
shoplot 205 120 s
place Worship Row 4 | J | 211 112 19 10
masjid 211 112 s
tokong 219 112 s
kuil 219 118 s
gereja 225 115 s
place Taman 17 | T | 23 127 12 11
terrace 23 127 s
terrace 23 132 s
terrace 23 136 s
place Flats 11 | F | 41 130 15 9
flat 41 130 e*
flat 47 133 s*
place Food Court 6 | D | 58 128 12 11
hawker 58 128 s
mamak 58 135 s
mamak 66 129 e
place Taman 18 | T | 72 127 17 12
terrace 72 127 e
terrace 77 128 s
terrace 77 134 s
place School and Clinic 8 | Q | 96 130 16 9
school 96 131 s*
hospital 105 130 s
place Taman 19 | T | 115 127 16 10
terrace 115 127 s
terrace 119 131 s
terrace 116 135 s
place Park 8 | P | 134 128 14 11
gym 134 132 s
park 140 128 s
place Flats 12 | F | 150 127 9 11
flat 150 127 s*
flat 150 133 s*
place Night Out 5 | V | 166 127 13 11
futsal 166 127 s
bowling 173 128 s
cinema 173 133 s
karaoke 166 134 s
place Shophouses 9 | S | 181 129 12 10
shoplot 181 129 s
shoplot 185 129 s
shoplot 189 129 s
shoplot 181 136 s
shoplot 185 136 s
shoplot 189 136 s
place Mall | M | 200 130 11 9
mall 200 130 s
shoplot 207 130 s
shoplot 207 136 s
place Shophouses 10 | S | 213 127 16 10
shoplot 213 134 s
shoplot 217 134 s
shoplot 221 134 s
shoplot 225 134 s
shoplot 215 128 s
shoplot 222 128 s
place Padang | g | 20 145 20 9
townhall 20 145 s
padang 29 145 s 11x9
place Kampung 18 | K | 41 143 17 9
kampung 41 143 e
kampung 41 148 s
kampung 47 144 s
kampung 48 149 s
kampung 54 143 s
kampung 54 148 e
place Taman 20 | T | 63 148 25 6
terrace 63 148 s
terrace 76 148 s
terrace 69 152 s
place Worship Row 5 | J | 95 145 19 9
tokong 95 145 s
gereja 95 151 s
masjid 101 145 s
kuil 109 148 s
place Flats 13 | F | 116 143 9 11
flat 116 143 s*
flat 116 149 s*
place Shophouses 11 | S | 130 143 15 11
shoplot 142 143 e
shoplot 142 147 e
shoplot 130 151 s
shoplot 134 151 s
shoplot 138 151 s
shoplot 134 144 s
place Food Court 7 | D | 147 144 13 10
mamak 147 144 s
hawker 153 144 s
mamak 149 150 s
place Offices | O | 166 143 13 11
office 166 143 s
bank 172 143 s
bursa 172 149 s
place Shophouses 12 | S | 181 146 20 8
shoplot 181 151 s
shoplot 185 151 s
shoplot 189 151 s
shoplot 193 151 s
shoplot 197 151 s
shoplot 189 146 s
place Shophouses 13 | S | 203 144 12 10
shoplot 203 144 s
shoplot 207 144 s
shoplot 211 144 s
shoplot 203 151 s
shoplot 207 151 s
shoplot 211 151 s
place College and Library 2 | E | 217 143 13 10
hall 217 143 s
library 217 148 s
kolej 224 146 s
place Gateway Square | G | 10 164 13 8
depot 10 166 s
memorial 17 164 s
place Flats 14 | F | 28 160 12 10
flat 28 161 s
flat 35 160 s
place School and Clinic 9 | Q | 51 163 13 9
school 51 164 s
hospital 57 163 s
place Shophouses 14 | S | 69 162 16 10
shoplot 69 169 s
shoplot 73 169 s
shoplot 77 169 s
shoplot 81 169 s
shoplot 71 163 s
shoplot 78 163 s
place Night Out 6 | V | 95 161 13 11
cinema 95 161 s
karaoke 102 161 s
bowling 95 168 s
futsal 102 167 s
place Shophouses 15 | S | 110 160 15 11
shoplot 122 160 e
shoplot 122 164 e
shoplot 110 168 s
shoplot 114 168 s
shoplot 118 168 s
shoplot 114 161 s
place Taman 21 | T | 130 160 13 10
terrace 130 160 s
terrace 131 164 s
terrace 130 168 s
place Flats 15 | F | 145 163 15 9
flat 145 163 e*
flat 151 166 s*
place Night Out 7 | V | 165 161 13 11
cinema 165 161 s
karaoke 172 161 s
bowling 165 168 s
futsal 172 167 s
place Shophouses 16 | S | 179 164 20 8
shoplot 179 169 s
shoplot 183 169 s
shoplot 187 169 s
shoplot 191 169 s
shoplot 195 169 s
shoplot 187 164 s
place Food Court 8 | D | 203 163 14 9
hawker 203 167 s
mamak 211 163 s
mamak 212 168 s
place Shophouses 17 | S | 218 162 12 10
shoplot 218 162 s
shoplot 222 162 s
shoplot 226 162 s
shoplot 218 169 s
shoplot 222 169 s
shoplot 226 169 s
place Flats 16 | F | 8 181 20 6
flat 8 181 s*
flat 19 182 s*
place Taman 22 | T | 30 176 12 11
terrace 30 176 s
terrace 30 181 s
terrace 30 185 s
place Park 9 | P | 52 176 14 11
park 52 176 s
gym 61 178 s
place Food Court 9 | D | 95 176 12 11
hawker 95 176 s
mamak 95 183 s
mamak 103 177 e
place Taman 23 | T | 109 176 16 10
terrace 109 176 s
terrace 113 180 s
terrace 110 184 s
place Flats 17 | F | 130 176 9 11
flat 130 176 s*
flat 130 182 s*
place Worship Row 6 | J | 141 177 19 10
masjid 141 177 s
tokong 149 177 s
kuil 149 183 s
gereja 155 180 s
place Shophouses 18 | S | 166 177 16 10
shoplot 166 184 s
shoplot 170 184 s
shoplot 174 184 s
shoplot 178 184 s
shoplot 168 178 s
shoplot 175 178 s
place Night Out 8 | V | 184 176 13 11
futsal 184 176 s
bowling 191 177 s
cinema 191 182 s
karaoke 184 183 s
place Offices 2 | O | 199 177 15 10
office 199 177 s*
office 199 183 s*
bank 210 180 s
place School and Clinic 10 | Q | 216 179 13 8
hospital 216 179 s
school 224 179 s
place Flats 18 | F | 28 191 12 10
flat 28 192 s
flat 35 191 s
place Taman 24 | T | 47 191 12 11
terrace 47 191 s
terrace 47 196 s
terrace 47 200 s
place Food Court 10 | D | 60 193 13 10
mamak 60 193 s
hawker 66 193 s
mamak 62 199 s
place Flats 19 | F | 74 194 15 9
flat 74 194 e*
flat 80 197 s*
place Flats 20 | F | 95 197 20 6
flat 95 197 s*
flat 106 198 s*
place School and Clinic 11 | Q | 117 194 16 9
school 117 195 s*
hospital 126 194 s
place Welfare Home 2 | R | 135 194 10 9
flat 135 198 s*
welfare 137 194 s
place Park 10 | P | 165 191 14 11
gym 165 195 s
park 171 191 s
place Shophouses 19 | S | 180 193 12 10
shoplot 180 193 s
shoplot 184 193 s
shoplot 188 193 s
shoplot 180 200 s
shoplot 184 200 s
shoplot 188 200 s
place Night Out 9 | V | 197 192 13 11
cinema 197 192 s
karaoke 204 192 s
bowling 197 199 s
futsal 204 198 s
place Worship Row 7 | J | 211 191 19 10
masjid 211 191 s
tokong 219 191 s
kuil 219 197 s
gereja 225 194 s
place Factory | I | 10 210 12 8
factory 10 210 s
place Works | W | 26 207 14 9
construction 26 212 s
workshop 26 207 s
warehouse 34 207 s
place Flats 21 | F | 54 207 9 11
flat 54 207 s*
flat 54 213 s*
place Kampung 19 | K | 70 207 13 11
kampung 70 207 s
kampung 75 207 s
kampung 80 208 s
kampung 70 214 e
kampung 75 215 s
kampung 80 214 s
place Flats 22 | F | 96 208 12 10
flat 96 209 s
flat 103 208 s
place Night Out 10 | V | 110 207 13 11
cinema 110 207 s
karaoke 117 207 s
bowling 110 214 s
futsal 117 213 s
place Taman 25 | T | 130 207 13 10
terrace 130 207 s
terrace 131 211 s
terrace 130 215 s
place Flats 23 | F | 166 209 15 9
flat 166 209 e*
flat 172 212 s*
place Mall 2 | M | 183 207 9 10
mall 183 207 s*
shoplot 183 214 s
shoplot 187 214 s
place School and Clinic 12 | Q | 198 207 13 9
school 198 208 s
hospital 204 207 s
place Food Court 11 | D | 214 209 14 9
hawker 214 213 s
mamak 222 209 s
mamak 223 214 s
place Works 2 | W | 9 225 14 9
construction 9 225 s
workshop 17 230 s
warehouse 9 230 s
place Factory 2 | I | 27 222 14 10
factory 28 223 s
place Worship Row 8 | J | 68 225 19 9
tokong 68 225 s
gereja 68 231 s
masjid 74 225 s
kuil 82 228 s
place Park 11 | P | 96 223 14 11
park 96 223 s
gym 105 225 s
place Flats 24 | F | 113 222 9 11
flat 113 222 s*
flat 113 228 s*
place Taman 26 | T | 131 222 12 11
terrace 131 222 s
terrace 131 227 s
terrace 131 231 s
place Food Court 12 | D | 146 223 12 11
hawker 146 223 s
mamak 146 230 s
mamak 154 224 e
place Flats 25 | F | 182 222 9 11
flat 182 222 s*
flat 182 228 s*
place Shophouses 20 | S | 197 222 12 10
shoplot 197 222 s
shoplot 201 222 s
shoplot 205 222 s
shoplot 197 229 s
shoplot 201 229 s
shoplot 205 229 s
place Worship Row 9 | J | 211 224 19 10
masjid 211 224 s
tokong 219 224 s
kuil 219 230 s
gereja 225 227 s
place Factory 3 | I | 10 241 12 8
factory 10 241 s
place Works 3 | W | 26 238 14 9
construction 26 243 s
workshop 26 238 s
warehouse 34 238 s
place Factory 4 | I | 47 238 14 10
factory 48 239 s
place Flats 26 | F | 62 239 12 10
flat 62 240 s
flat 69 239 s
place Flats 27 | F | 95 240 15 9
flat 95 240 e*
flat 101 243 s*
place Taman 27 | T | 112 238 16 10
terrace 112 238 s
terrace 116 242 s
terrace 113 246 s
place School and Clinic 13 | Q | 130 241 13 8
hospital 130 241 s
school 138 241 s
place College and Library 3 | E | 167 238 13 10
kolej 167 238 s
library 174 238 s
hall 170 244 s
place Flats 28 | F | 182 238 9 11
flat 182 238 s*
flat 182 244 s*
place Park 12 | P | 196 238 14 11
gym 196 242 s
park 202 238 s
place Kampung 20 | K | 211 242 19 7
kampung 211 242 s
kampung 216 243 s
kampung 221 242 s
kampung 226 243 s
kampung 213 246 s
kampung 223 246 s
place Lake 3 | k | 9 254 14 11
lake 9 254 s
place Lake 4 | k | 27 253 14 11
lake 27 253 s
place Works 4 | W | 47 256 14 9
construction 47 256 s
workshop 55 261 s
warehouse 47 261 s
place Factory 5 | I | 62 257 12 8
factory 62 257 s
place Hill | m | 75 253 14 11
hill 75 253 s
place Works 5 | W | 109 256 14 9
construction 109 261 s
workshop 109 256 s
warehouse 117 256 s
place Justice Quarter | j | 127 253 15 11
police 127 253 s
jail 132 253 s
court 136 253 s
prison 127 258 s
rehab 138 258 s
place Taman 28 | T | 143 253 17 12
terrace 143 253 e
terrace 148 254 s
terrace 148 260 s
place Kampung 21 | K | 167 255 14 10
kampung 167 256 s
kampung 172 255 s
kampung 178 256 s
kampung 168 262 s
kampung 173 261 s
kampung 178 262 s
place Worship Row 10 | J | 183 253 19 10
masjid 183 253 s
tokong 191 253 s
kuil 191 259 s
gereja 197 256 s
place Flats 29 | F | 204 254 9 11
flat 204 254 s*
flat 204 260 s*
place Lake 5 | k | 9 269 14 11
lake 9 269 s
place Works 6 | W | 27 269 14 9
construction 27 269 s
workshop 35 274 s
warehouse 27 274 s
place Factory 6 | I | 52 269 14 10
factory 53 270 s
place Works 7 | W | 71 271 14 9
construction 71 276 s
workshop 71 271 s
warehouse 79 271 s
place Factory 7 | I | 96 272 12 8
factory 96 272 s
place Flats 30 | F | 110 269 12 10
flat 110 270 s
flat 117 269 s
place School and Clinic 14 | Q | 144 271 16 9
school 144 272 s*
hospital 153 271 s
place Kampung 22 | K | 166 271 17 9
kampung 166 271 e
kampung 166 276 s
kampung 172 272 s
kampung 173 277 s
kampung 179 271 s
kampung 179 276 e
place Kampung 23 | K | 184 269 13 11
kampung 184 269 s
kampung 189 269 s
kampung 194 270 s
kampung 184 276 e
kampung 189 277 s
kampung 194 276 s
place Taman 29 | T | 202 269 13 10
terrace 202 269 s
terrace 203 273 s
terrace 202 277 s
place Kampung 24 | K | 217 269 13 11
kampung 217 269 s
kampung 222 269 s
kampung 227 270 s
kampung 217 276 e
kampung 222 277 s
kampung 227 276 s
place Wood 5 | f | 8 285 14 11
forest 8 285 s
place Lake 6 | k | 25 284 14 11
lake 25 284 s
place Factory 8 | I | 41 286 14 10
factory 42 287 s
place Factory 9 | I | 77 288 12 8
factory 77 288 s
place Works 8 | W | 94 287 14 9
construction 94 287 s
workshop 102 292 s
warehouse 94 292 s
place Factory 10 | I | 109 284 14 10
factory 110 285 s
place Works 9 | W | 129 287 14 9
construction 129 292 s
workshop 129 287 s
warehouse 137 287 s
place Hill 2 | m | 145 285 14 11
hill 145 285 s
place Hill 3 | m | 166 285 14 11
hill 166 285 s
place Lake 7 | k | 182 284 14 11
lake 182 284 s
place Kampung 25 | K | 198 286 14 10
kampung 198 287 s
kampung 203 286 s
kampung 209 287 s
kampung 199 293 s
kampung 204 292 s
kampung 209 293 s
place Kampung 26 | K | 213 287 17 9
kampung 213 287 e
kampung 213 292 s
kampung 219 288 s
kampung 220 293 s
kampung 226 287 s
kampung 226 292 e
place Wood 6 | f | 8 300 14 11
forest 8 300 s
place Wood 7 | f | 24 300 14 11
forest 24 300 s
place Lake 8 | k | 44 300 14 11
lake 44 300 s
place Factory 11 | I | 60 303 12 8
factory 60 303 s
place Works 10 | W | 74 300 14 9
construction 74 300 s
workshop 82 305 s
warehouse 74 305 s
place Lake 9 | k | 109 300 14 11
lake 109 300 s
place Hill 4 | m | 129 300 14 11
hill 129 300 s
place Hill 5 | m | 145 300 14 11
hill 145 300 s
place Lake 10 | k | 165 300 14 11
lake 165 300 s
place Lake 11 | k | 180 300 14 11
lake 180 300 s
place Kampung 27 | K | 198 300 13 11
kampung 198 300 s
kampung 203 300 s
kampung 208 301 s
kampung 198 307 e
kampung 203 308 s
kampung 208 307 s
place Padi Fields 6 | A | 212 301 18 10
padi 217 301 s 13x6
kampung 212 301 s
kampung 212 306 s
kampung 221 308 s
place Hill 6 | m | 265 3 14 11
hill 265 3 s
place Hill 7 | m | 281 3 14 11
hill 281 3 s
place Golf Club | Z | 297 3 14 11
golf 297 3 s
place Lake 12 | k | 313 3 14 11
lake 313 3 s
place Bungalow Hill | B | 329 4 13 10
bungalow 329 4 s
bungalow 336 5 s
bungalow 330 10 s
bungalow 337 10 s
place Bungalow Hill 2 | B | 344 3 12 11
bungalow 344 3 e
bungalow 350 3 s
bungalow 344 10 s
bungalow 351 9 e
place Condos | C | 357 4 13 10
condo 357 4 s
condo 362 5 s
condo 367 4 s
place Hill 8 | m | 371 3 14 11
hill 371 3 s
place Bungalow Hill 3 | B | 386 3 12 11
bungalow 386 3 e
bungalow 392 3 s
bungalow 386 10 s
bungalow 393 9 e
place Golf Club 2 | Z | 399 3 14 11
golf 399 3 s
place Bungalow Hill 4 | B | 414 4 13 10
bungalow 414 4 s
bungalow 421 5 s
bungalow 415 10 s
bungalow 422 10 s
place Hill 9 | m | 428 3 14 11
hill 428 3 s
place Wood 8 | f | 443 3 14 11
forest 443 3 s
place Bungalow Hill 5 | B | 458 3 12 11
bungalow 458 3 e
bungalow 464 3 s
bungalow 458 10 s
bungalow 465 9 e
place Bungalow Hill 6 | B | 471 5 19 9
bungalow 471 5 s
bungalow 478 5 s
bungalow 485 6 s
bungalow 475 10 s
place Bungalow Hill 7 | B | 267 20 13 10
bungalow 267 20 s
bungalow 274 21 s
bungalow 268 26 s
bungalow 275 26 s
place Bungalow Hill 8 | B | 283 18 12 11
bungalow 283 18 e
bungalow 289 18 s
bungalow 283 25 s
bungalow 290 24 e
place Park 13 | P | 304 18 14 11
park 304 18 s
gym 313 20 s
place Condos 2 | C | 321 19 9 11
condo 321 19 s*
condo 321 23 s*
condo 321 27 s*
place Condos 3 | C | 337 20 14 10
condo 337 20 e*
condo 342 21 e*
condo 347 20 e*
place Bungalow Hill 9 | B | 352 21 19 9
bungalow 352 21 s
bungalow 359 21 s
bungalow 366 22 s
bungalow 356 26 s
place School and Clinic 15 | Q | 376 21 13 9
school 376 22 s
hospital 382 21 s
place Bungalow Hill 10 | B | 390 20 13 10
bungalow 390 20 s
bungalow 397 21 s
bungalow 391 26 s
bungalow 398 26 s
place Bungalow Hill 11 | B | 409 19 12 11
bungalow 409 19 e
bungalow 415 19 s
bungalow 409 26 s
bungalow 416 25 e
place Condos 4 | C | 441 21 14 9
condo 441 21 s
condo 446 21 s*
condo 446 26 s*
place Bungalow Hill 12 | B | 456 21 19 9
bungalow 456 21 s
bungalow 463 21 s
bungalow 470 22 s
bungalow 460 26 s
place Hill 10 | m | 476 18 14 11
hill 476 18 s
place Condos 5 | C | 266 35 13 10
condo 266 35 s
condo 271 36 s
condo 276 35 s
place Bungalow Hill 13 | B | 282 34 13 10
bungalow 282 34 s
bungalow 289 35 s
bungalow 283 40 s
bungalow 290 40 s
place Dining Corner | Y | 304 34 12 10
finedine 304 34 s
spa 304 40 s
lounge 312 34 s
place Condos 6 | C | 320 34 9 11
condo 320 34 s*
condo 320 38 s*
condo 320 42 s*
place Bungalow Hill 14 | B | 338 34 12 11
bungalow 338 34 e
bungalow 344 34 s
bungalow 338 41 s
bungalow 345 40 e
place Condos 7 | C | 352 34 14 10
condo 352 34 e*
condo 357 35 e*
condo 362 34 e*
place Bungalow Hill 15 | B | 384 34 19 9
bungalow 384 34 s
bungalow 391 34 s
bungalow 398 35 s
bungalow 388 39 s
place Worship Row 11 | J | 409 34 19 9
tokong 409 34 s
gereja 409 40 s
masjid 415 34 s
kuil 423 37 s
place Bungalow Hill 16 | B | 430 35 13 10
bungalow 430 35 s
bungalow 437 36 s
bungalow 431 41 s
bungalow 438 41 s
place Condos 8 | C | 445 34 14 9
condo 445 34 s
condo 450 34 s*
condo 450 39 s*
place Bungalow Hill 17 | B | 461 34 12 11
bungalow 461 34 e
bungalow 467 34 s
bungalow 461 41 s
bungalow 468 40 e
place Wood 9 | f | 475 34 14 11
forest 475 34 s
place Condos 9 | C | 266 51 13 10
condo 266 51 s
condo 271 52 s
condo 276 51 s
place School and Clinic 16 | Q | 282 53 13 8
hospital 282 53 s
school 290 53 s
place Condos 10 | C | 305 49 9 11
condo 305 49 s*
condo 305 53 s*
condo 305 57 s*
place Dining Corner 2 | Y | 318 51 11 10
lounge 318 51 s
finedine 323 51 s
spa 323 57 s
place Condos 11 | C | 337 51 14 10
condo 337 51 e*
condo 342 52 e*
condo 347 51 e*
place Park 14 | P | 352 49 14 11
gym 352 53 s
park 358 49 s
place Bungalow Hill 18 | B | 370 52 19 9
bungalow 370 52 s
bungalow 377 52 s
bungalow 384 53 s
bungalow 374 57 s
place Bungalow Hill 19 | B | 390 51 13 10
bungalow 390 51 s
bungalow 397 52 s
bungalow 391 57 s
bungalow 398 57 s
place Taman 30 | T | 410 50 12 11
terrace 410 50 s
terrace 410 55 s
terrace 410 59 s
place Condos 12 | C | 424 52 14 9
condo 424 52 s
condo 429 52 s*
condo 429 57 s*
place Bungalow Hill 20 | B | 461 50 12 11
bungalow 461 50 e
bungalow 467 50 s
bungalow 461 57 s
bungalow 468 56 e
place Golf Club 3 | Z | 475 49 14 11
golf 475 49 s
place Offices 3 | O | 265 65 16 11
office 265 65 s
office 271 66 s
bank 277 70 s
place Condos 13 | C | 283 65 13 10
condo 283 65 s
condo 288 66 s
condo 293 65 s
place Night Out 11 | V | 304 65 13 11
futsal 304 65 s
bowling 311 66 s
cinema 311 71 s
karaoke 304 72 s
place Condos 14 | C | 321 65 9 11
condo 321 65 s*
condo 321 69 s*
condo 321 73 s*
place Condos 15 | C | 338 66 14 10
condo 338 66 e*
condo 343 67 e*
condo 348 66 e*
place Worship Row 12 | J | 354 65 19 10
masjid 354 65 s
tokong 362 65 s
kuil 362 71 s
gereja 368 68 s
place Condos 16 | C | 375 67 14 9
condo 375 67 s
condo 380 67 s*
condo 380 72 s*
place College and Library 4 | E | 390 65 13 10
hall 390 65 s
library 390 70 s
kolej 397 68 s
place Condos 17 | C | 409 65 13 10
condo 409 65 s
condo 414 66 s
condo 419 65 s
place Taman 31 | T | 423 66 16 10
terrace 423 66 s
terrace 427 70 s
terrace 424 74 s
place School and Clinic 17 | Q | 444 67 16 9
school 444 68 s*
hospital 453 67 s
place Taman 32 | T | 462 65 12 11
terrace 462 65 s
terrace 462 70 s
terrace 462 74 s
place Offices 4 | O | 265 82 15 10
office 265 82 s*
office 265 88 s*
bank 276 85 s
place Tech Corner 2 | H | 282 80 14 10
techhub 292 80 s
shoplot 282 81 s
shoplot 287 81 s
shoplot 282 87 s
shoplot 286 87 s
place Condos 18 | C | 304 80 9 11
condo 304 80 s*
condo 304 84 s*
condo 304 88 s*
place Campus | U | 317 83 13 9
university 317 83 s
place Food Court 13 | D | 339 82 13 10
mamak 339 82 s
hawker 345 82 s
mamak 341 88 s
place Condos 19 | C | 354 80 14 10
condo 354 80 e*
condo 359 81 e*
condo 364 80 e*
place Dining Corner 3 | Y | 375 80 12 10
finedine 375 80 s
spa 375 86 s
lounge 383 80 s
place School and Clinic 18 | Q | 389 83 13 9
school 389 84 s
hospital 395 83 s
place Park 15 | P | 409 81 14 11
park 409 81 s
gym 418 83 s
place Condos 20 | C | 425 83 14 9
condo 425 83 s
condo 430 83 s*
condo 430 88 s*
place Taman 33 | T | 441 80 17 12
terrace 441 80 e
terrace 446 81 s
terrace 446 87 s
place Flats 31 | F | 460 83 15 9
flat 460 83 e*
flat 466 86 s*
place Mall 3 | M | 266 98 11 9
mall 266 98 s
shoplot 273 98 s
shoplot 273 104 s
place Offices 5 | O | 280 96 16 11
office 280 96 s
office 286 97 s
bank 292 101 s
place Tech Corner 3 | H | 303 96 13 10
techhub 303 96 s
shoplot 308 96 s
shoplot 312 96 s
shoplot 308 103 s
shoplot 312 103 s
place Dining Corner 4 | Y | 319 97 11 10
lounge 319 97 s
finedine 324 97 s
spa 324 103 s
place Condos 21 | C | 339 97 13 10
condo 339 97 s
condo 344 98 s
condo 349 97 s
place Taman 34 | T | 355 96 12 11
terrace 355 96 s
terrace 355 101 s
terrace 355 105 s
place Night Out 12 | V | 373 96 20 10
cinema 373 101 s
karaoke 380 102 s
bowling 387 101 s
futsal 381 96 s
place Condos 22 | C | 394 96 9 11
condo 394 96 s*
condo 394 100 s*
condo 394 104 s*
place Taman 35 | T | 409 97 16 10
terrace 409 97 s
terrace 413 101 s
terrace 410 105 s
place Worship Row 13 | J | 446 96 19 10
masjid 446 96 s
tokong 454 96 s
kuil 454 102 s
gereja 460 99 s
place Taman 36 | T | 467 96 12 11
terrace 467 96 s
terrace 467 101 s
terrace 467 105 s
place Flats 32 | F | 481 96 9 11
flat 481 96 s*
flat 481 102 s*
place Offices 6 | O | 266 113 15 10
office 266 113 s*
office 266 119 s*
bank 277 116 s
place Shophouses 21 | S | 284 111 12 10
shoplot 284 111 s
shoplot 288 111 s
shoplot 292 111 s
shoplot 284 118 s
shoplot 288 118 s
shoplot 292 118 s
place Condos 23 | C | 302 111 14 10
condo 302 111 e*
condo 307 112 e*
condo 312 111 e*
place School and Clinic 19 | Q | 318 115 13 8
hospital 318 115 s
school 326 115 s
place Park 16 | P | 338 112 14 11
gym 338 116 s
park 344 112 s
place Condos 24 | C | 354 114 14 9
condo 354 114 s
condo 359 114 s*
condo 359 119 s*
place Taman 37 | T | 390 112 12 11
terrace 390 112 s
terrace 390 117 s
terrace 390 121 s
place Condos 25 | C | 412 113 13 10
condo 412 113 s
condo 417 114 s
condo 422 113 s
place Flats 33 | F | 429 111 9 11
flat 429 111 s*
flat 429 117 s*
place Food Court 14 | D | 446 114 14 9
hawker 446 118 s
mamak 454 114 s
mamak 455 119 s
place Taman 38 | T | 462 111 17 12
terrace 462 111 e
terrace 467 112 s
terrace 467 118 s
place Condos 26 | C | 481 111 9 11
condo 481 111 s*
condo 481 115 s*
condo 481 119 s*
place Tech Corner 4 | H | 267 128 14 10
techhub 277 128 s
shoplot 267 129 s
shoplot 272 129 s
shoplot 267 135 s
shoplot 271 135 s
place Mall 4 | M | 285 127 9 10
mall 285 127 s*
shoplot 285 134 s
shoplot 289 134 s
place Offices 7 | O | 302 127 16 11
office 302 127 s
office 308 128 s
bank 314 132 s
place Dining Corner 5 | Y | 320 128 12 10
finedine 320 128 s
spa 320 134 s
lounge 328 128 s
place Shophouses 22 | S | 338 128 16 10
shoplot 338 135 s
shoplot 342 135 s
shoplot 346 135 s
shoplot 350 135 s
shoplot 340 129 s
shoplot 347 129 s
place Condos 27 | C | 355 127 14 10
condo 355 127 e*
condo 360 128 e*
condo 365 127 e*
place Flats 34 | F | 375 127 12 10
flat 375 128 s
flat 382 127 s
place College and Library 5 | E | 389 128 13 10
kolej 389 128 s
library 396 128 s
hall 392 134 s
place Taman 39 | T | 409 128 16 10
terrace 409 128 s
terrace 413 132 s
terrace 410 136 s
place Campus 2 | U | 427 127 15 10
university 428 128 s
place School and Clinic 20 | Q | 444 129 16 9
school 444 130 s*
hospital 453 129 s
place Park 17 | P | 461 127 14 11
park 461 127 s
gym 470 129 s
place Offices 8 | O | 266 144 15 10
office 266 144 s*
office 266 150 s*
bank 277 147 s
place Mall 5 | M | 284 145 11 9
mall 284 145 s
shoplot 291 145 s
shoplot 291 151 s
place Shophouses 23 | S | 302 142 15 11
shoplot 314 142 e
shoplot 314 146 e
shoplot 302 150 s
shoplot 306 150 s
shoplot 310 150 s
shoplot 306 143 s
place Night Out 13 | V | 319 143 13 11
cinema 319 143 s
karaoke 326 143 s
bowling 319 150 s
futsal 326 149 s
place Tech Corner 5 | H | 339 144 13 10
techhub 339 144 s
shoplot 344 144 s
shoplot 348 144 s
shoplot 344 151 s
shoplot 348 151 s
place Condos 28 | C | 354 145 14 9
condo 354 145 s
condo 359 145 s*
condo 359 150 s*
place Food Court 15 | D | 375 142 12 11
hawker 375 142 s
mamak 375 149 s
mamak 383 143 e
place Taman 40 | T | 390 143 12 11
terrace 390 143 s
terrace 390 148 s
terrace 390 152 s
place Worship Row 14 | J | 408 145 19 9
tokong 408 145 s
gereja 408 151 s
masjid 414 145 s
kuil 422 148 s
place Condos 29 | C | 428 142 13 10
condo 428 142 s
condo 433 143 s
condo 438 142 s
place Park 18 | P | 446 142 14 11
gym 446 146 s
park 452 142 s
place Taman 41 | T | 461 144 13 10
terrace 461 144 s
terrace 462 148 s
terrace 461 152 s
place Flats 35 | F | 475 145 15 9
flat 475 145 e*
flat 481 148 s*
place Shophouses 24 | S | 265 163 20 8
shoplot 265 168 s
shoplot 269 168 s
shoplot 273 168 s
shoplot 277 168 s
shoplot 281 168 s
shoplot 273 163 s
place Mall 6 | M | 287 160 9 10
mall 287 160 s*
shoplot 287 167 s
shoplot 291 167 s
place Dining Corner 6 | Y | 305 160 11 10
lounge 305 160 s
finedine 310 160 s
spa 310 166 s
place Condos 30 | C | 320 160 9 11
condo 320 160 s*
condo 320 164 s*
condo 320 168 s*
place Offices 9 | O | 338 160 16 11
office 338 160 s
office 344 161 s
bank 350 165 s
place Night Out 14 | V | 356 160 13 11
futsal 356 160 s
bowling 363 161 s
cinema 363 166 s
karaoke 356 167 s
place Condos 31 | C | 374 160 14 10
condo 374 160 e*
condo 379 161 e*
condo 384 160 e*
place School and Clinic 21 | Q | 390 162 13 9
school 390 163 s
hospital 396 162 s
place Taman 42 | T | 410 160 12 11
terrace 410 160 s
terrace 410 165 s
terrace 410 169 s
place Flats 36 | F | 440 165 20 6
flat 440 165 s*
flat 451 166 s*
place Shophouses 25 | S | 462 160 12 10
shoplot 462 160 s
shoplot 466 160 s
shoplot 470 160 s
shoplot 462 167 s
shoplot 466 167 s
shoplot 470 167 s
place Food Court 16 | D | 476 161 13 10
mamak 476 161 s
hawker 482 161 s
mamak 478 167 s
place Tech Corner 6 | H | 265 177 14 10
techhub 275 177 s
shoplot 265 178 s
shoplot 270 178 s
shoplot 265 184 s
shoplot 269 184 s
place Offices 10 | O | 281 175 15 10
office 281 175 s*
office 281 181 s*
bank 292 178 s
place Food Court 17 | D | 302 178 14 9
hawker 302 182 s
mamak 310 178 s
mamak 311 183 s
place Campus 3 | U | 318 178 13 9
university 318 178 s
place Condos 32 | C | 337 178 14 9
condo 337 178 s
condo 342 178 s*
condo 342 183 s*
place Taman 43 | T | 352 175 17 12
terrace 352 175 e
terrace 357 176 s
terrace 357 182 s
place Park 19 | P | 374 175 14 11
park 374 175 s
gym 383 177 s
place Condos 33 | C | 390 177 13 10
condo 390 177 s
condo 395 178 s
condo 400 177 s
place Flats 37 | F | 409 176 9 11
flat 409 176 s*
flat 409 182 s*
place Worship Row 15 | J | 420 175 19 10
masjid 420 175 s
tokong 428 175 s
kuil 428 181 s
gereja 434 178 s
place Taman 44 | T | 444 175 16 10
terrace 444 175 s
terrace 448 179 s
terrace 445 183 s
place Welfare Home 3 | R | 462 178 13 9
welfare 462 179 s
flat 470 178 s
place School and Clinic 22 | Q | 477 179 13 8
hospital 477 179 s
school 485 179 s
place Shophouses 26 | S | 267 192 16 10
shoplot 267 199 s
shoplot 271 199 s
shoplot 275 199 s
shoplot 279 199 s
shoplot 269 193 s
shoplot 276 193 s
place Condos 34 | C | 286 191 9 11
condo 286 191 s*
condo 286 195 s*
condo 286 199 s*
place Mall 7 | M | 301 191 11 9
mall 301 191 s
shoplot 308 191 s
shoplot 308 197 s
place Worship Row 16 | J | 313 192 19 10
masjid 313 192 s
tokong 321 192 s
kuil 321 198 s
gereja 327 195 s
place Condos 35 | C | 338 192 14 10
condo 338 192 e*
condo 343 193 e*
condo 348 192 e*
place Taman 45 | T | 375 191 13 10
terrace 375 191 s
terrace 376 195 s
terrace 375 199 s
place Flats 38 | F | 390 192 12 10
flat 390 193 s
flat 397 192 s
place School and Clinic 23 | Q | 409 193 16 9
school 409 194 s*
hospital 418 193 s
place Taman 46 | T | 427 191 12 11
terrace 427 191 s
terrace 427 196 s
terrace 427 200 s
place Taman 47 | T | 458 192 16 10
terrace 458 192 s
terrace 462 196 s
terrace 459 200 s
place Flats 39 | F | 475 191 15 9
flat 475 191 e*
flat 481 194 s*
place Condos 36 | C | 266 209 14 9
condo 266 209 s
condo 271 209 s*
condo 271 214 s*
place College and Library 6 | E | 283 206 13 10
hall 283 206 s
library 283 211 s
kolej 290 209 s
place Park 20 | P | 298 207 14 11
gym 298 211 s
park 304 207 s
place Taman 48 | T | 314 206 17 12
terrace 314 206 e
terrace 319 207 s
terrace 319 213 s
place Food Court 18 | D | 338 206 12 11
hawker 338 206 s
mamak 338 213 s
mamak 346 207 e
place Condos 37 | C | 352 208 13 10
condo 352 208 s
condo 357 209 s
condo 362 208 s
place Night Out 15 | V | 367 206 20 10
cinema 367 211 s
karaoke 374 212 s
bowling 381 211 s
futsal 375 206 s
place Shophouses 27 | S | 388 207 15 11
shoplot 400 207 e
shoplot 400 211 e
shoplot 388 215 s
shoplot 392 215 s
shoplot 396 215 s
shoplot 392 208 s
place Condos 38 | C | 410 207 9 11
condo 410 207 s*
condo 410 211 s*
condo 410 215 s*
place Flats 40 | F | 422 206 9 11
flat 422 206 s*
flat 422 212 s*
place Taman 49 | T | 434 208 16 10
terrace 434 208 s
terrace 438 212 s
terrace 435 216 s
place Worship Row 17 | J | 453 209 19 9
tokong 453 209 s
gereja 453 215 s
masjid 459 209 s
kuil 467 212 s
place School and Clinic 24 | Q | 266 224 13 9
school 266 225 s
hospital 272 224 s
place Condos 39 | C | 282 222 14 10
condo 282 222 e*
condo 287 223 e*
condo 292 222 e*
place Flats 41 | F | 304 222 9 11
flat 304 222 s*
flat 304 228 s*
place Taman 50 | T | 337 222 12 11
terrace 337 222 s
terrace 337 227 s
terrace 337 231 s
place Campus 4 | U | 350 222 15 10
university 351 223 s
place Flats 42 | F | 370 222 12 10
flat 370 223 s
flat 377 222 s
place Shophouses 28 | S | 383 225 20 8
shoplot 383 230 s
shoplot 387 230 s
shoplot 391 230 s
shoplot 395 230 s
shoplot 399 230 s
shoplot 391 225 s
place Park 21 | P | 409 222 14 11
park 409 222 s
gym 418 224 s
place Taman 51 | T | 424 222 16 10
terrace 424 222 s
terrace 428 226 s
terrace 425 230 s
place Flats 43 | F | 445 222 15 9
flat 445 222 e*
flat 451 225 s*
place Food Court 19 | D | 477 222 13 10
mamak 477 222 s
hawker 483 222 s
mamak 479 228 s
place Taman 52 | T | 267 238 12 11
terrace 267 238 s
terrace 267 243 s
terrace 267 247 s
place Shophouses 29 | S | 283 237 12 10
shoplot 283 237 s
shoplot 287 237 s
shoplot 291 237 s
shoplot 283 244 s
shoplot 287 244 s
shoplot 291 244 s
place Condos 40 | C | 303 240 14 9
condo 303 240 s
condo 308 240 s*
condo 308 245 s*
place Food Court 20 | D | 318 240 14 9
hawker 318 244 s
mamak 326 240 s
mamak 327 245 s
place Worship Row 18 | J | 338 239 19 10
masjid 338 239 s
tokong 346 239 s
kuil 346 245 s
gereja 352 242 s
place Taman 53 | T | 359 237 12 11
terrace 359 237 s
terrace 359 242 s
terrace 359 246 s
place Condos 41 | C | 389 237 13 10
condo 389 237 s
condo 394 238 s
condo 399 237 s
place School and Clinic 25 | Q | 409 241 13 8
hospital 409 241 s
school 417 241 s
place Flats 44 | F | 424 243 20 6
flat 424 243 s*
flat 435 244 s*
place Works 11 | W | 446 240 14 9
construction 446 245 s
workshop 446 240 s
warehouse 454 240 s
place Factory 12 | I | 461 239 14 10
factory 462 240 s
place Works 12 | W | 476 240 14 9
construction 476 240 s
workshop 484 245 s
warehouse 476 245 s
place Flats 45 | F | 268 253 9 11
flat 268 253 s*
flat 268 259 s*
place Taman 54 | T | 282 253 12 11
terrace 282 253 s
terrace 282 258 s
terrace 282 262 s
place Park 22 | P | 303 253 14 11
gym 303 257 s
park 309 253 s
place Night Out 16 | V | 319 253 13 11
cinema 319 253 s
karaoke 326 253 s
bowling 319 260 s
futsal 326 259 s
place Condos 42 | C | 339 253 9 11
condo 339 253 s*
condo 339 257 s*
condo 339 261 s*
place Taman 55 | T | 351 253 16 10
terrace 351 253 s
terrace 355 257 s
terrace 352 261 s
place College and Library 7 | E | 374 253 13 10
kolej 374 253 s
library 381 253 s
hall 377 259 s
place Flats 46 | F | 390 254 12 10
flat 390 255 s
flat 397 254 s
place Taman 56 | T | 426 253 12 11
terrace 426 253 s
terrace 426 258 s
terrace 426 262 s
place Works 13 | W | 445 253 14 9
construction 445 258 s
workshop 445 253 s
warehouse 453 253 s
place Factory 13 | I | 461 256 12 8
factory 461 256 s
place Lake 13 | k | 266 269 14 11
lake 266 269 s
place Lake 14 | k | 283 268 14 11
lake 283 268 s
place Taman 57 | T | 303 268 12 11
terrace 303 268 s
terrace 303 273 s
terrace 303 277 s
place Flats 47 | F | 317 271 15 9
flat 317 271 e*
flat 323 274 s*
place School and Clinic 26 | Q | 338 271 16 9
school 338 272 s*
hospital 347 271 s
place Food Court 21 | D | 356 268 12 11
hawker 356 268 s
mamak 356 275 s
mamak 364 269 e
place Works 14 | W | 373 271 14 9
construction 373 271 s
workshop 381 276 s
warehouse 373 276 s
place Justice Quarter 2 | j | 409 269 15 11
prison 415 269 s
rehab 409 269 s
police 409 276 s
jail 414 276 s
court 418 276 s
place Flats 48 | F | 426 274 20 6
flat 426 274 s*
flat 437 275 s*
place Factory 14 | I | 448 270 14 10
factory 449 271 s
place Works 15 | W | 463 271 14 9
construction 463 276 s
workshop 463 271 s
warehouse 471 271 s
place Factory 15 | I | 478 272 12 8
factory 478 272 s
place Lake 15 | k | 265 284 14 11
lake 265 284 s
place Lake 16 | k | 281 284 14 11
lake 281 284 s
place Worship Row 19 | J | 297 285 19 10
masjid 297 285 s
tokong 305 285 s
kuil 305 291 s
gereja 311 288 s
place Flats 49 | F | 339 284 9 11
flat 339 284 s*
flat 339 290 s*
place Taman 58 | T | 351 285 16 10
terrace 351 285 s
terrace 355 289 s
terrace 352 293 s
place Park 23 | P | 374 284 14 11
park 374 284 s
gym 383 286 s
place Taman 59 | T | 390 284 12 11
terrace 390 284 s
terrace 390 289 s
terrace 390 293 s
place Works 16 | W | 425 286 14 9
construction 425 286 s
workshop 433 291 s
warehouse 425 291 s
place Factory 16 | I | 444 285 14 10
factory 445 286 s
place Justice Quarter 3 | j | 460 284 15 11
police 460 284 s
jail 465 284 s
court 469 284 s
prison 460 289 s
rehab 471 289 s
place Hill 11 | m | 476 284 14 11
hill 476 284 s
place Hill 12 | m | 266 300 14 11
hill 266 300 s
place Hill 13 | m | 283 299 14 11
hill 283 299 s
place Welfare Home 4 | R | 304 302 10 9
flat 304 306 s*
welfare 306 302 s
place Wood 10 | f | 317 300 14 11
forest 317 300 s
place Wood 11 | f | 338 300 14 11
forest 338 300 s
place Lake 17 | k | 354 299 14 11
lake 354 299 s
place Lake 18 | k | 373 299 14 11
lake 373 299 s
place Hill 14 | m | 389 300 14 11
hill 389 300 s
place Hill 15 | m | 409 300 14 11
hill 409 300 s
place Hill 16 | m | 425 299 14 11
hill 425 299 s
place Works 17 | W | 445 302 14 9
construction 445 307 s
workshop 445 302 s
warehouse 453 302 s
place Factory 17 | I | 461 303 12 8
factory 461 303 s

# plots the town grows on, in the order they are built
grow 145 112 palm
grow 146 191 scrub
grow 166 223 forest
grow 145 207 palm
grow 111 97 scrub
grow 215 253 forest
grow 145 238 palm
grow 199 3 scrub
grow 71 176 forest
grow 145 34 palm
grow 95 66 scrub
grow 128 269 forest
grow 316 222 palm
grow 7 128 scrub
grow 354 191 forest
grow 94 254 palm
grow 75 238 scrub
grow 75 50 forest
grow 374 111 palm
grow 50 222 scrub
grow 10 192 forest
grow 16 81 palm
grow 60 35 scrub
grow 75 19 forest
grow 424 160 palm
grow 94 300 scrub
grow 318 284 forest
grow 61 284 palm
grow 373 238 scrub
grow 427 96 forest
grow 368 34 palm
grow 443 191 scrub
grow 476 127 forest
grow 389 269 palm
grow 410 253 scrub
grow 475 207 forest
grow 462 222 palm
grow 476 81 scrub
grow 445 49 forest
grow 409 284 palm
grow 422 18 scrub
grow 476 65 forest
grow 475 253 palm
grow 475 299 scrub

# trees
palm 255.4 5.4
bush 239.4 6.4
bush 255.4 9.4
palm 239.4 11.4
palm 254.4 14.4
bush 238.4 15.4
bush 254.4 18.4
palm 238.4 20.4
palm 253.4 23.4
bush 237.4 24.4
bush 253.4 27.4
palm 237.4 29.4
bush 252.4 36.4
palm 236.4 38.4
palm 252.4 41.4
bush 236.4 42.4
bush 251.4 45.4
palm 251.4 50.4
bush 251.4 54.4
palm 251.4 59.4
bush 250.4 63.4
palm 251.4 68.4
bush 251.4 72.4
palm 251.4 77.4
bush 251.4 81.4
palm 236.4 83.4
palm 252.4 86.4
bush 236.4 87.4
bush 252.4 90.4
palm 237.4 92.4
palm 253.4 95.4
bush 237.4 96.4
bush 253.4 99.4
palm 238.4 101.4
palm 254.4 104.4
bush 238.4 105.4
bush 254.4 108.4
palm 239.4 110.4
palm 255.4 113.4
bush 239.4 114.4
bush 256.4 117.4
palm 240.4 119.4
palm 256.4 122.4
palm 241.4 128.4
palm 258.4 131.4
bush 242.4 132.4
bush 258.4 135.4
palm 242.4 137.4
bush 243.4 141.4
palm 243.4 146.4
bush 243.4 150.4
palm 244.4 164.4
bush 244.4 168.4
palm 244.4 173.4
bush 245.4 177.4
palm 244.4 182.4
bush 244.4 186.4
palm 244.4 191.4
bush 244.4 195.4
palm 243.4 200.4
bush 243.4 204.4
palm 243.4 209.4
palm 258.4 212.4
bush 242.4 213.4
bush 258.4 216.4
palm 242.4 218.4
palm 257.4 221.4
bush 241.4 222.4
bush 257.4 225.4
palm 241.4 227.4
palm 256.4 230.4
bush 240.4 231.4
bush 256.4 234.4
palm 239.4 236.4
palm 255.4 239.4
bush 239.4 240.4
bush 254.4 243.4
palm 238.4 245.4
palm 253.4 248.4
bush 237.4 249.4
bush 253.4 252.4
palm 237.4 254.4
palm 253.4 257.4
bush 237.4 258.4
bush 252.4 261.4
palm 236.4 263.4
palm 252.4 266.4
bush 237.4 267.4
bush 253.4 270.4
palm 237.4 272.4
palm 253.4 275.4
bush 237.4 276.4
bush 253.4 279.4
palm 253.4 284.4
bush 237.4 285.4
bush 254.4 288.4
palm 238.4 290.4
palm 254.4 293.4
bush 238.4 294.4
bush 254.4 297.4
palm 238.4 299.4
palm 255.4 302.4
bush 239.4 303.4
bush 255.4 306.4
palm 239.4 308.4
palm 255.4 311.4
bush 239.4 312.4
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
rain 3.5 4.5
rain 23.5 4.5
rain 40.3 4.3
rain 79.3 4.3
rain 83.5 4.5
palm 91.4 4.5
rain 100.3 4.3
palm 112.4 4.5
palm 151.4 4.5
rain 159.3 4.3
rain 179.3 4.3
rain 183.5 4.5
palm 191.4 4.5
rain 224.5 4.5
palm 231.4 4.5
rain 259.3 4.3
rain 263.5 4.5
rain 484.5 4.5
palm 491.4 4.5
rain 1.5 7.5
rain 5.3 7.3
rain 62.5 8.6
palm 74.4 7.5
rain 86.3 7.3
palm 93.4 7.5
rain 146.3 7.3
rain 162.5 8.6
rain 166.3 7.3
rain 182.5 7.5
rain 185.3 7.3
palm 193.4 7.5
palm 233.4 7.5
rain 261.5 7.5
rain 342.5 7.5
palm 493.4 7.5
rain 3.3 10.4
rain 23.3 10.4
palm 40.4 10.5
palm 80.4 10.5
palm 219.4 10.5
rain 235.5 10.6
palm 259.4 10.5
rain 263.3 10.4
rain 483.3 10.4
palm 235.4 16.4
rain 259.5 16.6
palm 1.4 19.4
rain 53.5 19.6
rain 209.3 19.4
rain 213.5 19.6
rain 273.5 19.6
palm 281.4 19.4
palm 301.4 19.4
palm 341.4 19.4
rain 353.5 19.6
palm 361.4 19.4
rain 369.3 19.4
palm 381.4 19.4
palm 401.4 19.4
palm 441.4 19.4
rain 449.3 19.4
rain 453.5 19.6
palm 461.4 19.4
rain 469.3 19.4
rain 473.5 19.6
rain 494.5 19.6
palm 64.4 23.4
palm 103.4 23.4
rain 132.5 22.6
rain 256.3 22.4
palm 264.4 22.4
rain 295.3 22.4
rain 331.5 22.6
rain 25.5 26.6
rain 34.3 26.4
rain 54.3 25.4
palm 69.4 25.4
rain 133.3 25.4
rain 165.5 25.6
rain 213.3 26.4
palm 229.4 26.4
rain 265.5 25.6
rain 494.3 25.4
rain 1.3 31.4
rain 19.3 34.3
rain 23.5 34.5
palm 31.4 34.4
rain 99.3 34.3
rain 103.5 34.5
palm 111.4 34.4
rain 119.3 34.3
rain 123.5 34.5
palm 171.4 34.4
rain 179.3 34.3
rain 183.5 34.5
palm 191.4 34.4
rain 219.3 34.3
rain 223.5 34.5
rain 259.3 34.3
rain 264.5 34.5
palm 271.4 34.4
rain 280.3 34.3
palm 331.4 34.4
rain 423.5 34.5
rain 439.3 34.3
rain 443.5 34.5
rain 1.5 37.5
rain 21.5 37.5
rain 25.3 37.3
palm 33.4 37.4
palm 94.4 37.4
rain 105.3 37.3
palm 133.4 38.4
rain 141.5 38.5
rain 165.3 37.3
palm 173.4 37.4
rain 181.5 37.5
palm 214.4 37.4
rain 301.5 37.5
palm 473.4 37.4
palm 494.4 37.4
palm 99.4 41.4
rain 104.3 40.3
rain 215.5 40.5
palm 219.4 41.4
rain 223.3 41.3
rain 255.5 40.5
palm 259.4 40.4
rain 264.3 40.3
palm 280.4 40.4
rain 296.5 40.5
rain 383.3 40.3
rain 395.5 40.5
palm 399.4 41.4
palm 15.4 47.4
rain 19.5 46.5
palm 36.4 46.4
palm 235.4 46.4
palm 255.4 46.4
rain 259.5 46.5
palm 1.4 49.4
rain 9.3 49.3
rain 13.5 50.5
palm 21.4 49.4
rain 29.3 49.3
rain 33.5 49.5
rain 109.3 50.3
palm 141.4 50.4
rain 169.3 50.3
rain 173.5 50.5
palm 181.4 50.4
rain 214.5 50.5
palm 221.4 50.4
rain 229.3 50.3
rain 254.5 49.5
rain 269.3 49.3
rain 273.5 49.5
palm 281.4 49.4
rain 289.3 49.3
rain 293.5 49.5
palm 301.4 49.4
palm 321.4 49.4
rain 329.3 49.3
palm 341.4 49.4
rain 349.3 49.3
rain 353.5 49.5
rain 370.3 49.3
rain 373.5 49.5
palm 381.4 49.4
rain 389.3 49.3
rain 393.5 49.5
palm 401.4 49.4
rain 429.3 49.3
rain 433.5 49.5
rain 473.5 49.5
rain 494.5 49.5
rain 16.3 52.3
palm 43.4 52.4
rain 111.5 53.5
rain 172.5 53.5
rain 176.3 52.3
palm 184.4 52.4
palm 203.4 53.4
rain 211.5 53.5
rain 235.3 52.3
rain 255.3 52.3
palm 264.4 52.4
rain 296.3 52.3
palm 303.4 52.4
rain 315.3 52.3
rain 331.5 52.5
rain 411.5 53.5
palm 443.4 52.4
palm 10.4 55.4
rain 65.5 55.5
rain 73.3 55.3
rain 94.3 55.3
rain 145.5 55.5
palm 149.4 55.4
rain 153.3 55.3
rain 214.3 55.3
palm 229.4 55.4
rain 254.3 55.3
palm 330.4 55.4
rain 466.5 55.5
rain 473.3 55.3
rain 494.3 55.3
rain 1.3 61.3
palm 11.4 65.5
rain 19.3 65.3
rain 23.5 65.5
palm 51.4 65.5
rain 59.3 65.3
rain 63.5 65.5
palm 71.4 65.5
rain 140.3 65.3
rain 143.5 65.5
palm 151.4 65.5
rain 159.3 65.3
palm 191.4 65.5
rain 200.3 65.3
rain 203.5 65.5
palm 211.4 65.5
rain 259.3 64.3
rain 279.3 65.3
rain 319.3 65.3
palm 331.4 65.5
rain 343.5 65.5
palm 352.4 65.5
palm 371.4 65.5
rain 379.3 65.3
rain 383.5 65.5
rain 399.3 65.3
rain 443.5 65.5
palm 451.4 65.5
rain 459.3 65.3
rain 1.5 67.5
rain 6.3 67.3
rain 26.3 67.3
rain 41.5 67.5
rain 66.3 67.3
palm 73.4 68.5
palm 114.4 67.5
rain 165.3 67.3
palm 254.4 67.5
rain 281.5 68.5
rain 301.5 67.5
rain 461.5 68.5
rain 465.3 68.3
palm 473.4 68.5
palm 494.4 67.5
rain 35.5 70.5
rain 56.5 70.5
rain 115.5 70.5
palm 119.4 70.5
rain 123.3 70.3
rain 175.5 70.5
palm 200.4 70.5
rain 215.5 70.5
rain 223.3 71.3
rain 235.5 70.5
rain 255.5 70.5
palm 259.4 70.5
palm 319.4 70.5
rain 423.3 70.3
rain 31.3 76.3
palm 36.4 76.5
rain 39.5 76.5
rain 51.3 76.3
palm 56.4 76.5
palm 115.4 76.5
rain 119.5 76.5
rain 159.5 76.5
rain 179.5 76.5
rain 200.5 76.5
palm 215.4 76.5
palm 235.4 76.5
palm 255.4 76.5
rain 259.5 76.5
palm 1.4 79.5
rain 254.5 79.5
rain 269.3 80.3
rain 273.5 80.5
palm 301.4 80.5
rain 314.5 80.5
palm 321.4 80.5
rain 329.3 80.3
palm 341.4 80.5
rain 349.3 80.3
rain 373.5 80.5
rain 389.3 80.3
rain 393.5 80.5
palm 401.4 80.5
palm 421.4 80.5
rain 429.3 80.3
rain 433.5 80.5
palm 461.4 80.5
rain 469.3 80.3
rain 473.5 80.5
rain 494.5 79.5
rain 35.3 82.3
palm 43.4 82.5
rain 51.5 82.5
rain 55.3 82.3
rain 131.5 82.5
rain 171.5 82.5
rain 255.3 82.3
rain 276.3 82.3
rain 315.3 83.3
rain 331.5 83.5
palm 444.4 82.5
rain 471.5 83.5
rain 94.3 85.3
rain 165.5 85.5
rain 185.5 86.5
palm 189.4 86.5
rain 193.3 86.3
rain 214.3 85.3
rain 286.5 85.5
rain 314.3 86.3
rain 373.3 85.3
rain 445.5 85.5
palm 449.4 85.5
rain 453.3 85.3
rain 494.3 85.3
rain 1.3 91.3
rain 61.3 91.3
rain 69.5 91.5
palm 85.4 91.5
rain 109.5 91.5
rain 121.3 91.3
palm 125.4 91.5
palm 145.4 91.5
palm 165.4 91.5
rain 169.5 91.5
rain 181.3 91.3
rain 229.5 91.5
rain 281.3 91.3
rain 290.5 91.5
rain 301.3 91.3
rain 349.5 91.5
rain 361.3 91.3
palm 365.4 91.5
rain 381.3 91.3
rain 421.3 91.3
palm 445.4 91.5
rain 449.5 91.5
rain 259.3 94.3
rain 1.5 97.5
rain 6.3 97.3
rain 22.5 97.5
rain 25.3 97.3
palm 33.4 97.5
rain 41.5 97.5
rain 45.3 97.3
palm 53.4 97.5
rain 61.5 97.5
rain 65.3 97.3
palm 73.4 97.5
palm 94.4 97.5
rain 141.5 97.5
rain 145.3 97.3
palm 153.4 97.5
rain 165.3 97.3
palm 173.4 97.5
rain 181.5 97.5
rain 201.5 97.5
rain 205.3 97.3
palm 213.4 97.5
rain 225.3 97.3
palm 293.4 97.5
rain 301.5 97.5
palm 353.4 97.5
palm 373.4 97.5
rain 422.5 97.5
rain 425.3 97.3
rain 461.5 97.5
rain 465.3 97.3
palm 494.4 97.5
palm 19.4 100.5
rain 35.5 100.5
palm 39.4 100.5
rain 43.3 100.3
rain 56.5 100.5
palm 59.4 100.5
rain 63.3 100.3
rain 75.5 100.5
palm 79.4 101.5
rain 83.3 100.3
rain 144.3 100.3
palm 159.4 100.5
rain 183.3 100.3
rain 195.5 100.5
palm 200.4 100.5
rain 203.3 100.3
rain 215.5 100.5
rain 224.3 100.3
rain 235.5 100.5
rain 256.5 100.5
palm 259.4 100.5
rain 264.3 100.3
rain 316.5 100.5
rain 40.5 106.5
palm 75.4 106.5
rain 79.5 107.5
rain 99.5 107.5
rain 131.3 107.3
palm 136.4 107.5
rain 139.5 107.5
palm 195.4 106.5
palm 235.4 106.5
rain 259.5 106.5
rain 291.3 106.3
palm 296.4 106.5
rain 331.3 106.3
rain 379.5 107.5
rain 392.3 106.3
rain 451.3 106.3
rain 460.5 106.5
palm 1.4 109.5
rain 373.5 109.5
palm 382.4 109.5
rain 389.3 109.3
rain 393.5 109.5
palm 401.4 109.5
rain 494.5 109.5
palm 23.4 112.5
rain 31.5 112.5
rain 35.3 112.3
palm 43.4 112.5
rain 55.3 112.3
palm 63.4 112.5
rain 71.5 112.5
rain 175.3 112.3
rain 235.3 112.3
palm 264.4 112.5
rain 316.3 112.3
palm 323.4 112.5
rain 331.5 112.5
rain 355.3 112.3
palm 363.4 112.5
rain 416.3 112.3
rain 451.5 112.5
rain 455.3 112.3
rain 6.5 115.5
rain 25.5 115.5
palm 29.4 115.5
rain 33.3 115.3
rain 45.5 115.5
rain 53.3 115.3
palm 70.4 115.5
rain 94.3 115.3
palm 109.4 115.5
rain 285.5 116.5
palm 289.4 116.5
rain 293.3 116.3
palm 389.4 115.5
rain 393.3 115.3
palm 409.4 115.5
rain 426.5 115.5
rain 445.5 115.5
palm 449.4 115.5
rain 466.5 115.5
palm 469.4 115.5
rain 473.3 116.3
rain 494.3 115.3
rain 1.3 121.3
palm 6.4 121.5
rain 21.3 121.3
palm 25.4 121.5
rain 41.3 121.3
palm 45.4 121.5
rain 70.5 121.5
rain 109.5 121.5
rain 122.3 122.3
rain 129.5 121.5
rain 141.3 121.3
rain 210.5 122.5
palm 225.4 121.5
rain 229.5 121.5
rain 281.3 121.3
rain 301.3 121.3
palm 305.4 121.5
rain 309.5 122.5
rain 409.5 121.5
palm 426.4 121.5
palm 465.4 121.5
rain 469.5 121.5
rain 1.5 127.5
rain 41.5 127.5
rain 45.3 127.3
palm 53.4 127.5
rain 66.3 127.3
palm 94.4 127.5
rain 101.5 127.5
rain 105.3 127.3
palm 113.4 127.5
palm 133.4 127.5
rain 181.5 127.5
rain 185.3 127.3
palm 193.4 127.5
rain 201.5 127.5
rain 205.3 127.3
palm 213.4 127.5
rain 265.3 127.3
palm 273.4 127.5
rain 282.5 127.5
palm 313.4 127.5
rain 341.5 127.5
rain 345.3 127.3
palm 353.4 127.5
palm 373.4 127.5
rain 422.5 127.5
rain 425.3 127.3
rain 442.5 127.5
rain 445.3 127.3
palm 453.4 127.5
palm 473.4 127.5
palm 494.4 127.5
rain 23.3 130.4
rain 35.5 130.6
rain 55.5 130.6
rain 75.5 130.6
palm 79.4 131.5
rain 115.5 130.6
rain 135.5 130.6
palm 220.4 130.5
rain 235.5 130.6
palm 239.4 131.5
rain 264.3 130.4
rain 283.3 130.4
rain 295.5 130.6
rain 315.5 130.6
rain 423.3 130.4
palm 75.4 136.5
rain 79.5 137.6
palm 95.4 137.5
rain 131.3 136.4
palm 235.4 136.5
rain 239.5 136.6
palm 295.4 136.5
palm 355.4 137.5
rain 399.5 136.6
rain 451.3 136.4
rain 471.3 137.4
palm 1.4 139.5
rain 494.5 139.6
palm 3.4 143.5
rain 11.5 143.6
palm 23.4 143.5
rain 31.5 143.6
rain 35.3 143.4
rain 51.5 143.6
palm 63.4 143.5
rain 71.5 143.6
rain 75.3 143.4
palm 83.4 143.5
rain 95.3 143.4
palm 103.4 143.5
rain 111.5 143.6
rain 131.5 143.6
palm 183.4 143.5
rain 191.5 143.6
rain 195.3 143.4
palm 224.4 143.5
rain 235.3 142.4
palm 264.4 142.5
rain 271.5 142.6
rain 275.3 142.4
palm 283.4 142.5
rain 291.5 142.6
rain 295.3 142.4
palm 303.4 142.5
rain 311.5 142.6
palm 343.4 142.5
rain 351.5 142.6
rain 355.3 142.4
palm 363.4 142.5
rain 411.5 142.6
rain 415.3 142.4
palm 423.4 142.5
palm 463.4 142.5
rain 471.5 142.6
rain 475.3 142.4
palm 483.4 142.5
rain 6.5 145.6
rain 14.3 145.4
rain 45.5 146.6
rain 66.5 145.6
palm 69.4 146.5
rain 73.3 146.4
rain 86.5 145.6
palm 109.4 146.5
rain 114.3 145.4
palm 129.4 146.5
rain 186.5 145.6
rain 194.3 146.4
rain 373.3 145.4
palm 389.4 146.5
rain 393.3 146.4
rain 425.5 145.6
rain 485.5 145.6
palm 489.4 145.5
rain 494.3 145.4
rain 1.3 151.4
palm 45.4 151.5
rain 62.3 151.4
palm 65.4 151.5
rain 82.3 152.4
palm 85.4 151.5
palm 146.4 151.5
rain 229.5 152.6
rain 282.3 151.4
rain 381.3 151.4
palm 385.4 151.5
rain 15.5 160.6
palm 19.4 160.5
rain 23.3 160.4
rain 55.5 160.6
palm 59.4 160.5
rain 63.3 160.4
rain 75.5 160.6
palm 79.4 160.5
rain 83.3 160.4
palm 119.4 160.5
rain 143.3 160.4
rain 155.5 160.6
palm 159.4 160.5
palm 179.4 160.5
rain 183.3 160.4
rain 195.5 160.6
rain 203.3 160.4
rain 215.5 160.6
palm 219.4 160.5
rain 223.3 160.4
rain 235.5 160.6
palm 239.4 160.5
rain 243.3 160.4
rain 264.3 160.4
rain 275.5 160.6
palm 279.4 160.5
rain 283.3 160.4
rain 303.3 160.4
rain 395.5 160.6
palm 399.4 160.5
palm 439.4 160.5
rain 443.3 160.4
rain 455.5 160.6
palm 459.4 160.5
palm 76.4 166.5
rain 111.3 166.4
palm 115.4 166.5
rain 119.5 166.6
rain 179.5 166.6
rain 192.3 166.4
palm 195.4 166.5
rain 219.5 167.6
palm 235.4 166.5
rain 239.5 166.6
rain 271.3 166.4
rain 279.5 166.6
palm 296.4 167.5
rain 331.3 166.4
palm 475.4 166.5
palm 1.4 169.5
rain 34.5 170.6
palm 41.4 169.5
rain 49.3 169.4
palm 241.4 169.5
palm 301.4 169.5
rain 330.3 169.4
rain 349.3 170.4
rain 354.5 170.6
rain 373.5 170.6
rain 489.3 169.4
rain 494.5 169.6
rain 235.3 172.4
rain 6.5 176.6
palm 9.4 176.5
rain 13.3 176.4
rain 25.5 176.6
palm 49.4 176.5
rain 65.5 176.6
palm 69.4 176.5
rain 86.5 176.6
rain 165.5 176.6
palm 169.4 176.5
rain 173.3 176.4
palm 210.4 176.5
rain 213.3 176.4
rain 225.5 176.6
palm 229.4 176.5
rain 265.5 175.6
palm 269.4 175.5
rain 273.3 175.4
rain 293.3 175.4
rain 305.5 175.6
palm 309.4 175.5
rain 313.3 175.4
rain 325.5 175.6
palm 329.4 175.5
rain 345.5 175.6
palm 349.4 175.5
rain 385.5 175.6
palm 389.4 175.5
rain 393.3 175.4
rain 434.3 175.4
rain 465.5 175.6
palm 469.4 175.5
rain 473.3 175.4
rain 485.5 175.6
palm 489.4 175.5
rain 494.3 175.4
rain 1.3 181.4
palm 6.4 181.5
rain 49.5 181.6
rain 69.5 181.6
palm 86.4 181.5
rain 101.3 182.4
rain 109.5 181.6
palm 165.4 181.5
rain 181.3 181.4
rain 241.3 181.4
rain 269.5 182.6
palm 445.4 181.5
rain 104.5 184.6
rain 123.5 184.6
rain 159.3 184.4
rain 239.3 184.4
palm 292.4 184.5
rain 359.3 185.4
rain 383.5 185.6
rain 419.3 185.4
rain 443.5 184.6
rain 459.3 184.4
rain 463.5 184.6
rain 1.5 187.6
palm 373.4 187.5
rain 381.5 188.6
rain 386.3 187.4
palm 393.4 187.5
rain 401.5 188.6
palm 494.4 187.5
palm 60.4 191.5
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
palm 180.4 191.5
rain 183.3 191.4
rain 235.5 191.6
palm 239.4 191.5
rain 264.3 191.4
rain 275.5 191.6
palm 279.4 191.5
rain 283.3 191.4
rain 296.5 191.6
rain 343.3 191.4
rain 395.5 190.6
rain 415.5 191.6
palm 419.4 191.5
rain 423.3 191.4
rain 483.3 191.4
rain 111.3 196.4
palm 115.4 196.5
palm 135.4 196.5
palm 235.4 196.5
rain 239.5 196.6
palm 275.4 197.5
rain 280.5 197.6
palm 296.4 196.5
rain 459.5 196.6
palm 1.4 199.5
palm 41.4 199.5
rain 69.3 200.4
rain 229.3 199.4
rain 329.3 200.4
rain 373.5 199.6
rain 409.3 200.4
rain 473.5 199.6
palm 481.4 200.5
rain 489.3 200.4
rain 494.5 199.6
rain 32.5 202.6
rain 35.3 202.4
rain 72.5 202.6
rain 116.3 202.4
palm 123.4 202.5
rain 211.5 202.6
rain 215.3 202.4
palm 223.4 202.5
rain 235.3 202.4
rain 265.5 206.6
palm 269.4 206.5
rain 273.3 206.4
palm 290.4 206.5
rain 293.3 206.4
rain 353.3 206.4
rain 365.5 206.6
palm 369.4 206.5
rain 373.3 206.4
rain 385.5 206.6
palm 389.4 206.5
rain 393.3 206.4
rain 433.3 206.4
rain 445.5 206.6
palm 449.4 206.5
rain 453.3 206.4
rain 465.5 206.6
palm 469.4 206.5
rain 473.3 206.4
rain 494.3 205.4
rain 1.3 211.4
palm 6.4 211.5
rain 41.3 211.4
rain 49.5 211.6
palm 65.4 211.5
rain 69.5 212.6
palm 85.4 211.5
rain 129.5 211.6
rain 229.5 211.6
rain 281.3 211.4
rain 321.3 211.4
palm 325.4 211.5
rain 329.5 211.6
rain 389.5 211.6
rain 23.5 214.6
palm 51.4 214.5
rain 64.5 214.6
rain 84.5 214.6
rain 143.5 214.6
palm 212.4 214.5
rain 239.3 214.4
rain 264.5 214.6
rain 344.5 214.6
rain 420.3 214.4
palm 432.4 214.5
palm 451.4 214.5
rain 1.5 217.6
rain 6.3 217.4
rain 25.3 217.4
rain 41.5 217.6
rain 65.3 217.4
rain 85.3 217.4
palm 94.4 217.5
palm 133.4 218.5
rain 141.5 218.6
rain 202.5 217.6
rain 205.3 217.4
rain 281.5 217.6
palm 293.4 217.5
rain 321.5 217.6
rain 325.3 217.4
rain 345.3 217.4
rain 366.3 217.4
palm 373.4 217.5
rain 381.5 217.6
rain 385.3 217.4
rain 401.5 217.6
palm 433.4 217.5
palm 473.4 217.5
palm 494.4 217.5
rain 136.5 220.6
rain 144.3 220.4
rain 155.5 220.6
palm 159.4 220.5
rain 235.5 220.6
rain 111.3 226.4
palm 196.4 226.5
rain 199.5 227.6
palm 235.4 226.5
rain 280.5 226.6
rain 331.3 226.4
palm 396.4 226.5
rain 399.5 226.6
palm 1.4 229.5
palm 41.4 229.5
rain 94.5 229.6
rain 129.3 229.4
rain 153.5 230.6
palm 302.4 229.5
rain 314.5 229.6
rain 489.3 229.4
rain 494.5 229.6
palm 24.4 232.5
rain 31.5 232.6
rain 36.3 232.4
rain 111.5 232.6
palm 123.4 232.5
palm 144.4 232.5
rain 152.5 233.6
rain 156.3 232.4
rain 196.3 233.4
rain 235.3 232.4
palm 264.4 232.5
palm 283.4 232.5
rain 291.5 232.6
rain 295.3 232.4
rain 331.5 232.6
rain 376.3 232.4
palm 423.4 232.5
palm 444.4 232.5
rain 451.5 232.6
rain 455.3 232.4
rain 494.3 235.4
rain 1.3 241.4
palm 6.4 241.5
rain 41.3 241.4
rain 101.3 241.4
palm 105.4 241.5
rain 109.5 241.6
palm 165.4 241.5
palm 225.4 241.5
rain 229.5 241.6
palm 265.4 241.5
rain 269.5 241.6
rain 281.3 241.4
palm 285.4 242.5
rain 289.5 242.6
rain 321.3 241.4
palm 425.4 241.5
rain 429.5 241.6
rain 441.3 241.4
rain 23.5 244.6
palm 111.4 244.5
rain 179.3 244.4
rain 259.3 244.4
rain 264.5 244.6
rain 280.3 244.4
rain 1.5 247.6
rain 6.3 247.4
rain 25.3 248.4
rain 41.5 247.6
rain 126.3 247.4
rain 165.3 247.4
rain 221.5 247.6
rain 265.3 247.4
rain 281.5 247.6
palm 353.4 247.5
rain 402.5 247.6
palm 494.4 247.5
rain 256.5 250.6
palm 259.4 250.5
rain 151.3 257.4
palm 156.4 257.4
rain 159.5 257.6
palm 176.4 256.4
palm 256.4 256.4
rain 259.5 256.6
rain 279.5 256.6
rain 291.3 256.4
palm 295.4 256.4
rain 351.3 256.4
rain 372.3 256.4
palm 435.4 256.4
palm 1.4 259.4
palm 42.4 259.4
rain 170.3 260.4
palm 181.4 260.4
palm 201.4 260.4
rain 349.3 259.4
rain 353.5 259.6
rain 373.5 259.6
rain 494.5 259.6
palm 24.4 262.4
rain 151.5 263.6
rain 156.3 263.4
palm 183.4 263.4
rain 255.3 262.4
palm 264.4 262.4
rain 295.3 262.4
rain 372.5 262.6
rain 375.3 262.4
palm 384.4 262.4
palm 443.4 262.4
rain 455.3 263.4
rain 6.5 265.6
palm 9.4 266.4
rain 13.3 266.4
rain 25.5 265.6
palm 29.4 265.4
rain 33.3 266.4
rain 494.3 265.4
rain 1.3 271.4
palm 6.4 271.4
palm 25.4 271.4
rain 42.3 271.4
rain 49.5 271.6
palm 66.4 271.4
rain 69.5 271.6
palm 86.4 271.4
rain 201.3 272.4
rain 281.3 271.4
rain 302.3 271.4
palm 305.4 271.4
palm 325.4 271.4
rain 329.5 271.6
palm 425.4 271.4
rain 429.5 271.6
rain 441.3 271.4
palm 445.4 271.4
rain 24.5 274.6
palm 51.4 274.4
rain 183.5 274.6
palm 191.4 274.4
rain 219.3 274.4
rain 223.5 274.6
rain 259.3 274.4
rain 264.5 274.6
rain 363.5 275.6
rain 1.5 277.6
rain 6.3 277.4
rain 25.3 277.4
rain 42.5 277.6
rain 66.3 277.4
rain 86.3 277.4
palm 94.4 277.4
rain 145.3 278.4
rain 281.5 277.6
rain 345.3 278.4
rain 362.5 278.6
rain 366.3 277.4
palm 494.4 277.4
rain 40.5 286.6
palm 55.4 286.4
palm 76.4 286.4
rain 79.5 286.6
rain 219.5 286.6
rain 259.5 286.6
rain 311.3 286.4
palm 315.4 286.4
rain 372.3 286.4
rain 391.3 287.4
rain 399.5 287.6
palm 1.4 289.4
rain 349.3 289.4
rain 353.5 289.6
rain 494.5 289.6
palm 23.4 292.4
rain 55.3 292.4
palm 224.4 292.4
rain 235.3 292.4
rain 311.5 293.6
rain 315.3 292.4
rain 372.5 292.6
palm 443.4 292.4
rain 6.5 295.6
palm 109.4 295.4
rain 113.3 295.4
rain 494.3 295.4
rain 1.3 301.4
palm 6.4 301.4
rain 61.3 301.4
palm 65.4 301.4
rain 69.5 301.6
rain 281.3 301.4
rain 302.3 301.4
rain 461.3 301.4
palm 465.4 301.4
rain 469.5 301.6
rain 199.3 305.4
rain 203.5 305.6
rain 259.3 304.4
rain 264.5 304.6
rain 303.5 304.6
rain 443.5 304.6
rain 1.5 307.6
rain 6.3 307.4
rain 225.3 308.4
rain 281.5 307.6
rain 302.5 307.6
palm 314.4 307.4
palm 494.4 307.4
palm 79.4 310.4
rain 215.5 310.6
palm 219.4 310.4
rain 235.5 310.6
palm 259.4 310.4
rain 264.3 310.4
rain 315.5 310.6
rain 443.3 310.4
`);
