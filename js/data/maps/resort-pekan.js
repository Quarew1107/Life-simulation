// Hand-designed map: Resort town, pekan size (60 to 250 founders). Drawn as rows of neighbourhoods in tools/map-plans.py and
// measured by tools/draw-maps.py: change the plan there and run it again, not this file. How to read it: js/data/town-maps.js.
//
// The idea: a holiday town on a broad water. The promenade follows both banks: restaurants, lounges and spas, cinemas and bowling,
// food courts and parks look onto the river from north to south, with the malls by the middle bridge. Behind them stand the condos
// and the villas on the eastern hills with the golf club; the people who work here live in terraces, flats and kampungs in the west,
// near the station.
LES.TownMaps.add('resort', 'pekan', `
size 206 116
river 11  0:136 23:126 46:117 70:119 93:129 116:136
centre 80 53

# streets: kind, h (east-west) or v (north-south), x, y, length, width
trunk h 0 62 206 4
street h 3 16 110 2
street h 3 31 200 2
street h 3 47 110 2
street h 3 80 110 2
street h 3 95 200 2
street h 3 111 123 2
street h 150 15 53 2
street h 150 46 53 2
street h 150 79 53 2
street h 150 110 53 2
street v 3 16 33 2
street v 55 31 18 2
street v 16 47 19 2
street v 37 62 20 2
street v 74 62 20 2
main v 110 16 81 3
street v 56 80 17 2
street v 3 62 51 2
street v 43 95 18 2
street v 85 95 18 2
main v 123 95 18 3
street v 150 15 97 2
street v 201 15 97 2

# neighbourhoods: name | district letter | x y w h, then what stands in it
place Station Road | N | 0 54 14 8
rail 0 54 s 14x2
station 3 56 s
place Kampung | K | 7 5 14 10
kampung 7 6 s
kampung 12 5 s
kampung 18 6 s
kampung 8 12 s
kampung 13 11 s
kampung 18 12 s
place Taman | T | 23 3 13 10
terrace 23 3 s
terrace 24 7 s
terrace 23 11 s
place Park | P | 43 3 14 11
park 43 3 s
gym 52 5 s
place School and Clinic | Q | 80 7 13 8
hospital 80 7 s
school 88 7 s
place Night Out | V | 95 3 13 11
cinema 95 3 s
karaoke 102 3 s
bowling 95 10 s
futsal 102 9 s
place Padi Fields | A | 7 19 14 11
padi 7 19 s 14x6
kampung 7 27 s
kampung 12 26 s
kampung 18 27 s
place Kampung 2 | K | 23 19 17 9
kampung 23 19 e
kampung 23 24 s
kampung 29 20 s
kampung 30 25 s
kampung 36 19 s
kampung 36 24 e
place Flats | F | 42 19 9 11
flat 42 19 s*
flat 42 25 s*
place Flats 2 | F | 53 19 12 10
flat 53 20 s
flat 60 19 s
place Offices | O | 67 19 13 11
office 67 19 s
bank 73 19 s
bursa 73 25 s
place Night Out 2 | V | 82 19 13 11
futsal 82 19 s
bowling 89 20 s
cinema 89 25 s
karaoke 82 26 s
place Mall | M | 97 21 11 9
mall 97 21 s
shoplot 104 21 s
shoplot 104 27 s
place Gateway Square | G | 8 38 13 8
depot 8 40 s
memorial 15 38 s
place Taman 2 | T | 24 34 12 11
terrace 24 34 s
terrace 24 39 s
terrace 24 43 s
place Tech Corner | H | 39 36 13 10
techhub 39 36 s
shoplot 44 36 s
shoplot 48 36 s
shoplot 44 43 s
shoplot 48 43 s
place Offices 2 | O | 60 34 15 10
office 60 34 s*
office 60 40 s*
bank 71 37 s
place Shophouses | S | 78 36 12 10
shoplot 78 36 s
shoplot 82 36 s
shoplot 86 36 s
shoplot 78 43 s
shoplot 82 43 s
shoplot 86 43 s
place Park 2 | P | 93 34 14 11
gym 93 38 s
park 99 34 s
place Taman 3 | T | 21 51 16 10
terrace 21 51 s
terrace 25 55 s
terrace 22 59 s
place Padang | g | 40 50 20 9
townhall 40 50 s
padang 49 50 s 11x9
place Food Court | D | 63 51 13 10
mamak 63 51 s
hawker 69 51 s
mamak 65 57 s
place Dining Corner | Y | 78 50 12 10
finedine 78 50 s
spa 78 56 s
lounge 86 50 s
place School and Clinic 2 | Q | 92 52 16 9
school 92 53 s*
hospital 101 52 s
place Welfare Home | R | 7 70 13 9
welfare 7 71 s
flat 15 70 s
place School and Clinic 3 | Q | 22 70 13 9
school 22 71 s
hospital 28 70 s
place Flats 3 | F | 41 70 15 9
flat 41 70 e*
flat 47 73 s*
place Shophouses 2 | S | 79 69 16 10
shoplot 79 76 s
shoplot 83 76 s
shoplot 87 76 s
shoplot 91 76 s
shoplot 81 70 s
shoplot 88 70 s
place Dining Corner 2 | Y | 97 67 11 10
lounge 97 67 s
finedine 102 67 s
spa 102 73 s
place Worship Row | J | 7 84 19 10
masjid 7 84 s
tokong 15 84 s
kuil 15 90 s
gereja 21 87 s
place College and Library | E | 27 83 13 10
kolej 27 83 s
library 34 83 s
hall 30 89 s
place Food Court 2 | D | 41 85 14 9
hawker 41 89 s
mamak 49 85 s
mamak 50 90 s
place Park 3 | P | 60 83 14 11
park 60 83 s
gym 69 85 s
place Condos | C | 75 84 13 10
condo 75 84 s
condo 80 85 s
condo 85 84 s
place Night Out 3 | V | 89 83 20 10
cinema 89 88 s
karaoke 96 89 s
bowling 103 88 s
futsal 97 83 s
place Works | W | 9 101 14 9
construction 9 106 s
workshop 9 101 s
warehouse 17 101 s
place Wood | f | 26 98 14 11
forest 26 98 s
place Works 2 | W | 49 101 14 9
construction 49 101 s
workshop 57 106 s
warehouse 49 106 s
place Justice Quarter | j | 67 99 15 11
police 67 99 s
jail 72 99 s
court 76 99 s
prison 67 104 s
rehab 78 104 s
place Factory | I | 91 102 12 8
factory 91 102 s
place Campus | U | 107 101 13 9
university 107 101 s
place Lake | k | 159 3 14 11
lake 159 3 s
place Wood 2 | f | 180 3 14 11
forest 180 3 s
place Bungalow Hill | B | 160 20 13 10
bungalow 160 20 s
bungalow 167 21 s
bungalow 161 26 s
bungalow 168 26 s
place Hill | m | 180 18 14 11
hill 180 18 s
place Night Out 4 | V | 155 34 13 11
cinema 155 34 s
karaoke 162 34 s
bowling 155 41 s
futsal 162 40 s
place Food Court 3 | D | 171 34 12 11
hawker 171 34 s
mamak 171 41 s
mamak 179 35 e
place Golf Club | Z | 185 34 14 11
golf 185 34 s
place Worship Row 2 | J | 170 52 19 9
tokong 170 52 s
gereja 170 58 s
masjid 176 52 s
kuil 184 55 s
place Condos 2 | C | 191 50 9 11
condo 191 50 s*
condo 191 54 s*
condo 191 58 s*
place Park 4 | P | 154 67 14 11
gym 154 71 s
park 160 67 s
place Condos 3 | C | 170 67 14 10
condo 170 67 e*
condo 175 68 e*
condo 180 67 e*
place Shophouses 3 | S | 185 67 15 11
shoplot 197 67 e
shoplot 197 71 e
shoplot 185 75 s
shoplot 189 75 s
shoplot 193 75 s
shoplot 189 68 s
place Park 5 | P | 159 83 14 11
park 159 83 s
gym 168 85 s
place Lake 2 | k | 159 98 14 11
lake 159 98 s
place Hill 2 | m | 180 98 14 11
hill 180 98 s

# plots the town grows on, in the order they are built
grow 58 68 palm
grow 59 4 scrub
grow 154 50 forest
grow 180 82 palm

# trees
palm 148.4 5.4
bush 131.4 6.4
bush 146.4 9.4
palm 128.4 11.4
palm 144.4 14.4
bush 126.4 15.4
bush 142.4 18.4
palm 124.4 20.4
palm 140.4 23.4
bush 122.4 24.4
bush 138.4 27.4
palm 120.4 29.4
bush 134.4 36.4
palm 116.4 38.4
palm 132.4 41.4
bush 131.4 45.4
palm 130.4 50.4
bush 130.4 54.4
palm 130.4 59.4
palm 132.4 68.4
bush 115.4 69.4
bush 133.4 72.4
palm 117.4 74.4
palm 135.4 77.4
bush 119.4 78.4
bush 137.4 81.4
palm 121.4 83.4
palm 139.4 86.4
bush 123.4 87.4
bush 141.4 90.4
palm 125.4 92.4
bush 145.4 99.4
palm 128.4 101.4
palm 146.4 104.4
bush 130.4 105.4
palm 131.4 110.4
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
rain 150.5 1.6
rain 161.3 1.4
palm 165.4 1.4
rain 169.5 1.6
rain 181.3 1.4
palm 185.4 1.4
rain 189.5 1.6
rain 201.3 1.4
rain 3.5 4.5
rain 19.3 4.3
rain 39.3 4.3
rain 79.3 4.3
rain 83.5 4.5
palm 91.4 4.5
palm 111.4 4.5
rain 119.3 4.3
rain 123.5 4.5
palm 151.4 4.5
rain 199.3 4.3
rain 203.5 4.5
rain 1.5 7.5
rain 5.3 7.3
rain 22.5 7.5
rain 41.5 7.5
palm 74.4 7.5
palm 113.4 7.5
rain 121.5 7.5
rain 125.3 7.3
palm 153.4 7.5
palm 174.4 7.5
rain 201.5 7.5
rain 3.3 10.4
rain 36.5 10.6
palm 39.4 10.5
rain 75.5 10.6
rain 115.5 10.6
palm 119.4 10.5
rain 123.3 10.4
rain 155.5 10.6
rain 175.5 10.6
rain 195.5 10.6
palm 199.4 10.5
rain 203.3 10.4
palm 115.4 16.4
rain 119.5 16.6
palm 1.4 19.4
rain 33.5 19.6
palm 101.4 19.4
rain 114.5 19.6
palm 121.4 19.4
rain 153.5 19.6
rain 169.3 19.4
rain 173.5 19.6
rain 115.3 22.4
palm 143.4 22.4
rain 155.3 22.4
rain 175.3 22.4
rain 195.3 22.4
palm 204.4 22.4
rain 34.3 25.4
rain 114.3 25.4
rain 145.5 25.6
rain 153.3 25.4
rain 174.3 25.4
rain 1.3 31.4
palm 11.4 34.4
rain 19.3 34.3
rain 39.3 34.3
rain 43.5 34.5
palm 51.4 34.4
palm 71.4 34.4
rain 79.3 34.3
rain 83.5 34.5
palm 91.4 34.4
rain 139.3 34.3
rain 143.5 34.5
rain 204.5 34.5
rain 1.5 37.5
rain 6.3 37.3
palm 13.4 37.4
rain 22.5 37.5
rain 25.3 37.3
palm 33.4 37.4
palm 53.4 37.4
rain 141.5 37.5
rain 145.3 37.3
palm 153.4 37.4
rain 44.3 41.3
rain 76.5 40.5
palm 79.4 41.4
rain 83.3 41.3
rain 135.5 40.5
palm 139.4 40.4
rain 143.3 40.3
palm 179.4 41.4
rain 183.3 41.3
rain 204.3 40.3
palm 135.4 46.4
rain 139.5 46.5
palm 1.4 49.4
rain 9.3 50.3
rain 13.5 50.5
rain 34.5 50.5
palm 61.4 50.4
rain 93.5 50.5
palm 101.4 50.4
rain 133.5 49.5
palm 141.4 49.4
rain 169.3 49.3
rain 173.5 49.5
palm 181.4 49.4
rain 189.3 49.3
palm 3.4 52.4
rain 35.3 53.3
rain 135.3 52.3
palm 143.4 52.4
palm 184.4 52.4
palm 204.4 52.4
rain 133.3 55.3
rain 145.5 55.5
rain 1.5 67.5
rain 6.3 67.3
palm 13.4 67.5
rain 21.5 67.5
rain 25.3 67.3
palm 33.4 67.5
rain 41.5 67.5
rain 45.3 67.3
palm 53.4 67.5
rain 81.5 67.5
rain 85.3 67.3
palm 93.4 67.5
rain 141.5 67.5
rain 145.3 67.3
palm 153.4 67.5
rain 185.3 67.3
palm 194.4 67.5
rain 55.5 70.5
palm 79.4 70.5
rain 95.5 70.5
rain 136.5 70.5
palm 139.4 70.5
rain 143.3 70.3
rain 195.5 70.5
rain 204.3 70.3
rain 11.3 76.3
palm 115.4 77.5
rain 139.5 76.5
rain 171.3 77.3
rain 179.5 77.5
rain 199.5 76.5
palm 1.4 79.5
rain 114.5 80.5
palm 141.4 79.5
palm 23.4 83.5
palm 43.4 83.5
rain 51.5 83.5
rain 71.5 83.5
palm 83.4 83.5
rain 91.5 83.5
rain 95.3 83.3
palm 104.4 83.5
rain 115.3 83.3
palm 143.4 82.5
rain 155.3 82.3
rain 171.5 82.5
rain 175.3 82.3
rain 195.3 82.3
palm 204.4 82.5
rain 46.5 85.5
palm 89.4 86.5
rain 93.3 86.3
rain 105.5 86.5
rain 114.3 86.3
rain 145.5 85.5
rain 153.3 85.3
rain 174.3 85.3
rain 1.3 91.3
rain 21.3 92.3
palm 25.4 91.5
rain 121.3 91.3
palm 145.4 91.5
rain 204.5 94.5
rain 1.5 97.5
rain 6.3 98.3
palm 13.4 98.5
rain 21.5 98.5
rain 41.5 98.5
rain 46.3 98.3
palm 53.4 98.5
rain 61.5 98.5
rain 65.3 98.3
palm 93.4 98.5
rain 101.5 98.5
rain 105.3 98.3
palm 113.4 98.5
rain 121.5 98.5
palm 153.4 98.5
palm 174.4 98.5
rain 24.3 100.3
rain 64.3 101.3
rain 83.3 100.3
rain 96.5 100.5
rain 104.3 101.3
rain 156.5 100.5
rain 175.5 101.5
rain 195.5 100.5
palm 199.4 100.5
rain 204.3 100.3
palm 155.4 106.5
palm 175.4 106.5
palm 195.4 106.5
rain 199.5 106.5
palm 1.4 109.5
palm 41.4 109.5
rain 89.3 109.3
palm 121.4 109.5
rain 131.5 113.5
rain 151.5 113.5
rain 155.3 113.3
palm 163.4 113.5
rain 171.5 113.5
rain 175.3 113.3
palm 183.4 113.5
rain 191.5 113.5
rain 195.3 113.3
palm 204.4 112.5
`);
