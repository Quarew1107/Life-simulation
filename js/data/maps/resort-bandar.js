// Hand-designed map: Resort town, bandar size (250 to 700 founders). Drawn as rows of neighbourhoods in tools/map-plans.py and
// measured by tools/draw-maps.py: change the plan there and run it again, not this file. How to read it: js/data/town-maps.js.
//
// The idea: a holiday town on a broad water. The promenade follows both banks: restaurants, lounges and spas, cinemas and bowling,
// food courts and parks look onto the river from north to south, with the malls by the middle bridge. Behind them stand the condos
// and the villas on the eastern hills with the golf club; the people who work here live in terraces, flats and kampungs in the west,
// near the station.
LES.TownMaps.add('resort', 'bandar', `
size 268 147
river 13  0:188 29:172 59:150 88:147 118:166 147:188
centre 104 79

# streets: kind, h (east-west) or v (north-south), x, y, length, width
trunk h 0 62 268 4
street h 3 16 160 2
street h 3 31 262 2
street h 3 47 139 2
street h 3 80 139 2
street h 3 95 262 2
street h 3 111 153 2
street h 3 126 262 2
street h 3 142 153 2
street h 204 15 61 2
street h 188 46 77 2
street h 168 79 97 2
street h 181 110 84 2
street h 203 141 62 2
street v 36 16 17 2
street v 93 16 17 2
main v 160 16 17 3
street v 3 16 33 2
street v 61 31 18 2
street v 106 31 18 2
street v 16 47 19 2
street v 92 47 35 2
street v 33 62 20 2
street v 46 80 17 2
street v 79 80 17 2
street v 114 80 17 2
main v 139 31 82 3
street v 92 95 18 2
street v 79 111 17 2
street v 3 62 82 2
main v 153 111 33 3
street v 56 126 18 2
street v 117 126 18 2
street v 204 15 18 2
street v 224 31 17 2
street v 188 31 35 2
street v 215 62 19 2
street v 168 62 35 2
street v 201 79 18 2
street v 234 79 18 2
street v 181 95 17 2
street v 221 95 17 2
street v 263 15 128 2
street v 203 110 33 2

# neighbourhoods: name | district letter | x y w h, then what stands in it
place Station Road | N | 0 54 14 8
rail 0 54 s 14x2
station 3 56 s
place Works | W | 6 6 14 9
construction 6 11 s
workshop 6 6 s
warehouse 14 6 s
place Works 2 | W | 21 6 14 9
construction 21 6 s
workshop 29 11 s
warehouse 21 11 s
place Wood | f | 39 3 14 11
forest 39 3 s
place Factory | I | 54 7 12 8
factory 54 7 s
place Factory 2 | I | 67 7 12 8
factory 67 7 s
place Works 3 | W | 83 6 14 9
construction 83 11 s
workshop 83 6 s
warehouse 91 6 s
place Works 4 | W | 98 6 14 9
construction 98 6 s
workshop 106 11 s
warehouse 98 11 s
place Campus | U | 116 6 13 9
university 116 6 s
place Lake | k | 145 3 14 11
lake 145 3 s
place Justice Quarter | j | 8 19 15 11
police 8 19 s
jail 13 19 s
court 17 19 s
prison 8 24 s
rehab 19 24 s
place Flats | F | 25 19 9 11
flat 25 19 s*
flat 25 25 s*
place Food Court | D | 42 19 13 10
mamak 42 19 s
hawker 48 19 s
mamak 44 25 s
place Condos | C | 59 20 13 10
condo 59 20 s
condo 64 21 s
condo 69 20 s
place Park | P | 76 19 14 11
park 76 19 s
gym 85 21 s
place Dining Corner | Y | 97 20 12 10
finedine 97 20 s
spa 97 26 s
lounge 105 20 s
place School and Clinic | Q | 111 22 13 8
hospital 111 22 s
school 119 22 s
place Worship Row | J | 126 20 19 10
masjid 126 20 s
tokong 134 20 s
kuil 134 26 s
gereja 140 23 s
place Night Out | V | 146 19 13 11
cinema 146 19 s
karaoke 153 19 s
bowling 146 26 s
futsal 153 25 s
place Flats 2 | F | 7 35 9 11
flat 7 35 s*
flat 7 41 s*
place Flats 3 | F | 17 34 9 11
flat 17 34 s*
flat 17 40 s*
place College and Library | E | 27 36 13 10
kolej 27 36 s
library 34 36 s
hall 30 42 s
place Flats 4 | F | 41 34 9 11
flat 41 34 s*
flat 41 40 s*
place Flats 5 | F | 51 35 9 11
flat 51 35 s*
flat 51 41 s*
place College and Library 2 | E | 65 34 13 10
hall 65 34 s
library 65 39 s
kolej 72 37 s
place Flats 6 | F | 80 36 12 10
flat 80 37 s
flat 87 36 s
place Shophouses | S | 93 34 12 10
shoplot 93 34 s
shoplot 97 34 s
shoplot 101 34 s
shoplot 93 41 s
shoplot 97 41 s
shoplot 101 41 s
place School and Clinic 2 | Q | 20 52 16 9
school 20 53 s*
hospital 29 52 s
place Taman | T | 38 50 13 10
terrace 38 50 s
terrace 39 54 s
terrace 38 58 s
place Welfare Home | R | 68 50 13 9
welfare 68 51 s
flat 76 50 s
place Flats 7 | F | 82 50 9 11
flat 82 50 s*
flat 82 56 s*
place Shophouses 2 | S | 96 50 12 10
shoplot 96 50 s
shoplot 100 50 s
shoplot 104 50 s
shoplot 96 57 s
shoplot 100 57 s
shoplot 104 57 s
place Offices | O | 110 50 13 11
office 110 50 s
bank 116 50 s
bursa 116 56 s
place Night Out 2 | V | 125 50 13 11
futsal 125 50 s
bowling 132 51 s
cinema 132 56 s
karaoke 125 57 s
place Gateway Square | G | 6 71 13 8
depot 6 73 s
memorial 13 71 s
place Taman 2 | T | 20 67 12 11
terrace 20 67 s
terrace 20 72 s
terrace 20 76 s
place Taman 3 | T | 37 67 17 12
terrace 37 67 e
terrace 42 68 s
terrace 42 74 s
place Padang | g | 55 70 20 9
townhall 55 70 s
padang 64 70 s 11x9
place Shophouses 3 | S | 76 67 15 11
shoplot 88 67 e
shoplot 88 71 e
shoplot 76 75 s
shoplot 80 75 s
shoplot 84 75 s
shoplot 80 68 s
place Food Court 2 | D | 96 70 14 9
hawker 96 74 s
mamak 104 70 s
mamak 105 75 s
place Park 2 | P | 112 67 14 11
gym 112 71 s
park 118 67 s
place Dining Corner 2 | Y | 127 69 11 10
lounge 127 69 s
finedine 132 69 s
spa 132 75 s
place Taman 4 | T | 7 83 12 11
terrace 7 83 s
terrace 7 88 s
terrace 7 92 s
place Flats 8 | F | 21 83 9 11
flat 21 83 s*
flat 21 89 s*
place Taman 5 | T | 32 84 13 10
terrace 32 84 s
terrace 33 88 s
terrace 32 92 s
place Offices 2 | O | 49 83 15 10
office 49 83 s*
office 49 89 s*
bank 60 86 s
place Tech Corner | H | 65 84 13 10
techhub 65 84 s
shoplot 70 84 s
shoplot 74 84 s
shoplot 70 91 s
shoplot 74 91 s
place Offices 3 | O | 97 83 16 11
office 97 83 s
office 103 84 s
bank 109 88 s
place Mall | M | 117 83 11 9
mall 117 83 s
shoplot 124 83 s
shoplot 124 89 s
place Mall 2 | M | 129 84 9 10
mall 129 84 s*
shoplot 129 91 s
shoplot 133 91 s
place Taman 6 | T | 7 99 12 11
terrace 7 99 s
terrace 7 104 s
terrace 7 108 s
place Worship Row 2 | J | 21 101 19 9
tokong 21 101 s
gereja 21 107 s
masjid 27 101 s
kuil 35 104 s
place School and Clinic 3 | Q | 42 101 13 9
school 42 102 s
hospital 48 101 s
place Shophouses 4 | S | 56 102 20 8
shoplot 56 107 s
shoplot 60 107 s
shoplot 64 107 s
shoplot 68 107 s
shoplot 72 107 s
shoplot 64 102 s
place Tech Corner 2 | H | 77 100 14 10
techhub 87 100 s
shoplot 77 101 s
shoplot 82 101 s
shoplot 77 107 s
shoplot 81 107 s
place Food Court 3 | D | 96 98 12 11
hawker 96 98 s
mamak 96 105 s
mamak 104 99 e
place Park 3 | P | 110 99 14 11
park 110 99 s
gym 119 101 s
place Dining Corner 3 | Y | 126 98 12 10
finedine 126 98 s
spa 126 104 s
lounge 134 98 s
place Taman 7 | T | 7 115 16 10
terrace 7 115 s
terrace 11 119 s
terrace 8 123 s
place Kampung | K | 24 114 14 10
kampung 24 115 s
kampung 29 114 s
kampung 35 115 s
kampung 25 121 s
kampung 30 120 s
kampung 35 121 s
place Taman 8 | T | 39 114 12 11
terrace 39 114 s
terrace 39 119 s
terrace 39 123 s
place Taman 9 | T | 52 114 13 10
terrace 52 114 s
terrace 53 118 s
terrace 52 122 s
place Shophouses 5 | S | 66 115 12 10
shoplot 66 115 s
shoplot 70 115 s
shoplot 74 115 s
shoplot 66 122 s
shoplot 70 122 s
shoplot 74 122 s
place Food Court 4 | D | 84 114 13 10
mamak 84 114 s
hawker 90 114 s
mamak 86 120 s
place Park 4 | P | 100 114 14 11
gym 100 118 s
park 106 114 s
place Dining Corner 4 | Y | 117 114 11 10
lounge 117 114 s
finedine 122 114 s
spa 122 120 s
place Night Out 3 | V | 131 115 20 10
cinema 131 120 s
karaoke 138 121 s
bowling 145 120 s
futsal 139 115 s
place Kampung 2 | K | 7 132 17 9
kampung 7 132 e
kampung 7 137 s
kampung 13 133 s
kampung 14 138 s
kampung 20 132 s
kampung 20 137 e
place Padi Fields | A | 26 129 14 11
padi 26 129 s 14x6
kampung 26 137 s
kampung 31 136 s
kampung 37 137 s
place Hill | m | 41 130 14 11
hill 41 130 s
place Kampung 3 | K | 60 129 13 11
kampung 60 129 s
kampung 65 129 s
kampung 70 130 s
kampung 60 136 e
kampung 65 137 s
kampung 70 136 s
place Kampung 4 | K | 75 130 13 11
kampung 75 130 s
kampung 80 130 s
kampung 85 131 s
kampung 75 137 e
kampung 80 138 s
kampung 85 137 s
place Taman 10 | T | 89 129 12 11
terrace 89 129 s
terrace 89 134 s
terrace 89 138 s
place Lake 2 | k | 121 130 14 11
lake 121 130 s
place Lake 3 | k | 211 3 14 11
lake 211 3 s
place Condos 2 | C | 230 3 9 11
condo 230 3 s*
condo 230 7 s*
condo 230 11 s*
place Hill 2 | m | 244 3 14 11
hill 244 3 s
place Park 5 | P | 210 19 14 11
park 210 19 s
gym 219 21 s
place Food Court 5 | D | 228 21 14 9
hawker 228 25 s
mamak 236 21 s
mamak 237 26 s
place School and Clinic 4 | Q | 246 22 13 8
hospital 246 22 s
school 254 22 s
place Night Out 4 | V | 193 34 13 11
cinema 193 34 s
karaoke 200 34 s
bowling 193 41 s
futsal 200 40 s
place Night Out 5 | V | 209 34 13 11
futsal 209 34 s
bowling 216 35 s
cinema 216 40 s
karaoke 209 41 s
place Condos 3 | C | 246 35 14 10
condo 246 35 e*
condo 251 36 e*
condo 256 35 e*
place Night Out 6 | V | 192 50 13 11
cinema 192 50 s
karaoke 199 50 s
bowling 192 57 s
futsal 199 56 s
place Park 6 | P | 207 49 14 11
gym 207 53 s
park 213 49 s
place Condos 4 | C | 223 50 9 11
condo 223 50 s*
condo 223 54 s*
condo 223 58 s*
place Food Court 6 | D | 233 49 12 11
hawker 233 49 s
mamak 233 56 s
mamak 241 50 e
place Shophouses 6 | S | 246 51 16 10
shoplot 246 58 s
shoplot 250 58 s
shoplot 254 58 s
shoplot 258 58 s
shoplot 248 52 s
shoplot 255 52 s
place School and Clinic 5 | Q | 172 69 16 9
school 172 70 s*
hospital 181 69 s
place Worship Row 3 | J | 189 67 25 9
tokong 189 72 s
masjid 195 67 s
kuil 203 72 s
gereja 209 73 s
place Night Out 7 | V | 219 67 13 11
cinema 219 67 s
karaoke 226 67 s
bowling 219 74 s
futsal 226 73 s
place Bungalow Hill | B | 234 68 13 10
bungalow 234 68 s
bungalow 241 69 s
bungalow 235 74 s
bungalow 242 74 s
place Golf Club | Z | 248 67 14 11
golf 248 67 s
place Food Court 7 | D | 171 84 13 10
mamak 171 84 s
hawker 177 84 s
mamak 173 90 s
place Shophouses 7 | S | 185 82 15 11
shoplot 197 82 e
shoplot 197 86 e
shoplot 185 90 s
shoplot 189 90 s
shoplot 193 90 s
shoplot 189 83 s
place Food Court 8 | D | 205 85 14 9
hawker 205 89 s
mamak 213 85 s
mamak 214 90 s
place Condos 5 | C | 220 84 13 10
condo 220 84 s
condo 225 85 s
condo 230 84 s
place Condos 6 | C | 238 83 9 11
condo 238 83 s*
condo 238 87 s*
condo 238 91 s*
place Park 7 | P | 187 98 14 11
park 187 98 s
gym 196 100 s
place Night Out 8 | V | 205 98 13 11
futsal 205 98 s
bowling 212 99 s
cinema 212 104 s
karaoke 205 105 s
place School and Clinic 6 | Q | 228 98 13 9
school 228 99 s
hospital 234 98 s
place Bungalow Hill 2 | B | 246 98 12 11
bungalow 246 98 e
bungalow 252 98 s
bungalow 246 105 s
bungalow 253 104 e
place Park 8 | P | 207 114 14 11
gym 207 118 s
park 213 114 s
place Worship Row 4 | J | 223 113 19 10
masjid 223 113 s
tokong 231 113 s
kuil 231 119 s
gereja 237 116 s
place Bungalow Hill 3 | B | 243 116 19 9
bungalow 243 116 s
bungalow 250 116 s
bungalow 257 117 s
bungalow 247 121 s
place Lake 4 | k | 209 129 14 11
lake 209 129 s
place Wood 2 | f | 227 129 14 11
forest 227 129 s
place Hill 3 | m | 245 129 14 11
hill 245 129 s

# plots the town grows on, in the order they are built
grow 82 83 palm
grow 109 35 scrub
grow 102 130 forest
grow 124 34 palm
grow 53 50 scrub
grow 137 129 forest
grow 130 4 palm
grow 248 82 scrub
grow 229 34 forest

# trees
palm 202.4 5.4
bush 182.4 6.4
bush 200.4 9.4
palm 180.4 11.4
palm 197.4 14.4
bush 178.4 15.4
bush 195.4 18.4
palm 174.4 20.4
palm 191.4 23.4
bush 172.4 24.4
bush 189.4 27.4
palm 169.4 29.4
bush 182.4 36.4
palm 162.4 38.4
palm 178.4 41.4
bush 158.4 42.4
bush 175.4 45.4
palm 154.4 47.4
palm 171.4 50.4
bush 151.4 51.4
bush 168.4 54.4
palm 148.4 56.4
palm 166.4 59.4
bush 146.4 60.4
palm 162.4 68.4
bush 162.4 72.4
palm 161.4 77.4
bush 161.4 81.4
palm 162.4 86.4
bush 163.4 90.4
palm 145.4 92.4
bush 168.4 99.4
palm 150.4 101.4
palm 171.4 104.4
bush 153.4 105.4
bush 174.4 108.4
palm 178.4 113.4
bush 160.4 114.4
bush 181.4 117.4
palm 163.4 119.4
palm 185.4 122.4
bush 166.4 123.4
palm 192.4 131.4
bush 174.4 132.4
bush 196.4 135.4
palm 178.4 137.4
palm 200.4 140.4
bush 181.4 141.4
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
palm 11.4 4.5
rain 19.3 4.3
rain 23.5 4.5
palm 31.4 4.5
rain 59.3 4.3
rain 63.5 4.5
palm 71.4 4.5
rain 79.3 4.3
rain 83.5 4.5
palm 91.4 4.5
rain 99.3 4.3
rain 103.5 4.5
palm 111.4 4.5
rain 119.3 4.3
rain 123.5 4.5
rain 160.3 4.3
rain 163.5 4.5
palm 171.4 4.5
rain 179.3 4.3
rain 240.3 4.3
rain 259.3 4.3
rain 263.5 4.5
rain 1.5 7.5
rain 81.5 7.5
palm 113.4 7.5
rain 161.5 7.5
rain 165.3 7.3
palm 173.4 7.5
rain 205.3 7.3
rain 226.3 7.3
rain 241.5 7.5
rain 261.5 7.5
rain 265.3 7.3
rain 3.3 10.4
rain 36.5 10.6
palm 80.4 10.5
palm 160.4 10.5
rain 163.3 10.4
rain 175.5 10.6
rain 203.3 10.4
palm 240.4 10.5
palm 259.4 10.5
rain 263.3 10.4
rain 171.3 16.4
palm 175.4 16.4
rain 200.5 16.6
palm 1.4 19.4
rain 73.5 19.6
rain 89.3 19.4
rain 110.3 19.4
rain 113.5 19.6
palm 121.4 19.4
palm 141.4 19.4
rain 169.3 19.4
palm 201.4 19.4
palm 221.4 19.4
rain 229.3 19.4
rain 233.5 19.6
palm 241.4 19.4
rain 249.3 19.4
rain 253.5 19.6
palm 261.4 19.4
rain 56.3 22.4
rain 91.5 22.6
palm 164.4 22.4
rain 195.3 22.4
rain 231.5 22.6
palm 243.4 22.4
rain 6.5 25.6
palm 50.4 26.4
rain 53.3 25.4
rain 73.3 25.4
rain 165.5 25.6
palm 169.4 25.4
rain 194.3 25.4
rain 225.5 25.6
rain 266.5 25.6
rain 1.3 31.4
palm 266.4 31.4
palm 31.4 34.4
rain 39.3 34.3
palm 72.4 34.4
rain 79.3 34.3
rain 83.5 34.5
palm 91.4 34.4
rain 143.5 34.5
palm 151.4 34.4
rain 159.3 34.3
rain 163.5 34.5
palm 191.4 34.4
rain 244.5 34.5
palm 251.4 34.4
rain 260.3 34.3
rain 1.5 37.5
rain 145.3 37.3
palm 153.4 37.4
rain 185.3 37.3
rain 261.5 37.5
rain 266.3 37.3
rain 143.3 40.3
rain 155.5 40.5
rain 183.3 40.3
rain 244.3 40.3
palm 260.4 41.4
rain 151.3 46.3
rain 179.5 46.5
palm 1.4 49.4
rain 9.3 50.3
rain 13.5 50.5
palm 21.4 50.4
rain 29.3 50.3
rain 33.5 50.5
palm 121.4 50.4
rain 174.5 49.5
palm 181.4 49.4
rain 209.3 49.3
rain 249.3 49.3
rain 253.5 49.5
palm 261.4 49.4
palm 3.4 52.4
rain 51.5 52.5
palm 123.4 53.4
palm 143.4 52.4
rain 171.5 53.5
rain 175.3 52.3
palm 183.4 52.4
palm 69.4 56.4
rain 73.3 55.3
rain 105.5 55.5
rain 145.5 55.5
rain 174.3 55.3
rain 185.5 55.5
rain 246.5 55.5
rain 253.3 55.3
rain 266.5 55.5
rain 1.5 67.5
rain 6.3 67.3
palm 13.4 67.5
rain 61.5 67.5
rain 65.3 67.3
palm 73.4 67.5
rain 85.3 67.3
rain 101.5 67.5
rain 105.3 67.3
palm 113.4 67.5
palm 133.4 67.5
rain 165.3 67.3
palm 173.4 67.5
rain 181.5 67.5
rain 185.3 67.3
palm 193.4 67.5
rain 205.3 67.3
palm 213.4 67.5
rain 241.5 67.5
rain 245.3 67.3
rain 266.3 67.3
palm 20.4 70.5
rain 23.3 70.3
palm 40.4 70.5
rain 43.3 71.3
rain 76.5 70.5
rain 95.5 70.5
palm 99.4 70.5
rain 143.3 70.3
rain 203.3 70.3
rain 40.5 76.5
rain 51.3 77.3
rain 171.3 76.3
palm 175.4 77.5
rain 179.5 76.5
palm 195.4 77.5
rain 200.5 77.5
palm 1.4 79.5
palm 63.4 83.5
rain 111.5 83.5
palm 164.4 82.5
rain 171.5 82.5
rain 175.3 82.3
palm 183.4 82.5
rain 195.3 82.3
palm 204.4 82.5
rain 211.5 82.5
rain 215.3 82.3
palm 223.4 82.5
rain 231.5 82.5
rain 6.5 86.5
palm 9.4 86.5
palm 109.4 86.5
rain 165.5 85.5
rain 185.5 85.5
rain 194.3 85.3
rain 205.5 85.5
palm 209.4 85.5
rain 266.5 85.5
rain 1.3 91.3
rain 61.3 92.3
palm 166.4 91.5
rain 181.3 91.3
palm 266.4 91.5
rain 1.5 97.5
rain 21.5 98.5
rain 25.3 98.3
palm 33.4 98.5
rain 41.5 98.5
rain 45.3 98.3
palm 53.4 98.5
rain 61.5 98.5
rain 65.3 98.3
palm 73.4 98.5
rain 81.5 98.5
rain 85.3 98.3
rain 121.5 98.5
rain 145.3 98.3
palm 173.4 98.5
rain 185.3 98.3
rain 201.5 98.5
rain 225.3 98.3
rain 242.5 98.5
rain 261.5 98.5
rain 266.3 97.3
rain 36.5 100.5
palm 39.4 101.5
rain 56.5 100.5
palm 59.4 101.5
rain 75.5 101.5
rain 143.3 101.3
rain 176.5 100.5
palm 179.4 100.5
rain 184.3 101.3
rain 203.3 101.3
palm 219.4 100.5
rain 224.3 101.3
rain 243.3 101.3
palm 259.4 101.5
rain 179.5 106.5
rain 200.5 107.5
rain 219.5 106.5
rain 239.5 107.5
rain 259.5 106.5
palm 1.4 109.5
palm 102.4 109.5
palm 121.4 109.5
rain 133.5 109.5
rain 149.3 109.3
rain 153.5 109.5
palm 183.4 113.5
rain 191.5 113.5
rain 195.3 113.3
rain 211.5 113.5
palm 243.4 113.5
rain 251.5 113.5
rain 255.3 113.3
rain 33.3 115.3
palm 129.4 115.5
rain 133.3 115.3
rain 146.5 115.5
palm 149.4 115.5
rain 186.5 115.5
palm 189.4 116.5
rain 193.3 116.3
rain 206.5 115.5
palm 209.4 116.5
rain 266.5 115.5
rain 1.3 121.3
palm 6.4 121.5
rain 9.5 121.5
rain 21.3 122.3
rain 82.3 121.3
rain 129.5 121.5
rain 161.3 122.3
rain 189.5 121.5
rain 201.3 121.3
rain 241.3 121.3
palm 245.4 122.5
rain 261.3 122.3
palm 266.4 121.5
rain 83.5 124.5
palm 92.4 124.5
palm 191.4 124.5
rain 199.3 124.3
rain 223.5 124.5
rain 239.3 124.3
rain 1.5 127.5
rain 266.3 127.3
rain 15.5 130.6
palm 19.4 130.5
rain 23.3 130.4
palm 159.4 130.5
rain 163.3 130.4
rain 195.5 130.6
palm 199.4 130.5
rain 224.3 130.4
rain 243.3 130.4
palm 260.4 130.5
rain 11.3 136.4
palm 35.4 136.5
rain 80.5 136.6
rain 159.5 136.6
rain 171.3 136.4
palm 175.4 136.5
rain 199.5 136.6
rain 260.5 136.6
palm 1.4 139.5
rain 34.5 140.6
palm 61.4 140.5
rain 73.5 140.6
palm 161.4 139.5
rain 169.3 139.4
rain 173.5 139.6
palm 242.4 139.5
palm 261.4 139.5
palm 163.4 142.5
rain 171.5 142.6
rain 175.3 142.4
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
rain 113.3 145.4
rain 125.5 145.6
palm 129.4 145.5
rain 133.3 145.4
rain 145.5 145.6
palm 149.4 145.5
rain 153.3 145.4
rain 165.5 145.6
palm 169.4 145.5
rain 173.3 145.4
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
