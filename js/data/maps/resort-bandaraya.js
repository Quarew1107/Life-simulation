// Hand-designed map: Resort town, bandaraya size (700 to 2,000 founders). Drawn as rows of neighbourhoods in tools/map-plans.py and
// measured by tools/draw-maps.py: change the plan there and run it again, not this file. How to read it: js/data/town-maps.js.
//
// The idea: a holiday town on a broad water. The promenade follows both banks: restaurants, lounges and spas, cinemas and bowling,
// food courts and parks look onto the river from north to south, with the malls by the middle bridge. Behind them stand the condos
// and the villas on the eastern hills with the golf club; the people who work here live in terraces, flats and kampungs in the west,
// near the station.
LES.TownMaps.add('resort', 'bandaraya', `
size 384 209
river 18  0:269 42:238 84:211 125:215 167:246 209:269
centre 149 96

# streets: kind, h (east-west) or v (north-south), x, y, length, width
trunk h 0 93 384 4
street h 3 16 244 2
street h 3 31 378 2
street h 3 47 224 2
street h 3 62 378 2
street h 3 78 203 2
street h 3 111 203 2
street h 3 126 378 2
street h 3 142 218 2
street h 3 157 378 2
street h 3 173 242 2
street h 3 188 242 2
street h 3 204 242 2
street h 290 15 91 2
street h 269 46 112 2
street h 245 77 136 2
street h 245 110 136 2
street h 258 141 123 2
street h 273 172 108 2
street h 289 188 92 2
street h 289 203 92 2
street v 150 16 17 2
street v 187 16 33 2
main v 224 16 33 3
street v 55 31 18 2
street v 36 47 17 2
street v 69 47 17 2
street v 149 47 17 2
street v 3 16 64 2
street v 16 78 19 2
street v 70 78 19 2
street v 136 78 19 2
street v 170 78 19 2
street v 43 93 20 2
street v 157 93 20 2
street v 30 111 17 2
main v 203 47 97 3
street v 71 111 33 2
street v 44 126 18 2
street v 136 126 18 2
street v 173 126 18 2
street v 153 142 17 2
street v 187 142 17 2
main v 218 142 33 3
street v 38 157 18 2
street v 73 157 18 2
street v 174 157 18 2
street v 53 173 17 2
street v 139 173 17 2
street v 189 173 17 2
main v 103 16 193 3
street v 3 93 113 2
main v 242 173 33 3
street v 40 188 18 2
street v 163 188 18 2
street v 202 188 18 2
street v 290 15 18 2
street v 306 31 17 2
street v 343 31 17 2
street v 269 31 33 2
street v 323 46 33 2
street v 290 93 19 2
street v 245 62 66 2
street v 277 110 18 2
street v 258 126 17 2
street v 330 93 66 2
street v 273 141 33 2
street v 326 172 18 2
street v 379 15 190 2
street v 289 172 33 2
street v 341 188 17 2

# neighbourhoods: name | district letter | x y w h, then what stands in it
place Station Road | N | 0 85 14 8
rail 0 85 s 14x2
station 3 87 s
place Hill | m | 9 4 14 11
hill 9 4 s
place Hill 2 | m | 27 3 14 11
hill 27 3 s
place Kampung | K | 49 3 14 10
kampung 49 4 s
kampung 54 3 s
kampung 60 4 s
kampung 50 10 s
kampung 55 9 s
kampung 60 10 s
place Kampung 2 | K | 66 6 17 9
kampung 66 6 e
kampung 66 11 s
kampung 72 7 s
kampung 73 12 s
kampung 79 6 s
kampung 79 11 e
place Kampung 3 | K | 110 4 13 11
kampung 110 4 s
kampung 115 4 s
kampung 120 5 s
kampung 110 11 e
kampung 115 12 s
kampung 120 11 s
place Kampung 4 | K | 127 8 19 7
kampung 127 8 s
kampung 132 9 s
kampung 137 8 s
kampung 142 9 s
kampung 129 12 s
kampung 139 12 s
place Lake | k | 156 3 14 11
lake 156 3 s
place Lake 2 | k | 174 4 14 11
lake 174 4 s
place Night Out | V | 191 3 13 11
cinema 191 3 s
karaoke 198 3 s
bowling 191 10 s
futsal 198 9 s
place Lake 3 | k | 214 4 14 11
lake 214 4 s
place School and Clinic | Q | 232 7 13 8
hospital 232 7 s
school 240 7 s
place Kampung 5 | K | 7 20 14 10
kampung 7 21 s
kampung 12 20 s
kampung 18 21 s
kampung 8 27 s
kampung 13 26 s
kampung 18 27 s
place Kampung 6 | K | 23 19 17 9
kampung 23 19 e
kampung 23 24 s
kampung 29 20 s
kampung 30 25 s
kampung 36 19 s
kampung 36 24 e
place Padi Fields | A | 42 19 14 11
padi 42 19 s 14x6
kampung 42 27 s
kampung 47 26 s
kampung 53 27 s
place Kampung 7 | K | 58 19 13 11
kampung 58 19 s
kampung 63 19 s
kampung 68 20 s
kampung 58 26 e
kampung 63 27 s
kampung 68 26 s
place Kampung 8 | K | 73 19 13 11
kampung 73 19 s
kampung 78 19 s
kampung 83 20 s
kampung 73 26 e
kampung 78 27 s
kampung 83 26 s
place Taman | T | 88 19 13 10
terrace 88 19 s
terrace 89 23 s
terrace 88 27 s
place Taman 2 | T | 111 19 12 11
terrace 111 19 s
terrace 111 24 s
terrace 111 28 s
place Worship Row | J | 127 20 19 10
masjid 127 20 s
tokong 135 20 s
kuil 135 26 s
gereja 141 23 s
place Food Court | D | 155 20 13 10
mamak 155 20 s
hawker 161 20 s
mamak 157 26 s
place Park | P | 171 19 14 11
park 171 19 s
gym 180 21 s
place Night Out 2 | V | 192 19 13 11
futsal 192 19 s
bowling 199 20 s
cinema 199 25 s
karaoke 192 26 s
place Kampung 9 | K | 6 36 14 10
kampung 6 37 s
kampung 11 36 s
kampung 17 37 s
kampung 7 43 s
kampung 12 42 s
kampung 17 43 s
place Taman 3 | T | 21 34 17 12
terrace 21 34 e
terrace 26 35 s
terrace 26 41 s
place Padi Fields 2 | A | 39 35 15 11
padi 39 40 s 15x6
kampung 39 35 s
kampung 45 36 s
kampung 51 35 s
place Taman 4 | T | 59 34 16 10
terrace 59 34 s
terrace 63 38 s
terrace 60 42 s
place Taman 5 | T | 76 35 12 11
terrace 76 35 s
terrace 76 40 s
terrace 76 44 s
place Taman 6 | T | 89 34 13 10
terrace 89 34 s
terrace 90 38 s
terrace 89 42 s
place School and Clinic 2 | Q | 108 37 16 9
school 108 38 s*
hospital 117 37 s
place Shophouses | S | 142 36 12 10
shoplot 142 36 s
shoplot 146 36 s
shoplot 150 36 s
shoplot 142 43 s
shoplot 146 43 s
shoplot 150 43 s
place Food Court 2 | D | 156 37 14 9
hawker 156 41 s
mamak 164 37 s
mamak 165 42 s
place Park 2 | P | 172 35 14 11
gym 172 39 s
park 178 35 s
place Night Out 3 | V | 190 34 13 11
cinema 190 34 s
karaoke 197 34 s
bowling 190 41 s
futsal 197 40 s
place Worship Row 2 | J | 204 37 19 9
tokong 204 37 s
gereja 204 43 s
masjid 210 37 s
kuil 218 40 s
place Taman 7 | T | 6 51 16 10
terrace 6 51 s
terrace 10 55 s
terrace 7 59 s
place Taman 8 | T | 23 50 12 11
terrace 23 50 s
terrace 23 55 s
terrace 23 59 s
place Taman 9 | T | 55 51 13 10
terrace 55 51 s
terrace 56 55 s
terrace 55 59 s
place Taman 10 | T | 73 50 12 11
terrace 73 50 s
terrace 73 55 s
terrace 73 59 s
place Taman 11 | T | 86 50 16 10
terrace 86 50 s
terrace 90 54 s
terrace 87 58 s
place Offices | O | 108 50 13 11
office 108 50 s
bank 114 50 s
bursa 114 56 s
place Shophouses 2 | S | 122 51 12 10
shoplot 122 51 s
shoplot 126 51 s
shoplot 130 51 s
shoplot 122 58 s
shoplot 126 58 s
shoplot 130 58 s
place School and Clinic 3 | Q | 135 50 13 9
school 135 51 s
hospital 141 50 s
place Park 3 | P | 153 50 14 11
park 153 50 s
gym 162 52 s
place Dining Corner | Y | 169 50 11 10
lounge 169 50 s
finedine 174 50 s
spa 174 56 s
place Mall | M | 181 51 9 10
mall 181 51 s*
shoplot 181 58 s
shoplot 185 58 s
place Dining Corner 2 | Y | 191 50 11 10
lounge 191 50 s
finedine 196 50 s
spa 196 56 s
place Taman 12 | T | 7 66 12 11
terrace 7 66 s
terrace 7 71 s
terrace 7 75 s
place Taman 13 | T | 21 65 17 12
terrace 21 65 e
terrace 26 66 s
terrace 26 72 s
place School and Clinic 4 | Q | 40 69 13 8
hospital 40 69 s
school 48 69 s
place Taman 14 | T | 55 65 16 10
terrace 55 65 s
terrace 59 69 s
terrace 56 73 s
place Offices 2 | O | 73 67 15 10
office 73 67 s*
office 73 73 s*
bank 84 70 s
place Taman 15 | T | 90 65 12 11
terrace 90 65 s
terrace 90 70 s
terrace 90 74 s
place Taman 16 | T | 108 65 13 10
terrace 108 65 s
terrace 109 69 s
terrace 108 73 s
place Offices 3 | O | 123 66 16 11
office 123 66 s
office 129 67 s
bank 135 71 s
place Tech Corner | H | 141 65 13 10
techhub 141 65 s
shoplot 146 65 s
shoplot 150 65 s
shoplot 146 72 s
shoplot 150 72 s
place Shophouses 3 | S | 156 66 15 11
shoplot 168 66 e
shoplot 168 70 e
shoplot 156 74 s
shoplot 160 74 s
shoplot 164 74 s
shoplot 160 67 s
place Food Court 3 | D | 189 66 12 11
hawker 189 66 s
mamak 189 73 s
mamak 197 67 e
place Gateway Square | G | 20 84 13 8
depot 20 86 s
memorial 27 84 s
place Worship Row 3 | J | 34 81 25 9
tokong 34 86 s
masjid 40 81 s
kuil 48 86 s
gereja 54 87 s
place Flats | F | 60 81 9 11
flat 60 81 s*
flat 60 87 s*
place Taman 17 | T | 74 81 12 11
terrace 74 81 s
terrace 74 86 s
terrace 74 90 s
place Tech Corner 2 | H | 108 82 14 10
techhub 118 82 s
shoplot 108 83 s
shoplot 113 83 s
shoplot 108 89 s
shoplot 112 89 s
place Shophouses 4 | S | 123 81 12 10
shoplot 123 81 s
shoplot 127 81 s
shoplot 131 81 s
shoplot 123 88 s
shoplot 127 88 s
shoplot 131 88 s
place Offices 4 | O | 140 81 15 10
office 140 81 s*
office 140 87 s*
bank 151 84 s
place Food Court 4 | D | 156 82 13 10
mamak 156 82 s
hawker 162 82 s
mamak 158 88 s
place Park 4 | P | 174 81 14 11
gym 174 85 s
park 180 81 s
place Dining Corner 3 | Y | 190 81 12 10
finedine 190 81 s
spa 190 87 s
lounge 198 81 s
place Taman 18 | T | 24 98 17 12
terrace 24 98 e
terrace 29 99 s
terrace 29 105 s
place Flats 2 | F | 47 98 12 10
flat 47 99 s
flat 54 98 s
place Taman 19 | T | 61 100 16 10
terrace 61 100 s
terrace 65 104 s
terrace 62 108 s
place Flats 3 | F | 79 98 9 11
flat 79 98 s*
flat 79 104 s*
place Taman 20 | T | 90 99 12 11
terrace 90 99 s
terrace 90 104 s
terrace 90 108 s
place Padang | g | 108 101 20 9
townhall 108 101 s
padang 117 101 s 11x9
place Tech Corner 3 | H | 130 98 13 10
techhub 130 98 s
shoplot 135 98 s
shoplot 139 98 s
shoplot 135 105 s
shoplot 139 105 s
place Shophouses 5 | S | 144 100 12 10
shoplot 144 100 s
shoplot 148 100 s
shoplot 152 100 s
shoplot 144 107 s
shoplot 148 107 s
shoplot 152 107 s
place Food Court 5 | D | 162 101 14 9
hawker 162 105 s
mamak 170 101 s
mamak 171 106 s
place Dining Corner 4 | Y | 179 100 11 10
lounge 179 100 s
finedine 184 100 s
spa 184 106 s
place Mall 2 | M | 192 98 9 10
mall 192 98 s*
shoplot 192 105 s
shoplot 196 105 s
place Flats 4 | F | 6 114 9 11
flat 6 114 s*
flat 6 120 s*
place Welfare Home | R | 16 114 13 9
welfare 16 115 s
flat 24 114 s
place Welfare Home 2 | R | 50 116 10 9
flat 50 120 s*
welfare 52 116 s
place Flats 5 | F | 61 114 9 11
flat 61 114 s*
flat 61 120 s*
place Taman 21 | T | 75 115 13 10
terrace 75 115 s
terrace 76 119 s
terrace 75 123 s
place Flats 6 | F | 90 114 12 10
flat 90 115 s
flat 97 114 s
place Offices 5 | O | 109 114 16 11
office 109 114 s
office 115 115 s
bank 121 119 s
place Shophouses 6 | S | 127 115 12 10
shoplot 127 115 s
shoplot 131 115 s
shoplot 135 115 s
shoplot 127 122 s
shoplot 131 122 s
shoplot 135 122 s
place Mall 3 | M | 157 116 11 9
mall 157 116 s
shoplot 164 116 s
shoplot 164 122 s
place Park 5 | P | 170 114 14 11
park 170 114 s
gym 179 116 s
place Shophouses 7 | S | 186 114 15 11
shoplot 198 114 e
shoplot 198 118 e
shoplot 186 122 s
shoplot 190 122 s
shoplot 194 122 s
shoplot 190 115 s
place Flats 7 | F | 7 130 9 11
flat 7 130 s*
flat 7 136 s*
place School and Clinic 5 | Q | 17 132 16 9
school 17 133 s*
hospital 26 132 s
place Flats 8 | F | 34 130 9 11
flat 34 130 s*
flat 34 136 s*
place Flats 9 | F | 48 129 9 11
flat 48 129 s*
flat 48 135 s*
place Taman 22 | T | 58 130 12 11
terrace 58 130 s
terrace 58 135 s
terrace 58 139 s
place Flats 10 | F | 75 131 12 10
flat 75 132 s
flat 82 131 s
place College and Library | E | 89 129 13 10
kolej 89 129 s
library 96 129 s
hall 92 135 s
place Shophouses 8 | S | 107 129 12 10
shoplot 107 129 s
shoplot 111 129 s
shoplot 115 129 s
shoplot 107 136 s
shoplot 111 136 s
shoplot 115 136 s
place Flats 11 | F | 120 132 15 9
flat 120 132 e*
flat 126 135 s*
place Worship Row 4 | J | 139 131 19 10
masjid 139 131 s
tokong 147 131 s
kuil 147 137 s
gereja 153 134 s
place School and Clinic 6 | Q | 159 132 13 9
school 159 133 s
hospital 165 132 s
place Food Court 6 | D | 177 129 12 11
hawker 177 129 s
mamak 177 136 s
mamak 185 130 e
place Dining Corner 5 | Y | 190 131 12 10
finedine 190 131 s
spa 190 137 s
lounge 198 131 s
place Justice Quarter | j | 7 145 15 11
police 7 145 s
jail 12 145 s
court 16 145 s
prison 7 150 s
rehab 18 150 s
place Justice Quarter 2 | j | 24 145 15 11
prison 30 145 s
rehab 24 145 s
police 24 152 s
jail 29 152 s
court 33 152 s
place Flats 12 | F | 41 150 20 6
flat 41 150 s*
flat 52 151 s*
place Flats 13 | F | 63 145 9 11
flat 63 145 s*
flat 63 151 s*
place College and Library 2 | E | 74 146 13 10
hall 74 146 s
library 74 151 s
kolej 81 149 s
place Flats 14 | F | 89 145 12 10
flat 89 146 s
flat 96 145 s
place Flats 15 | F | 108 145 15 9
flat 108 145 e*
flat 114 148 s*
place Shophouses 9 | S | 125 146 12 10
shoplot 125 146 s
shoplot 129 146 s
shoplot 133 146 s
shoplot 125 153 s
shoplot 129 153 s
shoplot 133 153 s
place Park 6 | P | 138 145 14 11
gym 138 149 s
park 144 145 s
place Night Out 4 | V | 157 145 13 11
cinema 157 145 s
karaoke 164 145 s
bowling 157 152 s
futsal 164 151 s
place Park 7 | P | 172 145 14 11
park 172 145 s
gym 181 147 s
place Dining Corner 6 | Y | 191 145 11 10
lounge 191 145 s
finedine 196 145 s
spa 196 151 s
place Night Out 5 | V | 204 145 13 11
futsal 204 145 s
bowling 211 146 s
cinema 211 151 s
karaoke 204 152 s
place Wood | f | 7 161 14 11
forest 7 161 s
place Wood 2 | f | 23 160 14 11
forest 23 160 s
place Works | W | 42 163 14 9
construction 42 168 s
workshop 42 163 s
warehouse 50 163 s
place Works 2 | W | 58 163 14 9
construction 58 163 s
workshop 66 168 s
warehouse 58 168 s
place Flats 16 | F | 77 161 9 11
flat 77 161 s*
flat 77 167 s*
place Works 3 | W | 88 163 14 9
construction 88 168 s
workshop 88 163 s
warehouse 96 163 s
place Flats 17 | F | 108 160 9 11
flat 108 160 s*
flat 108 166 s*
place College and Library 3 | E | 119 162 13 10
kolej 119 162 s
library 126 162 s
hall 122 168 s
place Flats 18 | F | 133 160 12 10
flat 133 161 s
flat 140 160 s
place Shophouses 10 | S | 146 162 12 10
shoplot 146 162 s
shoplot 150 162 s
shoplot 154 162 s
shoplot 146 169 s
shoplot 150 169 s
shoplot 154 169 s
place Condos | C | 178 161 9 11
condo 178 161 s*
condo 178 165 s*
condo 178 169 s*
place Food Court 7 | D | 189 160 13 10
mamak 189 160 s
hawker 195 160 s
mamak 191 166 s
place Park 8 | P | 203 161 14 11
gym 203 165 s
park 209 161 s
place Wood 3 | f | 7 176 14 11
forest 7 176 s
place Factory | I | 23 179 12 8
factory 23 179 s
place Factory 2 | I | 37 177 14 10
factory 38 178 s
place Works 4 | W | 57 176 14 9
construction 57 176 s
workshop 65 181 s
warehouse 57 181 s
place Factory 3 | I | 73 179 12 8
factory 73 179 s
place Works 5 | W | 87 176 14 9
construction 87 181 s
workshop 87 176 s
warehouse 95 176 s
place Campus | U | 124 176 13 9
university 124 176 s
place College and Library 4 | E | 143 176 13 10
hall 143 176 s
library 143 181 s
kolej 150 179 s
place School and Clinic 7 | Q | 158 179 13 8
hospital 158 179 s
school 166 179 s
place Food Court 8 | D | 173 176 14 9
hawker 173 180 s
mamak 181 176 s
mamak 182 181 s
place Condos 2 | C | 193 176 9 11
condo 193 176 s*
condo 193 180 s*
condo 193 184 s*
place Night Out 6 | V | 204 176 20 10
cinema 204 181 s
karaoke 211 182 s
bowling 218 181 s
futsal 212 176 s
place Works 6 | W | 8 194 14 9
construction 8 194 s
workshop 16 199 s
warehouse 8 199 s
place Wood 4 | f | 24 191 14 11
forest 24 191 s
place Works 7 | W | 47 194 14 9
construction 47 199 s
workshop 47 194 s
warehouse 55 194 s
place Factory 4 | I | 66 193 14 10
factory 67 194 s
place Works 8 | W | 85 194 14 9
construction 85 194 s
workshop 93 199 s
warehouse 85 199 s
place Campus 2 | U | 109 193 15 10
university 110 194 s
place Worship Row 5 | J | 126 194 19 9
tokong 126 194 s
gereja 126 200 s
masjid 132 194 s
kuil 140 197 s
place Condos 3 | C | 147 193 14 10
condo 147 193 e*
condo 152 194 e*
condo 157 193 e*
place Lake 4 | k | 168 191 14 11
lake 168 191 s
place Park 9 | P | 185 192 14 11
park 185 192 s
gym 194 194 s
place Lake 5 | k | 207 192 14 11
lake 207 192 s
place School and Clinic 8 | Q | 224 194 16 9
school 224 195 s*
hospital 233 194 s
place Wood 5 | f | 297 3 14 11
forest 297 3 s
place Wood 6 | f | 316 3 14 11
forest 316 3 s
place Hill 3 | m | 341 3 14 11
hill 341 3 s
place Wood 7 | f | 360 3 14 11
forest 360 3 s
place Lake 6 | k | 295 19 14 11
lake 295 19 s
place Lake 7 | k | 312 18 14 11
lake 312 18 s
place Wood 8 | f | 329 19 14 11
forest 329 19 s
place Bungalow Hill | B | 346 18 13 10
bungalow 346 18 s
bungalow 353 19 s
bungalow 347 24 s
bungalow 354 24 s
place Hill 4 | m | 362 19 14 11
hill 362 19 s
place Park 10 | P | 274 34 14 11
gym 274 38 s
park 280 34 s
place Lake 8 | k | 290 34 14 11
lake 290 34 s
place Lake 9 | k | 311 34 14 11
lake 311 34 s
place Hill 5 | m | 327 34 14 11
hill 327 34 s
place Bungalow Hill 2 | B | 348 34 12 11
bungalow 348 34 e
bungalow 354 34 s
bungalow 348 41 s
bungalow 355 40 e
place Hill 6 | m | 363 34 14 11
hill 363 34 s
place Night Out 7 | V | 273 50 13 11
cinema 273 50 s
karaoke 280 50 s
bowling 273 57 s
futsal 280 56 s
place Park 11 | P | 288 49 14 11
park 288 49 s
gym 297 51 s
place Worship Row 6 | J | 303 51 19 10
masjid 303 51 s
tokong 311 51 s
kuil 311 57 s
gereja 317 54 s
place Bungalow Hill 3 | B | 327 49 12 11
bungalow 327 49 e
bungalow 333 49 s
bungalow 327 56 s
bungalow 334 55 e
place Condos 4 | C | 341 50 9 11
condo 341 50 s*
condo 341 54 s*
condo 341 58 s*
place Bungalow Hill 4 | B | 352 49 13 10
bungalow 352 49 s
bungalow 359 50 s
bungalow 353 55 s
bungalow 360 55 s
place Bungalow Hill 5 | B | 366 50 12 11
bungalow 366 50 e
bungalow 372 50 s
bungalow 366 57 s
bungalow 373 56 e
place Night Out 8 | V | 249 65 13 11
futsal 249 65 s
bowling 256 66 s
cinema 256 71 s
karaoke 249 72 s
place Food Court 9 | D | 279 65 12 11
hawker 279 65 s
mamak 279 72 s
mamak 287 66 e
place Park 12 | P | 292 65 14 11
gym 292 69 s
park 298 65 s
place Shophouses 11 | S | 307 65 15 11
shoplot 319 65 e
shoplot 319 69 e
shoplot 307 73 s
shoplot 311 73 s
shoplot 315 73 s
shoplot 311 66 s
place School and Clinic 9 | Q | 328 65 13 9
school 328 66 s
hospital 334 65 s
place Condos 5 | C | 343 66 13 10
condo 343 66 s
condo 348 67 s
condo 353 66 s
place Bungalow Hill 6 | B | 358 65 19 9
bungalow 358 65 s
bungalow 365 65 s
bungalow 372 66 s
bungalow 362 70 s
place Night Out 9 | V | 249 81 13 11
cinema 249 81 s
karaoke 256 81 s
bowling 249 88 s
futsal 256 87 s
place Park 13 | P | 264 80 14 11
park 264 80 s
gym 273 82 s
place Food Court 10 | D | 280 82 13 10
mamak 280 82 s
hawker 286 82 s
mamak 282 88 s
place Food Court 11 | D | 295 83 14 9
hawker 295 87 s
mamak 303 83 s
mamak 304 88 s
place Condos 6 | C | 311 81 9 11
condo 311 81 s*
condo 311 85 s*
condo 311 89 s*
place Condos 7 | C | 322 80 9 11
condo 322 80 s*
condo 322 84 s*
condo 322 88 s*
place Bungalow Hill 7 | B | 333 82 13 10
bungalow 333 82 s
bungalow 340 83 s
bungalow 334 88 s
bungalow 341 88 s
place Golf Club | Z | 364 81 14 11
golf 364 81 s
place Mall 4 | M | 249 99 9 10
mall 249 99 s*
shoplot 249 106 s
shoplot 253 106 s
place School and Clinic 10 | Q | 276 101 13 8
hospital 276 101 s
school 284 101 s
place Worship Row 7 | J | 294 98 19 10
masjid 294 98 s
tokong 302 98 s
kuil 302 104 s
gereja 308 101 s
place Night Out 10 | V | 315 98 13 11
cinema 315 98 s
karaoke 322 98 s
bowling 315 105 s
futsal 322 104 s
place Park 14 | P | 334 98 14 11
gym 334 102 s
park 340 98 s
place Food Court 12 | D | 350 98 12 11
hawker 350 98 s
mamak 350 105 s
mamak 358 99 e
place Condos 8 | C | 364 100 14 9
condo 364 100 s
condo 369 100 s*
condo 369 105 s*
place Night Out 11 | V | 263 113 13 11
futsal 263 113 s
bowling 270 114 s
cinema 270 119 s
karaoke 263 120 s
place Food Court 13 | D | 281 113 13 10
mamak 281 113 s
hawker 287 113 s
mamak 283 119 s
place Night Out 12 | V | 296 115 20 10
cinema 296 120 s
karaoke 303 121 s
bowling 310 120 s
futsal 304 115 s
place Shophouses 12 | S | 317 113 12 10
shoplot 317 113 s
shoplot 321 113 s
shoplot 325 113 s
shoplot 317 120 s
shoplot 321 120 s
shoplot 325 120 s
place Condos 9 | C | 348 113 13 10
condo 348 113 s
condo 353 114 s
condo 358 113 s
place School and Clinic 11 | Q | 362 116 16 9
school 362 117 s*
hospital 371 116 s
place School and Clinic 12 | Q | 262 131 13 9
school 262 132 s
hospital 268 131 s
place Night Out 13 | V | 277 129 13 11
cinema 277 129 s
karaoke 284 129 s
bowling 277 136 s
futsal 284 135 s
place Park 15 | P | 292 129 14 11
park 292 129 s
gym 301 131 s
place Shophouses 13 | S | 307 129 12 10
shoplot 307 129 s
shoplot 311 129 s
shoplot 315 129 s
shoplot 307 136 s
shoplot 311 136 s
shoplot 315 136 s
place Condos 10 | C | 320 129 9 11
condo 320 129 s*
condo 320 133 s*
condo 320 137 s*
place Condos 11 | C | 334 129 9 11
condo 334 129 s*
condo 334 133 s*
condo 334 137 s*
place Worship Row 8 | J | 344 131 19 9
tokong 344 131 s
gereja 344 137 s
masjid 350 131 s
kuil 358 134 s
place Condos 12 | C | 364 129 14 9
condo 364 129 s
condo 369 129 s*
condo 369 134 s*
place Night Out 14 | V | 278 145 13 11
futsal 278 145 s
bowling 285 146 s
cinema 285 151 s
karaoke 278 152 s
place Worship Row 9 | J | 293 144 19 10
masjid 293 144 s
tokong 301 144 s
kuil 301 150 s
gereja 307 147 s
place Park 16 | P | 314 145 14 11
gym 314 149 s
park 320 145 s
place Food Court 14 | D | 333 147 14 9
hawker 333 151 s
mamak 341 147 s
mamak 342 152 s
place Shophouses 14 | S | 348 146 16 10
shoplot 348 153 s
shoplot 352 153 s
shoplot 356 153 s
shoplot 360 153 s
shoplot 350 147 s
shoplot 357 147 s
place Condos 13 | C | 365 144 13 10
condo 365 144 s
condo 370 145 s
condo 375 144 s
place Food Court 15 | D | 293 160 12 11
hawker 293 160 s
mamak 293 167 s
mamak 301 161 e
place Condos 14 | C | 322 160 9 11
condo 322 160 s*
condo 322 164 s*
condo 322 168 s*
place Park 17 | P | 294 176 14 11
park 294 176 s
gym 303 178 s
place Lake 10 | k | 310 175 14 11
lake 310 175 s
place Lake 11 | k | 331 175 14 11
lake 331 175 s
place Hill 7 | m | 347 176 14 11
hill 347 176 s
place Lake 12 | k | 363 175 14 11
lake 363 175 s
place Hill 8 | m | 293 191 14 11
hill 293 191 s
place Condos 15 | C | 309 191 14 10
condo 309 191 e*
condo 314 192 e*
condo 319 191 e*
place Hill 9 | m | 325 191 14 11
hill 325 191 s
place Hill 10 | m | 346 191 14 11
hill 346 191 s
place Hill 11 | m | 363 191 14 11
hill 363 191 s

# plots the town grows on, in the order they are built
grow 141 114 palm
grow 173 65 scrub
grow 88 81 forest
grow 126 34 palm
grow 159 160 scrub
grow 108 176 forest
grow 260 98 palm
grow 248 114 scrub
grow 34 114 forest
grow 208 19 palm
grow 8 99 scrub
grow 40 50 forest
grow 86 3 palm
grow 264 65 scrub
grow 226 176 forest
grow 333 114 palm
grow 348 80 scrub
grow 348 160 forest

# trees
palm 287.4 5.4
bush 263.4 6.4
bush 285.4 9.4
palm 259.4 11.4
palm 281.4 14.4
bush 257.4 15.4
bush 278.4 18.4
palm 253.4 20.4
palm 274.4 23.4
bush 249.4 24.4
bush 271.4 27.4
palm 245.4 29.4
bush 263.4 36.4
palm 237.4 38.4
palm 259.4 41.4
bush 235.4 42.4
bush 256.4 45.4
palm 231.4 47.4
palm 253.4 50.4
bush 228.4 51.4
bush 250.4 54.4
palm 224.4 56.4
palm 246.4 59.4
bush 221.4 60.4
palm 217.4 65.4
palm 239.4 68.4
bush 215.4 69.4
bush 237.4 72.4
palm 212.4 74.4
palm 234.4 77.4
bush 210.4 78.4
bush 232.4 81.4
palm 208.4 83.4
palm 231.4 86.4
bush 230.4 90.4
bush 230.4 99.4
palm 230.4 104.4
bush 230.4 108.4
palm 231.4 113.4
bush 208.4 114.4
bush 233.4 117.4
palm 209.4 119.4
palm 234.4 122.4
bush 211.4 123.4
palm 239.4 131.4
bush 215.4 132.4
bush 241.4 135.4
palm 219.4 137.4
palm 245.4 140.4
bush 248.4 144.4
palm 226.4 146.4
palm 252.4 149.4
bush 229.4 150.4
bush 256.4 153.4
palm 233.4 155.4
bush 263.4 162.4
palm 240.4 164.4
palm 267.4 167.4
bush 243.4 168.4
bush 269.4 171.4
palm 272.4 176.4
bush 249.4 177.4
bush 275.4 180.4
palm 252.4 182.4
palm 278.4 185.4
bush 255.4 186.4
bush 281.4 189.4
palm 258.4 191.4
palm 283.4 194.4
bush 260.4 195.4
bush 285.4 198.4
palm 262.4 200.4
bush 264.4 204.4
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
rain 3.5 4.5
rain 24.5 4.5
rain 43.5 4.5
rain 64.5 4.5
palm 71.4 4.5
rain 79.3 4.3
rain 83.5 4.5
rain 103.5 4.5
rain 124.5 4.5
palm 131.4 4.5
rain 139.3 4.3
rain 143.5 4.5
palm 151.4 4.5
palm 171.4 4.5
palm 211.4 4.5
palm 231.4 4.5
rain 239.3 4.3
rain 243.5 4.5
palm 251.4 4.5
rain 259.3 4.3
palm 291.4 4.5
palm 312.4 4.5
palm 331.4 4.5
rain 339.3 4.3
rain 379.3 4.3
rain 1.5 7.5
rain 5.3 7.3
rain 25.3 7.3
rain 42.5 7.5
rain 45.3 7.3
palm 53.4 8.5
rain 101.5 7.5
rain 105.3 7.3
palm 113.4 8.5
rain 125.3 7.3
palm 133.4 7.5
rain 141.5 7.5
rain 145.3 7.3
palm 153.4 7.5
rain 205.3 7.3
rain 246.3 7.3
palm 253.4 7.5
palm 293.4 7.5
palm 313.4 7.5
palm 333.4 7.5
rain 381.5 7.5
rain 3.3 10.4
rain 24.3 10.4
rain 43.3 10.4
rain 64.3 10.4
rain 76.5 10.6
rain 84.3 10.4
rain 103.3 10.4
rain 116.5 10.6
rain 124.3 10.4
rain 255.5 10.6
rain 295.5 10.6
rain 335.5 10.6
palm 339.4 10.5
rain 356.5 10.6
rain 375.5 10.6
palm 379.4 10.5
rain 251.3 16.4
palm 1.4 19.4
rain 9.3 19.4
palm 21.4 19.4
rain 33.5 19.6
palm 101.4 19.4
rain 109.3 19.4
palm 141.4 19.4
rain 153.5 19.6
rain 169.3 19.4
palm 181.4 19.4
rain 190.3 19.4
rain 229.3 19.4
rain 233.5 19.6
palm 241.4 19.4
rain 249.3 19.4
palm 281.4 19.4
rain 293.5 19.6
rain 310.3 19.4
palm 382.4 19.4
rain 16.3 22.4
rain 76.3 23.4
rain 111.5 22.6
palm 123.4 22.4
rain 231.5 22.6
rain 235.3 22.4
palm 243.4 22.4
palm 283.4 22.4
palm 344.4 22.4
rain 6.5 26.6
palm 10.4 25.4
rain 34.3 25.4
rain 65.5 25.6
palm 109.4 25.4
rain 125.5 25.6
rain 153.3 25.4
rain 166.5 26.6
palm 169.4 25.4
palm 190.4 25.4
rain 206.5 25.6
palm 229.4 25.4
rain 233.3 25.4
rain 245.5 25.6
rain 274.3 26.4
rain 285.5 25.6
rain 293.3 25.4
palm 310.4 25.4
rain 345.5 25.6
rain 1.3 31.4
rain 382.3 31.4
palm 11.4 34.4
rain 19.3 34.3
rain 24.5 34.5
rain 43.5 34.5
palm 72.4 34.4
palm 111.4 34.4
rain 119.3 34.3
rain 123.5 34.5
rain 143.5 34.5
palm 151.4 34.4
rain 159.3 34.3
rain 163.5 34.5
palm 171.4 34.4
rain 204.5 34.5
palm 211.4 34.4
rain 219.3 34.3
palm 231.4 34.4
rain 239.3 34.3
palm 272.4 34.4
rain 360.3 34.3
rain 1.5 37.5
rain 25.3 38.3
palm 34.4 38.4
rain 61.5 37.5
rain 85.3 38.3
rain 161.5 37.5
palm 173.4 37.4
rain 221.5 37.5
palm 233.4 37.4
rain 266.3 37.3
rain 346.3 37.3
rain 361.5 37.5
rain 382.5 37.5
rain 15.5 40.5
palm 59.4 40.4
rain 143.3 41.3
rain 263.3 40.3
rain 259.5 46.5
palm 1.4 49.4
palm 21.4 50.4
palm 101.4 50.4
palm 162.4 50.4
rain 209.3 50.3
rain 213.5 50.5
palm 221.4 50.4
palm 261.4 49.4
palm 301.4 49.4
rain 309.3 49.3
rain 313.5 49.5
palm 321.4 49.4
palm 382.4 49.4
palm 23.4 53.4
rain 31.5 53.5
rain 72.5 53.5
rain 75.3 53.3
palm 83.4 53.4
rain 211.5 53.5
rain 216.3 52.3
palm 224.4 52.4
rain 256.3 52.3
palm 263.4 52.4
rain 6.5 55.5
rain 86.5 55.5
rain 125.5 56.5
palm 129.4 56.4
rain 133.3 56.3
palm 209.4 56.4
rain 214.3 55.3
rain 253.3 55.3
rain 265.5 55.5
rain 1.3 61.3
rain 382.3 61.3
rain 24.5 65.5
rain 39.3 65.3
rain 43.5 65.5
palm 51.4 65.5
palm 71.4 65.5
rain 79.3 65.3
rain 83.5 65.5
palm 131.4 65.5
rain 139.3 65.3
rain 159.3 65.3
rain 163.5 65.5
rain 199.3 65.3
palm 211.4 65.5
rain 243.5 65.5
palm 292.4 65.5
palm 351.4 65.5
rain 1.5 67.5
rain 46.3 67.3
palm 54.4 68.5
rain 86.3 67.3
palm 93.4 68.5
rain 101.5 68.5
rain 121.5 67.5
palm 134.4 67.5
rain 166.3 67.3
rain 242.5 68.5
rain 326.3 67.3
rain 382.5 67.5
rain 35.5 70.5
rain 55.5 71.5
rain 155.5 70.5
palm 159.4 71.5
rain 164.3 71.3
palm 240.4 71.5
rain 243.3 71.3
rain 315.5 70.5
palm 359.4 71.5
rain 376.5 71.5
rain 31.3 76.3
palm 35.4 76.5
palm 55.4 76.5
rain 59.5 76.5
rain 71.3 76.3
rain 111.3 76.3
palm 116.4 76.5
rain 119.5 76.5
rain 139.5 76.5
rain 171.3 76.3
palm 195.4 76.5
rain 199.5 76.5
rain 239.5 76.5
palm 1.4 79.5
palm 241.4 79.5
rain 273.5 80.5
palm 281.4 80.5
rain 289.3 80.3
rain 293.5 80.5
palm 301.4 80.5
rain 309.3 80.3
rain 333.5 80.5
palm 341.4 80.5
palm 382.4 79.5
palm 3.4 82.5
rain 11.5 82.5
palm 23.4 82.5
rain 31.5 82.5
rain 35.3 82.3
rain 51.5 82.5
rain 55.3 82.3
rain 151.5 82.5
rain 175.3 82.3
rain 235.3 82.3
palm 243.4 82.5
rain 296.3 82.3
rain 54.3 85.3
rain 125.5 86.5
palm 129.4 86.5
rain 133.3 86.3
rain 234.3 85.3
rain 294.3 85.3
palm 309.4 85.5
rain 346.5 85.5
rain 1.3 91.3
palm 25.4 91.5
palm 45.4 91.5
palm 165.4 91.5
rain 241.3 91.3
rain 289.5 91.5
rain 382.3 91.3
rain 1.5 98.5
rain 6.3 98.3
rain 61.5 98.5
rain 65.3 98.3
palm 73.4 98.5
palm 113.4 98.5
rain 121.5 98.5
rain 125.3 98.3
rain 145.3 98.3
palm 153.4 98.5
rain 161.5 98.5
rain 165.3 98.3
palm 173.4 98.5
rain 181.5 98.5
rain 185.3 98.3
palm 233.4 98.5
rain 241.5 98.5
rain 281.5 98.5
rain 285.3 98.3
palm 313.4 98.5
palm 333.4 98.5
rain 365.3 98.3
palm 373.4 98.5
rain 382.5 98.5
rain 76.5 100.5
palm 160.4 101.5
rain 163.3 101.3
rain 176.5 100.5
rain 236.5 100.5
palm 239.4 101.5
rain 243.3 101.3
rain 336.5 100.5
rain 60.5 106.5
palm 75.4 107.5
rain 160.5 106.5
palm 235.4 106.5
rain 239.5 106.5
rain 311.3 106.3
palm 356.4 106.5
rain 359.5 106.5
palm 1.4 109.5
rain 29.3 109.3
rain 33.5 109.5
palm 41.4 109.5
rain 53.5 109.5
rain 129.3 109.3
rain 134.5 109.5
palm 201.4 109.5
rain 233.5 109.5
palm 241.4 109.5
palm 382.4 109.5
rain 235.3 112.3
palm 243.4 112.5
rain 295.3 113.3
palm 303.4 113.5
rain 311.5 113.5
rain 315.3 113.3
palm 363.4 113.5
rain 371.5 113.5
rain 375.3 113.3
palm 49.4 115.5
rain 125.5 115.5
rain 185.5 115.5
rain 313.3 116.3
rain 366.5 115.5
rain 1.3 121.3
rain 21.3 121.3
rain 241.3 121.3
rain 281.3 121.3
rain 289.5 121.5
rain 382.3 121.3
rain 19.3 124.3
rain 23.5 124.5
rain 120.3 124.3
rain 179.3 124.3
rain 183.5 124.5
rain 199.3 124.3
rain 239.3 124.3
rain 243.5 124.5
rain 280.3 124.3
palm 291.4 124.5
palm 351.4 124.5
rain 359.3 124.3
rain 363.5 124.5
rain 1.5 127.5
rain 382.5 127.5
palm 19.4 130.5
rain 23.3 130.4
rain 75.5 130.6
palm 79.4 130.5
palm 120.4 130.5
rain 123.3 130.4
rain 155.5 130.6
palm 159.4 130.5
rain 163.3 130.4
rain 243.3 130.4
rain 255.5 130.6
rain 263.3 130.4
palm 359.4 130.5
rain 99.5 136.6
rain 211.3 136.4
palm 215.4 136.5
rain 251.3 136.4
palm 255.4 136.5
palm 1.4 139.5
palm 21.4 140.5
rain 89.3 139.4
palm 101.4 139.5
rain 153.5 139.6
rain 209.3 139.4
rain 213.5 139.6
rain 249.3 139.4
rain 253.5 139.6
palm 301.4 139.5
palm 362.4 139.5
rain 369.3 139.4
rain 373.5 139.6
palm 382.4 139.5
palm 223.4 143.5
rain 251.5 142.6
rain 255.3 142.4
rain 45.5 145.6
palm 49.4 145.5
rain 53.3 145.4
rain 85.5 145.6
rain 114.3 145.4
rain 185.5 145.6
rain 253.3 145.4
rain 265.5 145.6
palm 269.4 145.5
palm 309.4 145.5
rain 313.3 145.4
rain 333.3 145.4
rain 345.5 145.6
palm 349.4 145.5
rain 353.3 145.4
rain 1.3 151.4
palm 125.4 151.5
rain 129.5 151.6
rain 222.3 151.4
palm 225.4 151.5
rain 261.3 151.4
palm 265.4 151.5
rain 269.5 151.6
rain 309.5 152.6
rain 349.5 151.6
rain 361.3 151.4
rain 382.3 151.4
rain 100.3 155.4
palm 111.4 155.5
rain 120.3 154.4
rain 123.5 154.6
rain 183.5 155.6
rain 223.5 154.6
rain 259.3 154.4
rain 263.5 154.6
palm 271.4 154.5
palm 292.4 154.5
rain 299.3 154.4
palm 312.4 154.5
rain 1.5 157.6
rain 382.5 157.6
rain 43.3 160.4
rain 55.5 160.6
palm 59.4 160.5
rain 63.3 160.4
rain 95.5 160.6
palm 99.4 160.5
palm 119.4 160.5
rain 123.3 160.4
rain 155.5 160.6
rain 203.3 160.4
rain 223.3 160.4
rain 235.5 160.6
rain 276.5 160.6
palm 279.4 160.5
rain 283.3 160.4
rain 315.5 160.6
palm 319.4 160.5
rain 335.5 160.6
palm 339.4 160.5
rain 343.3 160.4
rain 363.3 160.4
rain 375.5 160.6
rain 151.3 167.4
palm 155.4 167.5
rain 200.5 166.6
rain 231.3 166.4
palm 235.4 166.5
rain 239.5 167.6
rain 271.3 166.4
palm 276.4 166.5
rain 279.5 166.6
rain 291.3 166.4
rain 299.5 166.6
rain 311.3 166.4
palm 315.4 166.5
rain 319.5 166.6
rain 332.3 166.4
palm 335.4 166.5
rain 339.5 166.6
rain 371.3 166.4
palm 375.4 166.5
palm 1.4 169.5
rain 129.3 169.4
rain 189.3 169.4
palm 201.4 169.5
palm 222.4 169.5
rain 229.3 169.4
rain 233.5 169.6
palm 281.4 169.5
rain 289.3 169.4
palm 301.4 169.5
rain 309.3 169.4
rain 313.5 169.6
rain 333.5 169.6
palm 341.4 169.5
rain 369.3 169.4
rain 373.5 169.6
palm 382.4 169.5
rain 25.5 176.6
palm 29.4 176.5
rain 33.3 176.4
rain 45.5 176.6
palm 49.4 176.5
rain 73.3 176.4
rain 85.5 176.6
palm 150.4 176.5
rain 153.3 176.4
rain 165.5 176.6
palm 169.4 176.5
rain 173.3 176.4
rain 205.5 176.6
palm 209.4 176.5
rain 246.5 175.6
rain 285.5 175.6
rain 305.5 175.6
palm 329.4 175.5
rain 1.3 181.4
palm 246.4 181.5
rain 249.5 181.6
rain 281.3 181.4
palm 285.4 181.5
rain 329.5 181.6
rain 382.3 181.4
palm 51.4 184.5
palm 251.4 185.5
rain 283.5 184.6
palm 292.4 184.5
rain 1.5 187.6
rain 246.3 187.4
rain 285.3 187.4
rain 382.5 187.6
rain 15.5 191.6
palm 19.4 191.5
rain 43.3 191.4
rain 55.5 191.6
palm 59.4 191.5
rain 63.3 191.4
rain 75.5 191.6
palm 79.4 191.5
rain 83.3 191.4
rain 95.5 191.6
palm 99.4 191.5
rain 115.5 191.6
palm 119.4 191.5
rain 123.3 191.4
rain 135.5 191.6
palm 139.4 191.5
rain 143.3 191.4
rain 155.5 191.6
palm 159.4 191.5
rain 183.3 191.4
rain 195.5 191.6
palm 199.4 191.5
rain 223.3 191.4
rain 235.5 191.6
palm 239.4 191.5
rain 255.5 190.6
rain 284.3 190.4
rain 323.3 191.4
rain 344.3 191.4
rain 80.5 196.6
rain 100.5 196.6
rain 200.5 196.6
rain 251.3 196.4
palm 255.4 196.5
palm 1.4 199.5
palm 62.4 199.5
palm 81.4 199.5
palm 101.4 199.5
palm 161.4 199.5
palm 222.4 199.5
rain 249.3 199.4
rain 253.5 199.6
palm 361.4 199.5
palm 382.4 199.5
palm 43.4 202.5
palm 63.4 202.5
palm 83.4 202.5
palm 124.4 202.5
palm 144.4 202.5
palm 183.4 202.5
rain 195.3 202.4
palm 223.4 202.5
rain 231.5 202.6
rain 251.5 202.6
rain 255.3 202.4
rain 246.5 205.6
palm 249.4 205.5
rain 253.3 205.4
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
