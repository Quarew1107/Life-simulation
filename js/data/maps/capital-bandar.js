// Hand-designed map: Capital town, bandar size (250 to 700 founders). Drawn as rows of neighbourhoods in tools/map-plans.py and
// measured by tools/draw-maps.py: change the plan there and run it again, not this file. How to read it: js/data/town-maps.js.
//
// The idea: a seat of government laid out on the east bank. The station road crosses the river to the square with the town hall;
// offices, banks and malls stand round it, and a chain of lakes and parks makes a green axis through the middle. Condos and the
// bungalow hills lie behind the towers, the old shophouse town and the flats across the water in the west, and the few factories
// stay in one corner.
LES.TownMaps.add('capital', 'bandar', `
size 272 147
river 6  0:98 26:109 56:122 85:114 118:101 147:114
centre 138 74

# streets: kind, h (east-west) or v (north-south), x, y, length, width
trunk h 0 62 272 4
street h 3 16 92 2
street h 3 31 266 2
street h 3 47 92 2
street h 3 80 92 2
street h 3 95 266 2
street h 3 111 92 2
street h 3 126 266 2
street h 3 142 92 2
street h 122 15 147 2
street h 135 46 134 2
street h 135 79 134 2
street h 122 110 147 2
street h 122 141 147 2
street v 41 16 17 2
street v 3 16 33 2
street v 16 47 19 2
street v 49 47 19 2
street v 35 62 20 2
street v 62 62 20 2
street v 46 95 18 2
main v 92 16 128 3
street v 3 62 82 2
street v 52 126 18 2
street v 122 15 18 2
street v 160 15 18 2
street v 222 15 33 2
street v 177 31 17 2
street v 161 62 19 2
street v 213 62 19 2
street v 135 31 81 2
street v 183 95 17 2
street v 235 95 17 2
street v 209 95 33 2
street v 158 110 18 2
street v 267 15 128 2
street v 122 110 33 2
street v 172 126 17 2
street v 222 126 17 2

# neighbourhoods: name | district letter | x y w h, then what stands in it
place Station Road | N | 0 54 14 8
rail 0 54 s 14x2
station 3 56 s
place Works | W | 9 6 14 9
construction 9 11 s
workshop 9 6 s
warehouse 17 6 s
place Factory | I | 26 7 12 8
factory 26 7 s
place Factory 2 | I | 46 3 14 10
factory 47 4 s
place Works 2 | W | 63 6 14 9
construction 63 6 s
workshop 71 11 s
warehouse 63 11 s
place Flats | F | 80 3 9 11
flat 80 3 s*
flat 80 9 s*
place Factory 3 | I | 9 22 12 8
factory 9 22 s
place Works 3 | W | 24 19 14 9
construction 24 24 s
workshop 24 19 s
warehouse 32 19 s
place Factory 4 | I | 45 19 14 10
factory 46 20 s
place Works 4 | W | 61 21 14 9
construction 61 21 s
workshop 69 26 s
warehouse 61 26 s
place Park | P | 77 19 14 11
park 77 19 s
gym 86 21 s
place Flats 2 | F | 8 36 12 10
flat 8 37 s
flat 15 36 s
place Welfare Home | R | 22 37 13 9
welfare 22 38 s
flat 30 37 s
place Flats 3 | F | 37 37 15 9
flat 37 37 e*
flat 43 40 s*
place Flats 4 | F | 70 40 20 6
flat 70 40 s*
flat 81 41 s*
place Food Court | D | 20 51 13 10
mamak 20 51 s
hawker 26 51 s
mamak 22 57 s
place School and Clinic | Q | 35 53 13 8
hospital 35 53 s
school 43 53 s
place Flats 5 | F | 53 50 9 11
flat 53 50 s*
flat 53 56 s*
place Lake | k | 64 50 14 11
lake 64 50 s
place Mall | M | 80 50 11 9
mall 80 50 s
shoplot 87 50 s
shoplot 87 56 s
place Gateway Square | G | 6 71 13 8
depot 6 73 s
memorial 13 71 s
place Taman | T | 38 67 13 10
terrace 38 67 s
terrace 39 71 s
terrace 38 75 s
place Flats 6 | F | 52 68 9 11
flat 52 68 s*
flat 52 74 s*
place Shophouses | S | 65 69 12 10
shoplot 65 69 s
shoplot 69 69 s
shoplot 73 69 s
shoplot 65 76 s
shoplot 69 76 s
shoplot 73 76 s
place Offices | O | 78 67 13 11
office 78 67 s
bank 84 67 s
bursa 84 73 s
place Taman 2 | T | 8 83 12 11
terrace 8 83 s
terrace 8 88 s
terrace 8 92 s
place Shophouses 2 | S | 23 83 16 10
shoplot 23 90 s
shoplot 27 90 s
shoplot 31 90 s
shoplot 35 90 s
shoplot 25 84 s
shoplot 32 84 s
place Park 2 | P | 42 83 14 11
gym 42 87 s
park 48 83 s
place School and Clinic 2 | Q | 58 83 16 9
school 58 84 s*
hospital 67 83 s
place Park 3 | P | 9 99 14 11
park 9 99 s
gym 18 101 s
place Taman 3 | T | 26 98 17 12
terrace 26 98 e
terrace 31 99 s
terrace 31 105 s
place Worship Row | J | 52 98 19 10
masjid 52 98 s
tokong 60 98 s
kuil 60 104 s
gereja 66 101 s
place Food Court 2 | D | 75 101 14 9
hawker 75 105 s
mamak 83 101 s
mamak 84 106 s
place Wood | f | 8 114 14 11
forest 8 114 s
place Kampung | K | 25 114 14 10
kampung 25 115 s
kampung 30 114 s
kampung 36 115 s
kampung 26 121 s
kampung 31 120 s
kampung 36 121 s
place Taman 4 | T | 42 114 12 11
terrace 42 114 s
terrace 42 119 s
terrace 42 123 s
place Kampung 2 | K | 57 114 17 9
kampung 57 114 e
kampung 57 119 s
kampung 63 115 s
kampung 64 120 s
kampung 70 114 s
kampung 70 119 e
place Taman 5 | T | 77 115 13 10
terrace 77 115 s
terrace 78 119 s
terrace 77 123 s
place Kampung 3 | K | 7 130 13 11
kampung 7 130 s
kampung 12 130 s
kampung 17 131 s
kampung 7 137 e
kampung 12 138 s
kampung 17 137 s
place Padi Fields | A | 22 129 14 11
padi 22 129 s 14x6
kampung 22 137 s
kampung 27 136 s
kampung 33 137 s
place Hill | m | 37 130 14 11
hill 37 130 s
place Kampung 4 | K | 56 134 19 7
kampung 56 134 s
kampung 61 135 s
kampung 66 134 s
kampung 71 135 s
kampung 58 138 s
kampung 68 138 s
place Kampung 5 | K | 77 131 14 10
kampung 77 132 s
kampung 82 131 s
kampung 88 132 s
kampung 78 138 s
kampung 83 137 s
kampung 88 138 s
place School and Clinic 3 | Q | 126 5 13 9
school 126 6 s
hospital 132 5 s
place Food Court 3 | D | 140 3 12 11
hawker 140 3 s
mamak 140 10 s
mamak 148 4 e
place Worship Row 2 | J | 153 5 19 9
tokong 153 5 s
gereja 153 11 s
masjid 159 5 s
kuil 167 8 s
place Shophouses 3 | S | 177 3 15 11
shoplot 189 3 e
shoplot 189 7 e
shoplot 177 11 s
shoplot 181 11 s
shoplot 185 11 s
shoplot 181 4 s
place Flats 7 | F | 193 5 15 9
flat 193 5 e*
flat 199 8 s*
place Taman 6 | T | 213 3 12 11
terrace 213 3 s
terrace 213 8 s
terrace 213 12 s
place Flats 8 | F | 227 3 9 11
flat 227 3 s*
flat 227 9 s*
place Flats 9 | F | 241 3 9 11
flat 241 3 s*
flat 241 9 s*
place Wood 2 | f | 252 3 14 11
forest 252 3 s
place Lake 2 | k | 144 18 14 11
lake 144 18 s
place Night Out | V | 166 18 13 11
cinema 166 18 s
karaoke 173 18 s
bowling 166 25 s
futsal 173 24 s
place Taman 7 | T | 183 18 17 12
terrace 183 18 e
terrace 188 19 s
terrace 188 25 s
place Park 4 | P | 204 18 14 11
gym 204 22 s
park 210 18 s
place Campus | U | 225 21 13 9
university 225 21 s
place School and Clinic 4 | Q | 239 22 13 8
hospital 239 22 s
school 247 22 s
place Condos | C | 253 20 13 10
condo 253 20 s
condo 258 21 s
condo 263 20 s
place Shophouses 4 | S | 139 37 20 8
shoplot 139 42 s
shoplot 143 42 s
shoplot 147 42 s
shoplot 151 42 s
shoplot 155 42 s
shoplot 147 37 s
place Justice Quarter | j | 161 34 15 11
police 161 34 s
jail 166 34 s
court 170 34 s
prison 161 39 s
rehab 172 39 s
place Offices 2 | O | 181 34 15 10
office 181 34 s*
office 181 40 s*
bank 192 37 s
place Shophouses 5 | S | 198 35 12 10
shoplot 198 35 s
shoplot 202 35 s
shoplot 206 35 s
shoplot 198 42 s
shoplot 202 42 s
shoplot 206 42 s
place Condos 2 | C | 212 34 9 11
condo 212 34 s*
condo 212 38 s*
condo 212 42 s*
place College and Library | E | 240 34 13 10
kolej 240 34 s
library 247 34 s
hall 243 40 s
place Taman 8 | T | 254 34 12 11
terrace 254 34 s
terrace 254 39 s
terrace 254 43 s
place Tech Corner | H | 140 51 13 10
techhub 140 51 s
shoplot 145 51 s
shoplot 149 51 s
shoplot 145 58 s
shoplot 149 58 s
place Tech Corner 2 | H | 173 51 14 10
techhub 183 51 s
shoplot 173 52 s
shoplot 178 52 s
shoplot 173 58 s
shoplot 177 58 s
place College and Library 2 | E | 189 49 13 10
hall 189 49 s
library 189 54 s
kolej 196 52 s
place Night Out 2 | V | 204 50 13 11
futsal 204 50 s
bowling 211 51 s
cinema 211 56 s
karaoke 204 57 s
place Condos 3 | C | 219 49 14 10
condo 219 49 e*
condo 224 50 e*
condo 229 49 e*
place Dining Corner | Y | 235 51 12 10
finedine 235 51 s
spa 235 57 s
lounge 243 51 s
place Taman 9 | T | 249 49 16 10
terrace 249 49 s
terrace 253 53 s
terrace 250 57 s
place Mall 2 | M | 139 68 9 10
mall 139 68 s*
shoplot 139 75 s
shoplot 143 75 s
place Mall 3 | M | 149 67 11 9
mall 149 67 s
shoplot 156 67 s
shoplot 156 73 s
place Night Out 3 | V | 165 67 13 11
cinema 165 67 s
karaoke 172 67 s
bowling 165 74 s
futsal 172 73 s
place Offices 3 | O | 179 67 16 11
office 179 67 s
office 185 68 s
bank 191 72 s
place School and Clinic 5 | Q | 196 67 16 9
school 196 68 s*
hospital 205 67 s
place Food Court 4 | D | 217 68 13 10
mamak 217 68 s
hawker 223 68 s
mamak 219 74 s
place Worship Row 3 | J | 232 67 19 10
masjid 232 67 s
tokong 240 67 s
kuil 240 73 s
gereja 246 70 s
place Condos 4 | C | 252 69 14 9
condo 252 69 s
condo 257 69 s*
condo 257 74 s*
place Padang | g | 139 85 20 9
townhall 139 85 s
padang 148 85 s 11x9
place Shophouses 6 | S | 161 82 16 10
shoplot 161 89 s
shoplot 165 89 s
shoplot 169 89 s
shoplot 173 89 s
shoplot 163 83 s
shoplot 170 83 s
place Offices 4 | O | 179 84 15 10
office 179 84 s*
office 179 90 s*
bank 190 87 s
place Tech Corner 3 | H | 196 82 13 10
techhub 196 82 s
shoplot 201 82 s
shoplot 205 82 s
shoplot 201 89 s
shoplot 205 89 s
place Night Out 4 | V | 211 83 13 11
cinema 211 83 s
karaoke 218 83 s
bowling 211 90 s
futsal 218 89 s
place Taman 10 | T | 226 88 25 6
terrace 226 88 s
terrace 239 88 s
terrace 232 92 s
place Golf Club | Z | 252 83 14 11
golf 252 83 s
place Offices 5 | O | 138 98 16 11
office 138 98 s
office 144 99 s
bank 150 103 s
place Offices 6 | O | 155 98 15 10
office 155 98 s*
office 155 104 s*
bank 166 101 s
place Dining Corner 2 | Y | 171 99 11 10
lounge 171 99 s
finedine 176 99 s
spa 176 105 s
place Dining Corner 3 | Y | 186 98 12 10
finedine 186 98 s
spa 186 104 s
lounge 194 98 s
place Condos 5 | C | 199 98 9 11
condo 199 98 s*
condo 199 102 s*
condo 199 106 s*
place Shophouses 7 | S | 212 99 12 10
shoplot 212 99 s
shoplot 216 99 s
shoplot 220 99 s
shoplot 212 106 s
shoplot 216 106 s
shoplot 220 106 s
place Condos 6 | C | 225 98 9 11
condo 225 98 s*
condo 225 102 s*
condo 225 106 s*
place Bungalow Hill | B | 238 98 13 10
bungalow 238 98 s
bungalow 245 99 s
bungalow 239 104 s
bungalow 246 104 s
place Lake 3 | k | 142 113 14 11
lake 142 113 s
place Park 5 | P | 162 113 14 11
park 162 113 s
gym 171 115 s
place School and Clinic 6 | Q | 194 116 13 9
school 194 117 s
hospital 200 116 s
place Food Court 5 | D | 215 116 14 9
hawker 215 120 s
mamak 223 116 s
mamak 224 121 s
place Condos 7 | C | 233 113 14 10
condo 233 113 e*
condo 238 114 e*
condo 243 113 e*
place Bungalow Hill 2 | B | 251 114 12 11
bungalow 251 114 e
bungalow 257 114 s
bungalow 251 121 s
bungalow 258 120 e
place Lake 4 | k | 129 129 14 11
lake 129 129 s
place Worship Row 4 | J | 148 129 19 10
masjid 148 129 s
tokong 156 129 s
kuil 156 135 s
gereja 162 132 s
place Bungalow Hill 3 | B | 179 129 19 9
bungalow 179 129 s
bungalow 186 129 s
bungalow 193 130 s
bungalow 183 134 s
place Hill 2 | m | 203 129 14 11
hill 203 129 s
place Bungalow Hill 4 | B | 230 130 13 10
bungalow 230 130 s
bungalow 237 131 s
bungalow 231 136 s
bungalow 238 136 s
place Hill 3 | m | 248 129 14 11
hill 248 129 s

# plots the town grows on, in the order they are built
grow 156 49 palm
grow 126 114 scrub
grow 127 19 forest
grow 76 83 palm
grow 178 114 scrub
grow 54 34 forest
grow 20 67 palm
grow 225 34 scrub
grow 252 98 forest

# trees
palm 108.4 5.4
bush 96.4 6.4
bush 109.4 9.4
palm 98.4 11.4
palm 112.4 14.4
bush 100.4 15.4
bush 114.4 18.4
palm 103.4 20.4
palm 116.4 23.4
bush 105.4 24.4
bush 118.4 27.4
palm 107.4 29.4
bush 122.4 36.4
palm 112.4 38.4
palm 125.4 41.4
bush 114.4 42.4
bush 127.4 45.4
palm 116.4 47.4
palm 129.4 50.4
bush 118.4 51.4
bush 130.4 54.4
palm 119.4 56.4
palm 131.4 59.4
bush 119.4 60.4
palm 129.4 68.4
bush 117.4 69.4
bush 128.4 72.4
palm 115.4 74.4
palm 126.4 77.4
bush 113.4 78.4
bush 124.4 81.4
palm 111.4 83.4
palm 122.4 86.4
bush 110.4 87.4
bush 121.4 90.4
palm 108.4 92.4
bush 116.4 99.4
palm 103.4 101.4
palm 113.4 104.4
bush 101.4 105.4
bush 112.4 108.4
palm 99.4 110.4
palm 110.4 113.4
bush 98.4 114.4
bush 110.4 117.4
palm 98.4 119.4
palm 110.4 122.4
bush 98.4 123.4
palm 114.4 131.4
bush 103.4 132.4
bush 117.4 135.4
palm 106.4 137.4
bush 108.4 141.4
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
rain 3.5 4.5
palm 11.4 4.5
rain 19.3 4.3
rain 23.5 4.5
palm 31.4 4.5
rain 39.3 4.3
rain 43.5 4.5
rain 60.3 4.3
rain 63.5 4.5
palm 71.4 4.5
palm 91.4 4.5
palm 111.4 4.5
rain 119.3 4.3
rain 123.5 4.5
palm 171.4 4.5
rain 179.3 4.3
rain 199.3 4.3
rain 203.5 4.5
palm 211.4 4.5
rain 239.3 4.3
rain 1.5 7.5
rain 5.3 7.3
rain 41.5 7.5
rain 45.3 7.3
rain 61.5 7.5
palm 93.4 7.5
palm 113.4 7.5
rain 121.5 7.5
palm 173.4 7.5
rain 186.3 7.3
rain 3.3 10.4
rain 24.3 10.4
palm 39.4 10.5
rain 43.3 10.4
palm 60.4 10.5
rain 95.5 10.6
rain 115.5 10.6
palm 119.4 10.5
rain 123.3 10.4
rain 175.5 10.6
palm 239.4 10.5
palm 96.4 16.4
rain 119.5 16.6
palm 1.4 19.4
rain 9.3 19.4
rain 13.5 19.6
palm 21.4 19.4
palm 61.4 19.4
rain 69.3 19.4
rain 73.5 19.6
rain 89.3 19.4
palm 142.4 19.4
palm 181.4 19.4
palm 201.4 19.4
rain 229.3 19.4
rain 233.5 19.6
palm 241.4 19.4
rain 249.3 19.4
palm 261.4 19.4
rain 270.3 19.4
palm 44.4 22.4
rain 96.3 22.4
palm 163.4 22.4
rain 191.5 22.6
rain 196.3 22.4
rain 6.5 25.6
rain 125.5 25.6
rain 186.5 26.6
palm 270.4 25.4
rain 1.3 31.4
rain 270.5 31.6
palm 11.4 34.4
rain 19.3 34.3
rain 23.5 34.5
palm 31.4 34.4
rain 39.3 34.3
rain 43.5 34.5
palm 51.4 34.4
palm 71.4 34.4
rain 79.3 34.3
rain 83.5 34.5
rain 99.3 34.3
rain 103.5 34.5
palm 131.4 34.4
rain 139.3 34.3
rain 143.5 34.5
palm 151.4 34.4
rain 159.3 34.3
palm 192.4 34.4
rain 1.5 37.5
rain 6.3 37.3
rain 45.3 37.3
palm 73.4 37.4
rain 81.5 37.5
rain 85.3 37.3
rain 101.5 37.5
rain 105.3 37.3
rain 125.3 37.3
palm 133.4 37.4
rain 141.5 37.5
rain 145.3 37.3
palm 153.4 37.4
palm 254.4 37.4
rain 262.5 37.5
rain 265.3 37.3
rain 96.5 40.5
palm 99.4 40.4
rain 103.3 40.3
palm 139.4 40.4
rain 143.3 40.3
rain 155.5 40.5
palm 159.4 40.4
palm 199.4 40.4
rain 203.3 40.3
palm 240.4 40.4
palm 96.4 46.4
rain 99.5 46.5
rain 111.3 46.3
rain 131.3 46.3
palm 1.4 49.4
rain 9.3 50.3
rain 13.5 50.5
rain 34.5 50.5
palm 41.4 50.4
palm 101.4 49.4
rain 109.3 49.3
rain 113.5 49.5
rain 133.5 49.5
palm 141.4 49.4
rain 149.3 49.3
rain 153.5 49.5
rain 173.5 49.5
palm 181.4 49.4
palm 201.4 49.4
rain 213.5 49.5
rain 233.5 49.5
palm 241.4 49.4
palm 262.4 49.4
rain 270.3 49.3
palm 3.4 52.4
rain 96.3 52.3
palm 103.4 52.4
rain 111.5 52.5
rain 115.3 52.3
rain 171.5 52.5
rain 251.5 52.5
rain 105.5 55.5
palm 109.4 55.4
rain 113.3 55.3
rain 133.3 55.3
rain 145.5 56.5
palm 149.4 56.4
rain 153.3 55.3
rain 233.3 55.3
palm 249.4 55.4
rain 265.5 56.5
palm 270.4 55.4
rain 1.5 67.5
rain 6.3 67.3
palm 13.4 67.5
rain 65.3 67.3
palm 73.4 67.5
rain 101.5 67.5
rain 105.3 67.3
palm 113.4 67.5
palm 133.4 67.5
palm 193.4 67.5
rain 246.3 67.3
palm 253.4 67.5
rain 261.5 67.5
rain 265.3 67.3
rain 96.5 70.5
palm 99.4 70.5
rain 103.3 70.3
palm 96.4 76.5
rain 99.5 76.5
rain 131.3 76.3
palm 155.4 77.5
palm 196.4 76.5
rain 199.5 76.5
rain 211.3 76.3
palm 216.4 76.5
rain 231.3 77.3
palm 1.4 79.5
palm 101.4 79.5
rain 109.3 79.3
rain 129.3 79.3
rain 133.5 79.5
rain 270.3 79.3
palm 23.4 83.5
palm 43.4 83.5
rain 96.3 82.3
palm 103.4 82.5
rain 131.5 82.5
palm 143.4 82.5
rain 151.5 82.5
rain 155.3 82.3
rain 175.3 82.3
palm 183.4 82.5
rain 191.5 82.5
rain 231.5 82.5
rain 235.3 82.3
palm 243.4 82.5
rain 6.5 85.5
palm 9.4 86.5
palm 30.4 85.5
rain 46.5 85.5
rain 105.5 85.5
rain 125.5 85.5
palm 129.4 85.5
rain 133.3 85.3
palm 190.4 85.5
rain 193.3 85.3
palm 209.4 86.5
rain 225.5 85.5
palm 229.4 85.5
rain 233.3 85.3
rain 245.5 85.5
palm 249.4 85.5
palm 270.4 85.5
rain 1.3 91.3
palm 6.4 91.5
rain 21.3 91.3
rain 61.3 91.3
palm 65.4 91.5
rain 101.3 91.3
palm 105.4 91.5
palm 125.4 91.5
rain 129.5 91.5
palm 225.4 91.5
rain 229.5 91.5
palm 245.4 92.5
rain 249.5 91.5
rain 270.5 91.5
rain 1.5 97.5
rain 6.3 98.3
rain 21.5 98.5
rain 66.3 98.3
palm 73.4 98.5
rain 81.5 98.5
rain 85.3 98.3
rain 101.5 98.5
rain 121.5 98.5
rain 125.3 98.3
palm 133.4 98.5
palm 153.4 98.5
rain 166.3 98.3
rain 24.3 100.3
rain 44.3 100.3
rain 76.5 100.5
palm 79.4 101.5
rain 96.5 100.5
palm 99.4 101.5
palm 119.4 101.5
rain 123.3 101.3
rain 71.3 106.3
palm 96.4 106.5
palm 116.4 106.5
rain 119.5 106.5
rain 131.3 106.3
palm 1.4 109.5
palm 21.4 109.5
rain 29.3 109.3
rain 33.5 109.5
palm 41.4 109.5
rain 49.3 109.3
rain 53.5 109.5
rain 69.3 109.3
rain 73.5 109.5
rain 90.3 109.3
rain 270.3 109.3
rain 115.3 112.3
rain 171.5 113.5
rain 175.3 113.3
rain 195.3 113.3
palm 203.4 113.5
rain 212.5 113.5
rain 215.3 113.3
palm 223.4 113.5
rain 231.5 113.5
palm 263.4 113.5
rain 6.5 115.5
rain 34.3 115.3
rain 74.3 115.3
palm 90.4 115.5
rain 113.3 115.3
rain 213.3 116.3
palm 229.4 116.5
palm 249.4 115.5
rain 265.5 116.5
palm 270.4 115.5
rain 1.3 121.3
palm 6.4 121.5
rain 61.3 121.3
rain 90.5 122.5
rain 230.5 121.5
rain 249.5 121.5
palm 265.4 121.5
rain 270.5 121.5
rain 23.5 124.5
rain 40.3 124.3
rain 59.3 124.3
palm 71.4 124.5
rain 119.3 124.3
palm 171.4 124.5
palm 212.4 124.5
palm 231.4 124.5
rain 239.3 124.3
rain 243.5 124.5
rain 263.5 124.5
rain 1.5 127.5
rain 55.5 130.6
palm 59.4 130.5
rain 63.3 130.4
rain 75.5 130.6
palm 79.4 130.5
rain 96.5 130.6
palm 99.4 130.5
palm 119.4 130.5
rain 144.3 130.4
rain 163.3 130.4
rain 175.5 130.6
palm 199.4 130.5
palm 219.4 130.5
rain 243.3 130.4
rain 263.3 130.4
rain 12.3 136.4
palm 15.4 136.5
rain 31.3 136.4
palm 75.4 136.5
rain 80.5 136.6
palm 96.4 136.5
rain 99.5 136.6
rain 120.5 136.6
palm 175.4 136.5
rain 179.5 136.6
rain 191.3 136.4
palm 195.4 136.5
rain 199.5 136.6
rain 219.5 136.6
palm 1.4 139.5
rain 30.3 140.4
palm 62.4 140.5
rain 74.5 139.6
palm 101.4 139.5
rain 153.5 139.6
palm 162.4 139.5
rain 169.3 139.4
palm 181.4 139.5
rain 189.3 139.4
rain 193.5 139.6
palm 201.4 139.5
rain 229.3 139.4
rain 270.3 139.4
rain 96.3 142.4
palm 103.4 142.5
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
rain 105.5 145.6
palm 109.4 145.5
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
palm 269.4 145.5
`);
