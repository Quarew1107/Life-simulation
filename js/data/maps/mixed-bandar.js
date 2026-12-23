// Hand-designed map: Mixed town, bandar size (250 to 700 founders). Drawn as rows of neighbourhoods in tools/map-plans.py and
// measured by tools/draw-maps.py: change the plan there and run it again, not this file. How to read it: js/data/town-maps.js.
//
// The idea: a market town that grew across its river. The old town on the west bank has the station, the padang, the shophouse
// streets and the food courts, with terraces and flats behind them and kampung houses and farms up-river. The new town on the
// east bank has offices and malls by the bridge, condos and bungalows on the hills in the north-east, and the campus. Factories
// and two pairs of lakes lie in the south.
LES.TownMaps.add('mixed', 'bandar', `
size 258 148
river 6  0:110 22:112 48:118 74:120 92:119 112:114 134:111 156:115
centre 104 70

# streets: kind, h (east-west) or v (north-south), x, y, length, width
trunk h 0 79 258 4
street h 3 16 104 2
street h 3 32 104 2
street h 3 47 252 2
street h 3 64 104 2
street h 3 97 104 2
street h 3 112 34 2
street h 71 112 184 2
street h 3 128 104 2
street h 3 143 252 2
street h 129 15 126 2
street h 129 31 126 2
street h 129 63 126 2
street h 129 96 126 2
street h 129 128 2 2
street h 169 128 86 2
street v 35 16 18 2
street v 67 16 18 2
street v 3 16 50 2
street v 36 47 19 2
street v 70 47 19 2
street v 16 64 19 2
street v 57 64 19 2
street v 71 97 33 2
main v 104 16 129 3
street v 3 79 66 2
street v 35 97 48 2
street v 192 15 18 2
street v 210 15 18 2
street v 176 31 18 2
street v 163 47 18 2
street v 199 47 18 2
street v 176 63 20 2
street v 216 63 20 2
street v 189 79 19 2
street v 206 96 34 2
street v 129 15 130 2
street v 253 15 130 2
street v 169 112 33 2

# neighbourhoods: name | district letter | x y w h, then what stands in it
place Station Road | N | 0 71 14 8
rail 0 71 s 14x2
station 3 73 s
place Wood | f | 7 4 14 11
forest 7 4 s
place Wood 2 | f | 23 3 14 11
forest 23 3 s
place Padi Fields | A | 39 4 14 11
padi 39 4 s 14x6
kampung 39 12 s
kampung 44 11 s
kampung 50 12 s
place Kampung | K | 55 3 14 10
kampung 55 4 s
kampung 60 3 s
kampung 66 4 s
kampung 56 10 s
kampung 61 9 s
kampung 66 10 s
place Kampung 2 | K | 71 6 17 9
kampung 71 6 e
kampung 71 11 s
kampung 77 7 s
kampung 78 12 s
kampung 84 6 s
kampung 84 11 e
place Kampung 3 | K | 7 20 13 11
kampung 7 20 s
kampung 12 20 s
kampung 17 21 s
kampung 7 27 e
kampung 12 28 s
kampung 17 27 s
place Taman | T | 21 19 13 10
terrace 21 19 s
terrace 22 23 s
terrace 21 27 s
place Kampung 4 | K | 39 19 13 11
kampung 39 19 s
kampung 44 19 s
kampung 49 20 s
kampung 39 26 e
kampung 44 27 s
kampung 49 26 s
place School and Clinic | Q | 53 23 13 8
hospital 53 23 s
school 61 23 s
place Taman 2 | T | 71 20 12 11
terrace 71 20 s
terrace 71 25 s
terrace 71 29 s
place Worship Row | J | 84 19 19 10
masjid 84 19 s
tokong 92 19 s
kuil 92 25 s
gereja 98 22 s
place Taman 3 | T | 7 35 12 11
terrace 7 35 s
terrace 7 40 s
terrace 7 44 s
place Flats | F | 21 35 9 11
flat 21 35 s*
flat 21 41 s*
place Park | P | 32 35 14 11
park 32 35 s
gym 41 37 s
place Food Court | D | 48 35 13 10
mamak 48 35 s
hawker 54 35 s
mamak 50 41 s
place Flats 2 | F | 63 36 12 10
flat 63 37 s
flat 70 36 s
place Taman 4 | T | 77 35 12 11
terrace 77 35 s
terrace 77 40 s
terrace 77 44 s
place Shophouses | S | 91 36 12 10
shoplot 91 36 s
shoplot 95 36 s
shoplot 99 36 s
shoplot 91 43 s
shoplot 95 43 s
shoplot 99 43 s
place Flats 3 | F | 6 54 15 9
flat 6 54 e*
flat 12 57 s*
place Taman 5 | T | 22 53 13 10
terrace 22 53 s
terrace 23 57 s
terrace 22 61 s
place College and Library | E | 39 53 13 10
kolej 39 53 s
library 46 53 s
hall 42 59 s
place School and Clinic 2 | Q | 53 54 16 9
school 53 55 s*
hospital 62 54 s
place Shophouses 2 | S | 73 53 16 10
shoplot 73 60 s
shoplot 77 60 s
shoplot 81 60 s
shoplot 85 60 s
shoplot 75 54 s
shoplot 82 54 s
place Night Out | V | 90 50 13 11
cinema 90 50 s
karaoke 97 50 s
bowling 90 57 s
futsal 97 56 s
place Padang | g | 20 69 20 9
townhall 20 69 s
padang 29 69 s 11x9
place Offices | O | 42 67 13 11
office 42 67 s
bank 48 67 s
bursa 48 73 s
place Food Court 2 | D | 65 67 14 9
hawker 65 71 s
mamak 73 67 s
mamak 74 72 s
place Shophouses 3 | S | 84 67 15 11
shoplot 96 67 e
shoplot 96 71 e
shoplot 84 75 s
shoplot 88 75 s
shoplot 92 75 s
shoplot 88 68 s
place Gateway Square | G | 7 88 13 8
depot 7 90 s
memorial 14 88 s
place School and Clinic 3 | Q | 22 87 13 9
school 22 88 s
hospital 28 87 s
place Shophouses 4 | S | 37 88 20 8
shoplot 37 93 s
shoplot 41 93 s
shoplot 45 93 s
shoplot 49 93 s
shoplot 53 93 s
shoplot 45 88 s
place Worship Row 2 | J | 58 87 19 9
tokong 58 87 s
gereja 58 93 s
masjid 64 87 s
kuil 72 90 s
place Food Court 3 | D | 78 85 12 11
hawker 78 85 s
mamak 78 92 s
mamak 86 86 e
place Taman 6 | T | 91 84 12 11
terrace 91 84 s
terrace 91 89 s
terrace 91 93 s
place Taman 7 | T | 7 101 16 10
terrace 7 101 s
terrace 11 105 s
terrace 8 109 s
place Flats 4 | F | 25 100 9 11
flat 25 100 s*
flat 25 106 s*
place Flats 5 | F | 41 100 9 11
flat 41 100 s*
flat 41 106 s*
place Welfare Home | R | 54 102 13 9
welfare 54 103 s
flat 62 102 s
place Night Out 2 | V | 75 100 13 11
futsal 75 100 s
bowling 82 101 s
cinema 82 106 s
karaoke 75 107 s
place Shophouses 5 | S | 90 100 12 10
shoplot 90 100 s
shoplot 94 100 s
shoplot 98 100 s
shoplot 90 107 s
shoplot 94 107 s
shoplot 98 107 s
place Factory | I | 7 119 12 8
factory 7 119 s
place Works | W | 20 118 14 9
construction 20 123 s
workshop 20 118 s
warehouse 28 118 s
place Park 2 | P | 39 115 14 11
gym 39 119 s
park 45 115 s
place Factory 2 | I | 75 117 14 10
factory 76 118 s
place Flats 6 | F | 91 115 12 10
flat 91 116 s
flat 98 115 s
place Works 2 | W | 7 133 14 9
construction 7 133 s
workshop 15 138 s
warehouse 7 138 s
place Factory 3 | I | 22 134 12 8
factory 22 134 s
place Lake | k | 40 131 14 11
lake 40 131 s
place Lake 2 | k | 56 131 14 11
lake 56 131 s
place Hill | m | 132 3 14 11
hill 132 3 s
place Hill 2 | m | 147 3 14 11
hill 147 3 s
place Golf Club | Z | 162 3 14 11
golf 162 3 s
place Lake 3 | k | 177 3 14 11
lake 177 3 s
place Bungalow Hill | B | 196 3 13 10
bungalow 196 3 s
bungalow 203 4 s
bungalow 197 9 s
bungalow 204 9 s
place Bungalow Hill 2 | B | 210 3 12 11
bungalow 210 3 e
bungalow 216 3 s
bungalow 210 10 s
bungalow 217 9 e
place Hill 3 | m | 223 3 14 11
hill 223 3 s
place Bungalow Hill 3 | B | 134 21 19 9
bungalow 134 21 s
bungalow 141 21 s
bungalow 148 22 s
bungalow 138 26 s
place Condos | C | 156 18 13 10
condo 156 18 s
condo 161 19 s
condo 166 18 s
place Taman 8 | T | 172 18 17 12
terrace 172 18 e
terrace 177 19 s
terrace 177 25 s
place Park 3 | P | 195 18 14 11
park 195 18 s
gym 204 20 s
place Bungalow Hill 4 | B | 214 20 13 10
bungalow 214 20 s
bungalow 221 21 s
bungalow 215 26 s
bungalow 222 26 s
place Condos 2 | C | 228 18 9 11
condo 228 18 s*
condo 228 22 s*
condo 228 26 s*
place Condos 3 | C | 133 36 14 10
condo 133 36 e*
condo 138 37 e*
condo 143 36 e*
place Dining Corner | Y | 148 34 12 10
finedine 148 34 s
spa 148 40 s
lounge 156 34 s
place Condos 4 | C | 161 37 14 9
condo 161 37 s
condo 166 37 s*
condo 166 42 s*
place Taman 9 | T | 180 34 16 10
terrace 180 34 s
terrace 184 38 s
terrace 181 42 s
place School and Clinic 4 | Q | 198 38 13 8
hospital 198 38 s
school 206 38 s
place Taman 10 | T | 212 40 25 6
terrace 212 40 s
terrace 225 40 s
terrace 218 44 s
place Offices 2 | O | 133 52 15 10
office 133 52 s*
office 133 58 s*
bank 144 55 s
place Mall | M | 150 53 11 9
mall 150 53 s
shoplot 157 53 s
shoplot 157 59 s
place Tech Corner | H | 169 50 13 10
techhub 169 50 s
shoplot 174 50 s
shoplot 178 50 s
shoplot 174 57 s
shoplot 178 57 s
place Dining Corner 2 | Y | 185 52 11 10
lounge 185 52 s
finedine 190 52 s
spa 190 58 s
place Taman 11 | T | 204 52 13 10
terrace 204 52 s
terrace 205 56 s
terrace 204 60 s
place Condos 5 | C | 220 50 13 10
condo 220 50 s
condo 225 51 s
condo 230 50 s
place Flats 7 | F | 236 53 15 9
flat 236 53 e*
flat 242 56 s*
place Mall 2 | M | 133 68 9 10
mall 133 68 s*
shoplot 133 75 s
shoplot 137 75 s
place Tech Corner 2 | H | 144 66 14 10
techhub 154 66 s
shoplot 144 67 s
shoplot 149 67 s
shoplot 144 73 s
shoplot 148 73 s
place Offices 3 | O | 159 67 16 11
office 159 67 s
office 165 68 s
bank 171 72 s
place Night Out 3 | V | 180 66 20 10
cinema 180 71 s
karaoke 187 72 s
bowling 194 71 s
futsal 188 66 s
place Campus | U | 202 69 13 9
university 202 69 s
place Condos 6 | C | 220 67 9 11
condo 220 67 s*
condo 220 71 s*
condo 220 75 s*
place Flats 8 | F | 231 72 20 6
flat 231 72 s*
flat 242 73 s*
place Shophouses 6 | S | 135 85 16 10
shoplot 135 92 s
shoplot 139 92 s
shoplot 143 92 s
shoplot 147 92 s
shoplot 137 86 s
shoplot 144 86 s
place Shophouses 7 | S | 154 84 15 11
shoplot 166 84 e
shoplot 166 88 e
shoplot 154 92 s
shoplot 158 92 s
shoplot 162 92 s
shoplot 158 85 s
place Condos 7 | C | 172 85 14 10
condo 172 85 e*
condo 177 86 e*
condo 182 85 e*
place Food Court 4 | D | 193 84 13 10
mamak 193 84 s
hawker 199 84 s
mamak 195 90 s
place School and Clinic 5 | Q | 208 86 16 9
school 208 87 s*
hospital 217 86 s
place Taman 12 | T | 226 84 12 11
terrace 226 84 s
terrace 226 89 s
terrace 226 93 s
place Taman 13 | T | 239 85 13 10
terrace 239 85 s
terrace 240 89 s
terrace 239 93 s
place Food Court 5 | D | 133 102 14 9
hawker 133 106 s
mamak 141 102 s
mamak 142 107 s
place College and Library 2 | E | 149 99 13 10
hall 149 99 s
library 149 104 s
kolej 156 102 s
place Park 4 | P | 164 100 14 11
gym 164 104 s
park 170 100 s
place Worship Row 3 | J | 180 102 25 9
tokong 180 107 s
masjid 186 102 s
kuil 194 107 s
gereja 200 108 s
place Flats 9 | F | 210 99 9 11
flat 210 99 s*
flat 210 105 s*
place Condos 8 | C | 221 102 14 9
condo 221 102 s
condo 226 102 s*
condo 226 107 s*
place School and Clinic 6 | Q | 134 118 13 9
school 134 119 s
hospital 140 118 s
place Taman 14 | T | 150 115 16 10
terrace 150 115 s
terrace 154 119 s
terrace 151 123 s
place Flats 10 | F | 174 115 12 10
flat 174 116 s
flat 181 115 s
place Worship Row 4 | J | 212 117 19 10
masjid 212 117 s
tokong 220 117 s
kuil 220 123 s
gereja 226 120 s
place Works 3 | W | 235 118 14 9
construction 235 123 s
workshop 235 118 s
warehouse 243 118 s
place Kampung 5 | K | 135 132 14 10
kampung 135 133 s
kampung 140 132 s
kampung 146 133 s
kampung 136 139 s
kampung 141 138 s
kampung 146 139 s
place Lake 4 | k | 152 131 14 11
lake 152 131 s
place Night Out 4 | V | 173 131 13 11
cinema 173 131 s
karaoke 180 131 s
bowling 173 138 s
futsal 180 137 s
place Park 5 | P | 188 131 14 11
park 188 131 s
gym 197 133 s
place Justice Quarter | j | 204 131 15 11
police 204 131 s
jail 209 131 s
court 213 131 s
prison 204 136 s
rehab 215 136 s
place Factory 4 | I | 221 132 14 10
factory 222 133 s
place Works 4 | W | 237 131 14 9
construction 237 131 s
workshop 245 136 s
warehouse 237 136 s

# plots the town grows on, in the order they are built
grow 89 3 palm
grow 88 131 scrub
grow 72 131 forest
grow 55 116 palm
grow 189 116 scrub
grow 238 35 forest
grow 237 99 palm
grow 238 19 scrub
grow 238 3 forest

# trees
palm 119.4 5.4
bush 107.4 6.4
bush 119.4 9.4
palm 107.4 11.4
palm 119.4 14.4
bush 120.4 18.4
palm 121.4 23.4
bush 109.4 24.4
bush 121.4 27.4
palm 110.4 29.4
palm 123.4 32.4
bush 111.4 33.4
bush 124.4 36.4
palm 112.4 38.4
palm 125.4 41.4
bush 113.4 42.4
bush 126.4 45.4
bush 115.4 51.4
palm 116.4 56.4
bush 116.4 60.4
palm 116.4 65.4
bush 116.4 69.4
palm 117.4 74.4
bush 116.4 87.4
palm 116.4 92.4
bush 115.4 96.4
bush 126.4 99.4
palm 113.4 101.4
palm 125.4 104.4
bush 112.4 105.4
bush 123.4 108.4
palm 111.4 110.4
bush 122.4 117.4
palm 109.4 119.4
palm 121.4 122.4
bush 120.4 126.4
palm 120.4 131.4
bush 120.4 135.4
palm 120.4 140.4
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
rain 3.5 4.5
rain 64.5 4.5
palm 71.4 4.5
rain 79.3 4.3
rain 83.5 4.5
rain 104.5 4.5
rain 123.5 4.5
palm 192.4 4.5
rain 1.5 7.5
rain 5.3 7.3
rain 81.5 7.5
rain 122.5 7.5
rain 125.3 7.3
palm 193.4 7.5
palm 253.4 7.5
rain 3.3 10.4
rain 75.5 10.6
rain 104.3 10.4
rain 123.3 10.4
rain 195.5 10.6
rain 255.5 10.6
palm 256.4 16.4
palm 1.4 19.4
rain 53.5 19.6
palm 61.4 19.4
palm 101.4 19.4
rain 133.5 19.6
palm 141.4 19.4
rain 149.3 19.4
rain 153.5 19.6
rain 170.3 19.4
rain 190.3 19.4
palm 221.4 19.4
rain 71.5 23.6
palm 124.4 22.4
rain 132.5 22.6
rain 176.3 22.4
palm 183.4 23.4
rain 256.3 22.4
rain 6.5 25.6
palm 9.4 25.4
rain 13.3 25.4
rain 45.5 25.6
rain 125.5 25.6
rain 133.3 26.4
rain 145.5 26.6
rain 154.3 25.4
palm 170.4 25.4
palm 190.4 25.4
rain 213.3 25.4
rain 1.3 31.4
palm 126.4 31.4
rain 43.5 35.5
rain 63.5 35.5
palm 132.4 34.4
rain 139.3 34.3
rain 143.5 34.5
rain 163.5 34.5
palm 171.4 34.4
rain 199.3 34.3
rain 203.5 34.5
palm 211.4 34.4
rain 219.3 34.3
rain 223.5 34.5
palm 231.4 34.4
rain 1.5 37.5
rain 6.3 38.3
rain 85.3 38.3
rain 181.5 37.5
palm 213.4 37.4
rain 221.5 37.5
rain 225.3 37.3
palm 233.4 37.4
palm 59.4 41.4
rain 95.5 41.5
palm 99.4 41.4
palm 179.4 40.4
rain 195.5 41.5
rain 256.5 40.5
palm 256.4 46.4
palm 1.4 49.4
rain 9.3 50.3
rain 13.5 50.5
palm 21.4 50.4
rain 29.3 50.3
rain 33.5 50.5
palm 41.4 50.4
rain 49.3 50.3
rain 53.5 50.5
palm 61.4 50.4
rain 73.5 50.5
palm 81.4 50.4
rain 109.3 50.3
rain 133.5 50.5
palm 141.4 50.4
rain 149.3 50.3
rain 153.5 50.5
palm 161.4 50.4
rain 189.3 50.3
rain 193.5 50.5
palm 202.4 50.4
rain 209.3 50.3
rain 213.5 50.5
rain 234.5 50.5
palm 241.4 50.4
rain 249.3 50.3
rain 12.5 53.5
rain 16.3 52.3
rain 56.3 52.3
palm 64.4 52.4
rain 76.3 52.3
palm 84.4 52.4
rain 112.5 52.5
palm 144.4 52.4
palm 183.4 52.4
palm 244.4 52.4
rain 251.5 53.5
rain 256.3 52.3
rain 73.3 55.3
palm 109.4 55.4
rain 113.3 55.3
rain 166.5 55.5
rain 174.3 55.3
rain 234.3 55.3
rain 1.3 61.3
rain 49.5 61.5
rain 90.5 62.5
rain 102.3 62.3
rain 109.5 61.5
palm 145.4 61.4
palm 166.4 61.4
rain 182.3 61.3
rain 202.3 61.3
rain 221.3 61.3
rain 229.5 61.5
palm 111.4 64.5
rain 1.5 67.5
rain 5.3 67.3
palm 13.4 67.5
rain 21.5 67.5
rain 25.3 67.3
palm 33.4 67.5
palm 53.4 67.5
rain 61.5 67.5
rain 65.3 67.3
rain 81.5 67.5
rain 85.3 67.3
palm 93.4 67.5
rain 101.5 67.5
palm 113.4 67.5
palm 173.4 67.5
rain 181.5 67.5
rain 185.3 67.3
rain 201.5 67.5
rain 205.3 67.3
palm 213.4 67.5
palm 233.4 67.5
rain 241.5 67.5
rain 245.3 67.3
rain 55.5 70.5
palm 60.4 70.5
rain 63.3 70.3
palm 79.4 70.5
rain 83.3 70.3
rain 143.3 71.3
rain 235.5 70.5
palm 239.4 70.5
rain 243.3 70.3
rain 256.5 70.5
rain 60.5 76.5
rain 71.3 77.3
rain 80.5 76.5
rain 99.5 76.5
rain 111.3 76.3
palm 115.4 77.5
rain 152.3 77.3
rain 179.5 77.5
rain 192.3 77.3
palm 195.4 77.5
rain 199.5 76.5
palm 256.4 76.5
rain 6.5 85.5
palm 9.4 85.5
rain 13.3 85.3
rain 25.5 85.5
palm 29.4 85.5
rain 33.3 85.3
rain 45.5 85.5
palm 49.4 85.5
rain 53.3 85.3
rain 65.5 85.5
palm 69.4 85.5
rain 73.3 85.3
palm 109.4 85.5
rain 113.3 85.3
rain 133.3 85.3
palm 149.4 85.5
rain 153.3 85.3
rain 186.5 85.5
palm 209.4 85.5
rain 213.3 85.3
rain 1.3 91.3
rain 41.3 91.3
rain 50.5 91.5
palm 85.4 92.5
rain 89.5 92.5
rain 109.5 91.5
rain 170.5 92.5
palm 186.4 91.5
rain 201.3 91.3
palm 205.4 91.5
palm 12.4 95.5
rain 84.5 95.5
palm 111.4 94.5
palm 132.4 94.5
palm 152.4 94.5
palm 192.4 94.5
rain 203.5 94.5
palm 211.4 94.5
rain 1.5 97.5
palm 20.4 100.5
rain 23.3 100.3
palm 39.4 100.5
rain 55.5 100.5
palm 59.4 100.5
rain 63.3 100.3
rain 135.5 100.5
palm 139.4 100.5
rain 143.3 100.3
rain 156.5 100.5
palm 159.4 100.5
rain 163.3 100.3
palm 179.4 100.5
rain 183.3 100.3
rain 195.5 100.5
palm 199.4 100.5
rain 203.3 100.3
palm 220.4 100.5
rain 223.3 100.3
rain 235.5 100.5
rain 256.5 100.5
rain 39.5 106.5
rain 51.3 106.3
rain 59.5 107.5
rain 200.5 106.5
palm 256.4 106.5
palm 1.4 109.5
palm 21.4 109.5
rain 53.5 109.5
rain 69.3 109.3
rain 149.3 110.3
rain 154.5 110.5
palm 161.4 109.5
palm 43.4 113.5
rain 51.5 112.5
rain 55.3 112.3
palm 63.4 113.5
rain 256.3 112.3
rain 6.5 115.5
palm 9.4 115.5
rain 13.3 115.3
rain 25.5 115.5
palm 29.4 115.5
rain 33.3 115.3
rain 74.3 115.3
rain 85.5 115.5
palm 89.4 115.5
palm 109.4 115.5
rain 125.5 115.5
rain 133.3 115.3
rain 145.5 115.5
rain 165.5 115.5
palm 209.4 115.5
rain 213.3 115.3
rain 225.5 115.5
palm 229.4 115.5
rain 233.3 115.3
rain 245.5 115.5
palm 249.4 115.5
rain 1.3 121.3
rain 89.5 121.5
palm 125.4 121.5
rain 149.5 121.5
palm 165.4 122.5
rain 209.5 121.5
rain 250.5 121.5
rain 124.5 124.5
palm 132.4 124.5
rain 164.5 125.5
palm 172.4 124.5
rain 180.3 125.3
rain 204.5 124.5
palm 231.4 124.5
palm 251.4 124.5
rain 1.5 127.5
rain 125.3 127.3
palm 133.4 128.5
rain 141.5 128.6
rain 145.3 127.3
palm 153.4 127.5
rain 161.5 127.5
rain 165.3 128.4
rain 15.5 131.6
palm 19.4 131.5
rain 23.3 131.4
rain 123.3 130.4
rain 136.5 130.6
rain 144.3 130.4
palm 199.4 131.5
palm 220.4 131.5
rain 223.3 131.4
rain 235.5 131.6
rain 256.5 130.6
rain 132.3 136.4
rain 139.5 137.6
rain 220.5 136.6
palm 235.4 136.5
palm 256.4 136.5
palm 1.4 139.5
rain 133.5 139.6
rain 150.3 139.4
palm 201.4 140.5
rain 256.3 142.4
rain 5.5 146.6
palm 9.4 146.5
rain 13.3 146.4
rain 25.5 146.6
palm 29.4 146.5
rain 33.3 146.4
rain 45.5 146.6
palm 49.4 146.5
rain 53.3 146.4
rain 65.5 146.6
palm 69.4 146.5
rain 73.3 146.4
rain 85.5 146.6
palm 89.4 146.5
rain 93.3 146.4
rain 105.5 146.6
palm 109.4 146.5
rain 125.5 146.6
palm 129.4 146.5
rain 133.3 146.4
rain 145.5 146.6
palm 149.4 146.5
rain 153.3 146.4
rain 165.5 146.6
palm 169.4 146.5
rain 173.3 146.4
rain 185.5 146.6
palm 189.4 146.5
rain 193.3 146.4
rain 205.5 146.6
palm 209.4 146.5
rain 213.3 146.4
rain 225.5 146.6
palm 229.4 146.5
rain 233.3 146.4
rain 245.5 146.6
palm 249.4 146.5
rain 253.3 146.4
`);
