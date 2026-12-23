// Hand-designed map: Farming town, bandar size (250 to 700 founders). Drawn as rows of neighbourhoods in tools/map-plans.py and
// measured by tools/draw-maps.py: change the plan there and run it again, not this file. How to read it: js/data/town-maps.js.
//
// The idea: a market town among its fields. Padi and kampung houses lie all around, up and down the small river, with woods
// and hills at the edges and lakes for the water. The town itself is close together where the station road meets the bridge: the
// padang, two or three streets of shophouses, the food courts and the school, with a few terraces and flats behind. The rice mills
// and works stand beside the railway in the west.
LES.TownMaps.add('farming', 'bandar', `
size 268 147
river 4  0:150 37:115 66:131 94:142 121:123 147:102
centre 122 74

# streets: kind, h (east-west) or v (north-south), x, y, length, width
trunk h 0 62 268 4
street h 3 16 117 2
street h 3 31 262 2
street h 3 47 108 2
street h 3 80 121 2
street h 3 95 262 2
street h 3 111 121 2
street h 3 126 262 2
street h 3 142 96 2
street h 157 15 108 2
street h 138 46 127 2
street h 151 79 114 2
street h 151 110 114 2
street h 127 141 138 2
street v 43 16 17 2
street v 3 16 33 2
main v 108 16 50 3
street v 16 47 19 2
street v 51 47 19 2
street v 34 62 20 2
street v 78 62 20 2
main v 121 62 51 3
street v 35 95 18 2
street v 83 95 18 2
street v 48 111 17 2
street v 3 62 82 2
main v 96 111 33 3
street v 157 15 18 2
street v 189 15 18 2
street v 231 15 18 2
street v 170 31 17 2
street v 214 31 17 2
street v 138 31 35 2
street v 232 46 20 2
street v 219 62 19 2
street v 183 46 51 2
street v 232 79 18 2
street v 197 95 17 2
street v 151 62 66 2
street v 229 110 18 2
street v 263 15 128 2
street v 184 110 33 2
street v 127 126 17 2

# neighbourhoods: name | district letter | x y w h, then what stands in it
place Station Road | N | 0 54 14 8
rail 0 54 s 14x2
station 3 56 s
place Padi Fields | A | 9 4 14 11
padi 9 4 s 14x6
kampung 9 12 s
kampung 14 11 s
kampung 20 12 s
place Kampung | K | 26 3 14 10
kampung 26 4 s
kampung 31 3 s
kampung 37 4 s
kampung 27 10 s
kampung 32 9 s
kampung 37 10 s
place Park | P | 66 4 14 11
park 66 4 s
gym 75 6 s
place Food Court | D | 89 5 13 10
mamak 89 5 s
hawker 95 5 s
mamak 91 11 s
place Kampung 2 | K | 8 21 17 9
kampung 8 21 e
kampung 8 26 s
kampung 14 22 s
kampung 15 27 s
kampung 21 21 s
kampung 21 26 e
place Factory | I | 28 22 12 8
factory 28 22 s
place Works | W | 48 19 14 9
construction 48 24 s
workshop 48 19 s
warehouse 56 19 s
place Flats | F | 65 19 9 11
flat 65 19 s*
flat 65 25 s*
place Justice Quarter | j | 76 19 15 11
police 76 19 s
jail 81 19 s
court 85 19 s
prison 76 24 s
rehab 87 24 s
place Welfare Home | R | 93 21 13 9
welfare 93 22 s
flat 101 21 s
place Factory 2 | I | 7 36 14 10
factory 8 37 s
place Works 2 | W | 23 37 14 9
construction 23 37 s
workshop 31 42 s
warehouse 23 42 s
place Factory 3 | I | 39 38 12 8
factory 39 38 s
place Food Court 2 | D | 53 37 14 9
hawker 53 41 s
mamak 61 37 s
mamak 62 42 s
place Taman | T | 69 36 13 10
terrace 69 36 s
terrace 70 40 s
terrace 69 44 s
place Flats 2 | F | 84 34 12 10
flat 84 35 s
flat 91 34 s
place Flats 3 | F | 98 35 9 11
flat 98 35 s*
flat 98 41 s*
place School and Clinic | Q | 20 53 13 8
hospital 20 53 s
school 28 53 s
place Works 3 | W | 35 50 14 9
construction 35 55 s
workshop 35 50 s
warehouse 43 50 s
place Works 4 | W | 55 50 14 9
construction 55 50 s
workshop 63 55 s
warehouse 55 55 s
place Flats 4 | F | 87 55 20 6
flat 87 55 s*
flat 98 56 s*
place Gateway Square | G | 7 71 13 8
depot 7 73 s
memorial 14 71 s
place Taman 2 | T | 21 67 12 11
terrace 21 67 s
terrace 21 72 s
terrace 21 76 s
place Shophouses | S | 38 67 12 10
shoplot 38 67 s
shoplot 42 67 s
shoplot 46 67 s
shoplot 38 74 s
shoplot 42 74 s
shoplot 46 74 s
place Taman 3 | T | 51 68 12 11
terrace 51 68 s
terrace 51 73 s
terrace 51 77 s
place Offices | O | 64 67 13 11
office 64 67 s
bank 70 67 s
bursa 70 73 s
place Taman 4 | T | 82 69 16 10
terrace 82 69 s
terrace 86 73 s
terrace 83 77 s
place Padang | g | 100 70 20 9
townhall 100 70 s
padang 109 70 s 11x9
place Park 2 | P | 7 83 14 11
gym 7 87 s
park 13 83 s
place Taman 5 | T | 23 83 13 10
terrace 23 83 s
terrace 24 87 s
terrace 23 91 s
place Food Court 3 | D | 38 83 12 11
hawker 38 83 s
mamak 38 90 s
mamak 46 84 e
place Shophouses 2 | S | 52 83 12 10
shoplot 52 83 s
shoplot 56 83 s
shoplot 60 83 s
shoplot 52 90 s
shoplot 56 90 s
shoplot 60 90 s
place Mall | M | 66 84 9 10
mall 66 84 s*
shoplot 66 91 s
shoplot 70 91 s
place Tech Corner | H | 77 83 13 10
techhub 77 83 s
shoplot 82 83 s
shoplot 86 83 s
shoplot 82 90 s
shoplot 86 90 s
place Shophouses 3 | S | 92 84 12 10
shoplot 92 84 s
shoplot 96 84 s
shoplot 100 84 s
shoplot 92 91 s
shoplot 96 91 s
shoplot 100 91 s
place Offices 2 | O | 105 83 15 10
office 105 83 s*
office 105 89 s*
bank 116 86 s
place Wood | f | 6 99 14 11
forest 6 99 s
place Kampung 3 | K | 21 98 13 11
kampung 21 98 s
kampung 26 98 s
kampung 31 99 s
kampung 21 105 e
kampung 26 106 s
kampung 31 105 s
place School and Clinic 2 | Q | 38 101 16 9
school 38 102 s*
hospital 47 101 s
place Taman 6 | T | 70 98 12 11
terrace 70 98 s
terrace 70 103 s
terrace 70 107 s
place Shophouses 4 | S | 89 100 12 10
shoplot 89 100 s
shoplot 93 100 s
shoplot 97 100 s
shoplot 89 107 s
shoplot 93 107 s
shoplot 97 107 s
place Tech Corner 2 | H | 104 98 14 10
techhub 114 98 s
shoplot 104 99 s
shoplot 109 99 s
shoplot 104 105 s
shoplot 108 105 s
place Kampung 4 | K | 7 118 19 7
kampung 7 118 s
kampung 12 119 s
kampung 17 118 s
kampung 22 119 s
kampung 9 122 s
kampung 19 122 s
place Worship Row | J | 28 114 19 10
masjid 28 114 s
tokong 36 114 s
kuil 36 120 s
gereja 42 117 s
place Park 3 | P | 51 114 14 11
park 51 114 s
gym 60 116 s
place Lake | k | 81 114 14 11
lake 81 114 s
place Hill | m | 8 130 14 11
hill 8 130 s
place Padi Fields 2 | A | 25 129 15 11
padi 25 134 s 15x6
kampung 25 129 s
kampung 31 130 s
kampung 37 129 s
place Kampung 5 | K | 43 131 14 10
kampung 43 132 s
kampung 48 131 s
kampung 54 132 s
kampung 44 138 s
kampung 49 137 s
kampung 54 138 s
place Padi Fields 3 | A | 60 129 18 10
padi 65 129 s 13x6
kampung 60 129 s
kampung 60 134 s
kampung 69 136 s
place Lake 2 | k | 80 130 14 11
lake 80 130 s
place Worship Row 2 | J | 165 5 19 9
tokong 165 5 s
gereja 165 11 s
masjid 171 5 s
kuil 179 8 s
place Padi Fields 4 | A | 190 3 14 11
padi 190 3 s 14x6
kampung 190 11 s
kampung 195 10 s
kampung 201 11 s
place Kampung 6 | K | 219 3 17 9
kampung 219 3 e
kampung 219 8 s
kampung 225 4 s
kampung 226 9 s
kampung 232 3 s
kampung 232 8 e
place Padi Fields 5 | A | 242 3 15 11
padi 242 8 s 15x6
kampung 242 3 s
kampung 248 4 s
kampung 254 3 s
place School and Clinic 3 | Q | 160 21 13 9
school 160 22 s
hospital 166 21 s
place Lake 3 | k | 174 18 14 11
lake 174 18 s
place Flats 5 | F | 192 18 9 11
flat 192 18 s*
flat 192 24 s*
place Lake 4 | k | 202 19 14 11
lake 202 19 s
place Kampung 7 | K | 217 18 13 11
kampung 217 18 s
kampung 222 18 s
kampung 227 19 s
kampung 217 25 e
kampung 222 26 s
kampung 227 25 s
place School and Clinic 4 | Q | 234 22 13 8
hospital 234 22 s
school 242 22 s
place Wood 2 | f | 248 18 14 11
forest 248 18 s
place Shophouses 5 | S | 142 35 12 10
shoplot 142 35 s
shoplot 146 35 s
shoplot 150 35 s
shoplot 142 42 s
shoplot 146 42 s
shoplot 150 42 s
place Shophouses 6 | S | 156 34 12 10
shoplot 156 34 s
shoplot 160 34 s
shoplot 164 34 s
shoplot 156 41 s
shoplot 160 41 s
shoplot 164 41 s
place Night Out | V | 173 34 13 11
cinema 173 34 s
karaoke 180 34 s
bowling 173 41 s
futsal 180 40 s
place Flats 6 | F | 187 35 12 10
flat 187 36 s
flat 194 35 s
place Condos | C | 200 34 13 10
condo 200 34 s
condo 205 35 s
condo 210 34 s
place Taman 7 | T | 217 35 16 10
terrace 217 35 s
terrace 221 39 s
terrace 218 43 s
place Campus | U | 234 34 13 9
university 234 34 s
place Flats 7 | F | 142 50 9 11
flat 142 50 s*
flat 142 56 s*
place Shophouses 7 | S | 153 49 15 11
shoplot 165 49 e
shoplot 165 53 e
shoplot 153 57 s
shoplot 157 57 s
shoplot 161 57 s
shoplot 157 50 s
place Food Court 4 | D | 169 51 13 10
mamak 169 51 s
hawker 175 51 s
mamak 171 57 s
place Flats 8 | F | 187 49 9 11
flat 187 49 s*
flat 187 55 s*
place Mall 2 | M | 198 51 9 10
mall 198 51 s*
shoplot 198 58 s
shoplot 202 58 s
place Condos 2 | C | 208 49 9 11
condo 208 49 s*
condo 208 53 s*
condo 208 57 s*
place Night Out 2 | V | 218 50 13 11
futsal 218 50 s
bowling 225 51 s
cinema 225 56 s
karaoke 218 57 s
place Condos 3 | C | 236 50 9 11
condo 236 50 s*
condo 236 54 s*
condo 236 58 s*
place Condos 4 | C | 247 52 14 9
condo 247 52 s
condo 252 52 s*
condo 252 57 s*
place Night Out 3 | V | 155 67 13 11
cinema 155 67 s
karaoke 162 67 s
bowling 155 74 s
futsal 162 73 s
place Taman 8 | T | 170 67 12 11
terrace 170 67 s
terrace 170 72 s
terrace 170 76 s
place School and Clinic 5 | Q | 202 69 16 9
school 202 70 s*
hospital 211 69 s
place Worship Row 3 | J | 223 68 19 10
masjid 223 68 s
tokong 231 68 s
kuil 231 74 s
gereja 237 71 s
place Kampung 8 | K | 243 71 19 7
kampung 243 71 s
kampung 248 72 s
kampung 253 71 s
kampung 258 72 s
kampung 245 75 s
kampung 255 75 s
place Park 4 | P | 155 83 14 11
gym 155 87 s
park 161 83 s
place Dining Corner | Y | 170 82 12 10
finedine 170 82 s
spa 170 88 s
lounge 178 82 s
place Food Court 5 | D | 187 85 14 9
hawker 187 89 s
mamak 195 85 s
mamak 196 90 s
place Night Out 4 | V | 203 83 13 11
cinema 203 83 s
karaoke 210 83 s
bowling 203 90 s
futsal 210 89 s
place College and Library | E | 218 82 13 10
kolej 218 82 s
library 225 82 s
hall 221 88 s
place Flats 9 | F | 236 83 9 11
flat 236 83 s*
flat 236 89 s*
place Taman 9 | T | 246 82 16 10
terrace 246 82 s
terrace 250 86 s
terrace 247 90 s
place College and Library 2 | E | 155 99 13 10
hall 155 99 s
library 155 104 s
kolej 162 102 s
place Taman 10 | T | 170 98 12 11
terrace 170 98 s
terrace 170 103 s
terrace 170 107 s
place Condos 5 | C | 183 99 13 10
condo 183 99 s
condo 188 100 s
condo 193 99 s
place Taman 11 | T | 201 98 16 10
terrace 201 98 s
terrace 205 102 s
terrace 202 106 s
place Kampung 9 | K | 219 99 14 10
kampung 219 100 s
kampung 224 99 s
kampung 230 100 s
kampung 220 106 s
kampung 225 105 s
kampung 230 106 s
place Bungalow Hill | B | 234 98 13 10
bungalow 234 98 s
bungalow 241 99 s
bungalow 235 104 s
bungalow 242 104 s
place Park 5 | P | 154 114 14 11
park 154 114 s
gym 163 116 s
place School and Clinic 6 | Q | 188 116 13 9
school 188 117 s
hospital 194 116 s
place Bungalow Hill 2 | B | 202 114 12 11
bungalow 202 114 e
bungalow 208 114 s
bungalow 202 121 s
bungalow 209 120 e
place Kampung 10 | K | 215 113 13 11
kampung 215 113 s
kampung 220 113 s
kampung 225 114 s
kampung 215 120 e
kampung 220 121 s
kampung 225 120 s
place Golf Club | Z | 233 114 14 11
golf 233 114 s
place Padi Fields 6 | A | 248 113 14 11
padi 248 113 s 14x6
kampung 248 121 s
kampung 253 120 s
kampung 259 121 s
place Padi Fields 7 | A | 139 129 14 11
padi 139 129 s 14x6
kampung 139 137 s
kampung 144 136 s
kampung 150 137 s
place Kampung 11 | K | 162 129 13 11
kampung 162 129 s
kampung 167 129 s
kampung 172 130 s
kampung 162 136 e
kampung 167 137 s
kampung 172 136 s
place Worship Row 4 | J | 194 129 19 10
masjid 194 129 s
tokong 202 129 s
kuil 202 135 s
gereja 208 132 s
place Hill 2 | m | 221 129 14 11
hill 221 129 s
place Hill 3 | m | 242 129 14 11
hill 242 129 s

# plots the town grows on, in the order they are built
grow 71 50 palm
grow 187 67 scrub
grow 105 3 forest
grow 55 99 palm
grow 66 114 scrub
grow 169 113 forest
grow 49 3 palm
grow 248 98 scrub
grow 248 34 forest

# trees
palm 153.4 5.4
bush 142.4 6.4
bush 149.4 9.4
palm 137.4 11.4
palm 144.4 14.4
bush 132.4 15.4
bush 139.4 18.4
palm 126.4 20.4
palm 133.4 23.4
bush 121.4 24.4
bush 128.4 27.4
palm 116.4 29.4
bush 122.4 36.4
palm 121.4 41.4
bush 122.4 45.4
palm 113.4 47.4
palm 125.4 50.4
bush 116.4 51.4
bush 129.4 54.4
palm 120.4 56.4
palm 133.4 59.4
bush 124.4 60.4
palm 139.4 68.4
bush 129.4 69.4
bush 141.4 72.4
palm 132.4 74.4
palm 144.4 77.4
bush 134.4 78.4
bush 146.4 81.4
palm 137.4 83.4
palm 148.4 86.4
bush 138.4 87.4
palm 139.4 92.4
bush 147.4 99.4
palm 136.4 101.4
palm 144.4 104.4
bush 133.4 105.4
bush 141.4 108.4
palm 129.4 110.4
palm 136.4 113.4
bush 125.4 114.4
bush 133.4 117.4
palm 121.4 119.4
palm 129.4 122.4
bush 118.4 123.4
palm 121.4 131.4
bush 110.4 132.4
bush 117.4 135.4
palm 105.4 137.4
palm 113.4 140.4
bush 102.4 141.4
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
rain 3.5 4.5
rain 24.5 4.5
rain 43.5 4.5
rain 64.5 4.5
rain 79.3 4.3
rain 83.5 4.5
rain 103.5 4.5
rain 120.3 4.3
rain 123.5 4.5
palm 131.4 4.5
rain 139.3 4.3
rain 159.3 4.3
rain 163.5 4.5
rain 179.3 4.3
rain 183.5 4.5
palm 211.4 4.5
rain 239.3 4.3
palm 252.4 4.5
rain 259.3 4.3
rain 263.5 4.5
rain 1.5 7.5
rain 5.3 7.3
palm 34.4 7.5
rain 41.5 7.5
rain 45.3 7.3
rain 81.5 7.5
rain 85.3 7.3
rain 121.5 7.5
rain 125.3 7.3
palm 133.4 7.5
palm 153.4 8.5
rain 161.5 7.5
rain 185.3 7.3
rain 205.3 7.3
palm 213.4 7.5
rain 261.5 7.5
rain 265.3 7.3
rain 3.3 10.4
rain 24.3 10.4
rain 43.3 10.4
rain 64.3 10.4
rain 83.3 10.4
palm 100.4 11.5
rain 103.3 10.4
palm 120.4 10.5
rain 123.3 10.4
rain 156.5 10.6
palm 159.4 10.5
rain 163.3 10.4
palm 199.4 10.5
rain 215.5 10.6
rain 223.3 10.4
rain 236.5 11.6
palm 239.4 10.5
palm 259.4 10.5
rain 263.3 10.4
rain 151.3 16.4
palm 155.4 16.4
palm 1.4 19.4
rain 9.3 19.4
rain 13.5 19.6
palm 21.4 19.4
rain 29.3 19.4
rain 33.5 19.6
palm 41.4 19.4
rain 93.5 19.6
palm 101.4 19.4
rain 113.5 19.6
palm 121.4 19.4
palm 142.4 19.4
rain 149.3 19.4
rain 153.5 19.6
palm 161.4 19.4
rain 169.3 19.4
rain 234.5 19.6
palm 241.4 19.4
palm 63.4 22.4
rain 112.5 22.6
rain 115.3 22.4
rain 136.3 22.4
palm 143.4 22.4
rain 151.5 22.6
rain 155.3 22.4
palm 223.4 23.4
rain 6.5 25.6
rain 26.5 25.6
rain 46.5 25.6
rain 93.3 26.4
rain 113.3 25.4
rain 133.3 26.4
rain 145.5 25.6
palm 149.4 25.4
rain 153.3 25.4
rain 266.5 25.6
rain 1.3 31.4
palm 266.4 31.4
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
palm 112.4 34.4
palm 131.4 34.4
palm 191.4 34.4
palm 231.4 34.4
rain 1.5 37.5
rain 6.3 37.3
rain 21.5 37.5
palm 53.4 37.4
rain 82.5 37.5
rain 125.3 37.3
palm 133.4 37.4
rain 266.3 37.3
rain 124.3 40.3
rain 135.5 40.5
rain 143.3 40.3
palm 219.4 40.4
rain 131.3 46.3
palm 135.4 46.4
palm 1.4 49.4
rain 9.3 50.3
rain 13.5 50.5
palm 21.4 50.4
rain 29.3 50.3
rain 33.5 50.5
rain 89.3 50.3
rain 93.5 50.5
palm 101.4 50.4
rain 113.5 50.5
rain 129.3 49.3
rain 133.5 49.5
rain 153.5 49.5
palm 162.4 49.4
rain 170.3 49.3
rain 173.5 49.5
palm 181.4 49.4
palm 201.4 49.4
rain 229.3 49.3
rain 249.3 49.3
rain 253.5 49.5
palm 261.4 49.4
palm 3.4 52.4
rain 91.5 53.5
rain 96.3 52.3
palm 104.4 52.4
rain 112.5 53.5
rain 132.5 52.5
rain 135.3 52.3
rain 152.5 52.5
rain 155.3 52.3
palm 163.4 52.4
rain 113.3 56.3
rain 133.3 55.3
rain 153.3 55.3
rain 266.5 55.5
rain 1.5 67.5
rain 6.3 67.3
palm 13.4 67.5
rain 81.5 67.5
rain 85.3 67.3
palm 93.4 67.5
rain 101.5 67.5
rain 105.3 67.3
palm 113.4 67.5
rain 125.3 67.3
rain 142.5 67.5
rain 145.3 67.3
rain 202.5 67.5
rain 205.3 67.3
palm 213.4 67.5
rain 241.5 67.5
rain 245.3 67.3
palm 253.4 67.5
rain 261.5 67.5
rain 266.3 67.3
rain 23.3 70.3
palm 59.4 71.5
rain 75.5 70.5
rain 95.5 70.5
rain 144.3 70.3
palm 179.4 70.5
palm 259.4 70.5
palm 96.4 76.5
rain 131.3 77.3
rain 239.5 76.5
rain 251.3 76.3
rain 259.5 77.5
palm 1.4 79.5
rain 129.3 80.3
rain 149.3 79.3
rain 11.5 83.5
rain 36.3 83.3
rain 116.3 83.3
rain 132.5 82.5
rain 155.3 82.3
rain 191.5 82.5
rain 195.3 82.3
rain 6.5 85.5
rain 125.5 85.5
palm 129.4 85.5
rain 133.3 85.3
rain 154.3 85.3
rain 186.5 85.5
palm 189.4 85.5
rain 193.3 85.3
rain 246.5 85.5
rain 266.5 85.5
rain 1.3 91.3
palm 45.4 91.5
rain 49.5 91.5
palm 125.4 91.5
rain 129.5 91.5
rain 149.5 91.5
rain 229.5 91.5
rain 261.3 91.3
palm 266.4 91.5
rain 1.5 97.5
rain 41.5 98.5
rain 45.3 98.3
palm 53.4 98.5
rain 86.3 98.3
palm 93.4 98.5
rain 101.5 98.5
rain 125.3 98.3
palm 133.4 98.5
rain 162.5 98.5
rain 165.3 98.3
palm 214.4 98.5
rain 221.5 98.5
rain 266.3 97.3
palm 79.4 101.5
palm 119.4 100.5
palm 179.4 101.5
palm 200.4 101.5
rain 203.3 101.3
rain 119.5 106.5
rain 200.5 106.5
palm 215.4 106.5
palm 1.4 109.5
palm 21.4 109.5
palm 41.4 109.5
palm 102.4 109.5
rain 113.5 109.5
rain 149.3 109.3
palm 143.4 112.5
palm 163.4 113.5
rain 191.5 113.5
rain 195.3 113.3
rain 6.5 115.5
palm 9.4 115.5
rain 13.3 115.3
rain 25.5 115.5
rain 45.5 115.5
rain 105.5 115.5
palm 109.4 115.5
rain 113.3 115.3
rain 145.5 115.5
palm 149.4 115.5
rain 266.5 115.5
rain 1.3 121.3
palm 26.4 121.5
rain 42.3 122.3
palm 46.4 121.5
rain 101.3 121.3
palm 105.4 121.5
rain 109.5 121.5
rain 141.3 121.3
palm 145.4 121.5
rain 149.5 121.5
palm 266.4 121.5
rain 23.5 124.5
rain 60.3 124.3
rain 63.5 124.5
rain 100.3 124.3
rain 103.5 124.5
palm 111.4 124.5
palm 132.4 124.5
rain 139.3 124.3
rain 143.5 124.5
rain 163.5 124.5
rain 1.5 127.5
rain 266.3 127.3
rain 23.3 130.4
rain 35.5 130.6
rain 43.3 130.4
rain 55.5 130.6
palm 100.4 130.5
rain 103.3 130.4
rain 124.3 130.4
rain 135.5 130.6
rain 155.5 130.6
palm 159.4 130.5
rain 176.5 130.6
palm 179.4 130.5
rain 215.5 130.6
palm 219.4 130.5
rain 236.5 130.6
palm 239.4 130.5
palm 259.4 130.5
palm 75.4 136.5
rain 100.5 136.6
rain 120.5 136.6
rain 131.3 136.4
palm 135.4 136.5
palm 155.4 136.5
rain 159.5 136.6
palm 176.4 136.5
rain 179.5 136.6
rain 191.3 136.4
rain 212.3 136.4
palm 215.4 136.5
rain 219.5 136.6
palm 236.4 136.5
rain 239.5 136.6
rain 259.5 136.6
palm 1.4 139.5
palm 41.4 139.5
palm 61.4 139.5
rain 73.5 139.6
palm 121.4 139.5
rain 130.3 139.4
rain 133.5 139.6
rain 154.5 139.6
palm 181.4 139.5
rain 189.3 139.4
rain 193.5 139.6
rain 209.3 139.4
rain 213.5 139.6
palm 261.4 139.5
rain 111.5 143.6
rain 116.3 142.4
palm 123.4 142.5
rain 5.5 145.6
palm 9.4 145.5
rain 13.3 145.4
rain 25.5 145.6
palm 29.4 145.5
rain 33.3 145.4
rain 45.5 145.6
palm 49.4 145.5
rain 53.3 145.4
rain 65.5 145.6
palm 69.4 145.5
rain 73.3 145.4
rain 85.5 145.6
palm 89.4 145.5
rain 93.3 145.4
rain 114.3 145.4
rain 125.5 145.6
palm 129.4 145.5
rain 133.3 145.4
rain 145.5 145.6
palm 149.4 145.5
rain 153.3 145.4
rain 165.5 145.6
palm 169.4 145.5
rain 173.3 145.4
rain 185.5 145.6
palm 189.4 145.5
rain 193.3 145.4
rain 205.5 145.6
palm 209.4 145.5
rain 213.3 145.4
rain 225.5 145.6
palm 229.4 145.5
rain 233.3 145.4
rain 245.5 145.6
palm 249.4 145.5
rain 253.3 145.4
rain 265.5 145.6
`);
