// Hand-designed map: Capital town, pekan size (60 to 250 founders). Drawn as rows of neighbourhoods in tools/map-plans.py and
// measured by tools/draw-maps.py: change the plan there and run it again, not this file. How to read it: js/data/town-maps.js.
//
// The idea: a seat of government laid out on the east bank. The station road crosses the river to the square with the town hall;
// offices, banks and malls stand round it, and a chain of lakes and parks makes a green axis through the middle. Condos and the
// bungalow hills lie behind the towers, the old shophouse town and the flats across the water in the west, and the few factories
// stay in one corner.
LES.TownMaps.add('capital', 'pekan', `
size 186 116
river 5  0:77 23:71 49:77 72:80 95:74 116:70
centre 94 58

# streets: kind, h (east-west) or v (north-south), x, y, length, width
trunk h 0 62 186 4
street h 3 16 64 2
street h 3 31 180 2
street h 3 47 64 2
street h 3 80 64 2
street h 3 95 180 2
street h 3 111 64 2
street h 88 15 95 2
street h 88 46 95 2
street h 88 79 95 2
street h 88 110 95 2
street v 3 16 33 2
street v 16 47 19 2
street v 35 62 20 2
main v 64 16 97 3
street v 3 62 51 2
street v 130 31 17 2
street v 143 46 20 2
street v 123 62 35 2
street v 150 79 18 2
street v 88 15 97 2
street v 181 15 97 2
street v 137 95 17 2

# neighbourhoods: name | district letter | x y w h, then what stands in it
place Station Road | N | 0 54 14 8
rail 0 54 s 14x2
station 3 56 s
place Hill | m | 9 4 14 11
hill 9 4 s
place Kampung | K | 27 3 14 10
kampung 27 4 s
kampung 32 3 s
kampung 38 4 s
kampung 28 10 s
kampung 33 9 s
kampung 38 10 s
place Kampung 2 | K | 44 6 17 9
kampung 44 6 e
kampung 44 11 s
kampung 50 7 s
kampung 51 12 s
kampung 57 6 s
kampung 57 11 e
place Padi Fields | A | 10 19 14 11
padi 10 19 s 14x6
kampung 10 27 s
kampung 15 26 s
kampung 21 27 s
place Wood | f | 29 19 14 11
forest 29 19 s
place Taman | T | 47 20 13 10
terrace 47 20 s
terrace 48 24 s
terrace 47 28 s
place Gateway Square | G | 10 38 13 8
depot 10 40 s
memorial 17 38 s
place Taman 2 | T | 28 34 12 11
terrace 28 34 s
terrace 28 39 s
terrace 28 43 s
place Park | P | 45 35 14 11
park 45 35 s
gym 54 37 s
place Flats | F | 21 50 9 11
flat 21 50 s*
flat 21 56 s*
place Shophouses | S | 50 51 12 10
shoplot 50 51 s
shoplot 54 51 s
shoplot 58 51 s
shoplot 50 58 s
shoplot 54 58 s
shoplot 58 58 s
place Park 2 | P | 6 68 14 11
gym 6 72 s
park 12 68 s
place Food Court | D | 21 67 13 10
mamak 21 67 s
hawker 27 67 s
mamak 23 73 s
place Welfare Home | R | 39 70 10 9
flat 39 74 s*
welfare 41 70 s
place School and Clinic | Q | 50 71 13 8
hospital 50 71 s
school 58 71 s
place Flats 2 | F | 9 84 12 10
flat 9 85 s
flat 16 84 s
place Factory | I | 25 86 12 8
factory 25 86 s
place Worship Row | J | 41 84 19 10
masjid 41 84 s
tokong 49 84 s
kuil 49 90 s
gereja 55 87 s
place Works | W | 10 101 14 9
construction 10 106 s
workshop 10 101 s
warehouse 18 101 s
place Factory 2 | I | 28 98 14 10
factory 29 99 s
place Works 2 | W | 46 101 14 9
construction 46 101 s
workshop 54 106 s
warehouse 46 106 s
place School and Clinic 2 | Q | 109 3 16 9
school 109 4 s*
hospital 118 3 s
place Lake | k | 127 3 14 11
lake 127 3 s
place Park 3 | P | 148 3 14 11
park 148 3 s
gym 157 5 s
place Hill 2 | m | 165 3 14 11
hill 165 3 s
place Offices | O | 92 19 13 11
office 92 19 s
bank 98 19 s
bursa 98 25 s
place Tech Corner | H | 107 18 13 10
techhub 107 18 s
shoplot 112 18 s
shoplot 116 18 s
shoplot 112 25 s
shoplot 116 25 s
place Dining Corner | Y | 122 20 12 10
finedine 122 20 s
spa 122 26 s
lounge 130 20 s
place Condos | C | 136 18 13 10
condo 136 18 s
condo 141 19 s
condo 146 18 s
place Bungalow Hill | B | 151 20 13 10
bungalow 151 20 s
bungalow 158 21 s
bungalow 152 26 s
bungalow 159 26 s
place Golf Club | Z | 166 18 14 11
golf 166 18 s
place Mall | M | 93 36 11 9
mall 93 36 s
shoplot 100 36 s
shoplot 100 42 s
place Padang | g | 107 34 20 9
townhall 107 34 s
padang 116 34 s 11x9
place Dining Corner 2 | Y | 135 34 11 10
lounge 135 34 s
finedine 140 34 s
spa 140 40 s
place Tech Corner 2 | H | 149 35 14 10
techhub 159 35 s
shoplot 149 36 s
shoplot 154 36 s
shoplot 149 42 s
shoplot 153 42 s
place Food Court 2 | D | 165 34 14 9
hawker 165 38 s
mamak 173 34 s
mamak 174 39 s
place Offices 2 | O | 93 51 15 10
office 93 51 s*
office 93 57 s*
bank 104 54 s
place School and Clinic 3 | Q | 128 52 13 9
school 128 53 s
hospital 134 52 s
place Worship Row 2 | J | 148 52 19 9
tokong 148 52 s
gereja 148 58 s
masjid 154 52 s
kuil 162 55 s
place Condos 2 | C | 170 50 9 11
condo 170 50 s*
condo 170 54 s*
condo 170 58 s*
place Mall 2 | M | 93 68 9 10
mall 93 68 s*
shoplot 93 75 s
shoplot 97 75 s
place Justice Quarter | j | 105 67 15 11
police 105 67 s
jail 110 67 s
court 114 67 s
prison 105 72 s
rehab 116 72 s
place Offices 3 | O | 128 67 16 11
office 128 67 s
office 134 68 s
bank 140 72 s
place Night Out | V | 147 67 13 11
cinema 147 67 s
karaoke 154 67 s
bowling 147 74 s
futsal 154 73 s
place Shophouses 2 | S | 163 67 16 10
shoplot 163 74 s
shoplot 167 74 s
shoplot 171 74 s
shoplot 175 74 s
shoplot 165 68 s
shoplot 172 68 s
place Offices 4 | O | 91 84 15 10
office 91 84 s*
office 91 90 s*
bank 102 87 s
place Shophouses 3 | S | 107 82 15 11
shoplot 119 82 e
shoplot 119 86 e
shoplot 107 90 s
shoplot 111 90 s
shoplot 115 90 s
shoplot 111 83 s
place Condos 3 | C | 126 82 9 11
condo 126 82 s*
condo 126 86 s*
condo 126 90 s*
place College and Library | E | 136 84 13 10
kolej 136 84 s
library 143 84 s
hall 139 90 s
place Flats 3 | F | 153 83 9 11
flat 153 83 s*
flat 153 89 s*
place Taman 3 | T | 163 82 17 12
terrace 163 82 e
terrace 168 83 s
terrace 168 89 s
place Night Out 2 | V | 92 98 13 11
futsal 92 98 s
bowling 99 99 s
cinema 99 104 s
karaoke 92 105 s
place Lake 2 | k | 107 98 14 11
lake 107 98 s
place Campus | U | 144 98 13 9
university 144 98 s
place Wood 2 | f | 162 98 14 11
forest 162 98 s

# plots the town grows on, in the order they are built
grow 111 49 palm
grow 93 3 scrub
grow 33 50 forest
grow 122 98 palm

# trees
palm 83.4 5.4
bush 72.4 6.4
bush 82.4 9.4
palm 70.4 11.4
palm 80.4 14.4
bush 69.4 15.4
bush 79.4 18.4
palm 79.4 23.4
bush 79.4 27.4
bush 81.4 36.4
palm 71.4 38.4
palm 82.4 41.4
bush 72.4 42.4
bush 84.4 45.4
palm 73.4 47.4
palm 85.4 50.4
bush 74.4 51.4
palm 75.4 56.4
bush 76.4 60.4
bush 77.4 69.4
palm 76.4 74.4
bush 76.4 78.4
palm 74.4 83.4
palm 84.4 86.4
bush 73.4 87.4
bush 83.4 90.4
palm 71.4 92.4
bush 81.4 99.4
palm 69.4 101.4
palm 79.4 104.4
bush 79.4 108.4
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
rain 3.5 4.5
rain 24.5 4.5
rain 43.5 4.5
palm 51.4 4.5
rain 59.3 4.3
rain 63.5 4.5
palm 91.4 4.5
rain 143.5 4.5
rain 163.5 4.5
rain 180.3 4.3
rain 183.5 4.5
rain 1.5 7.5
rain 5.3 7.3
rain 25.3 7.3
rain 42.5 7.5
palm 54.4 7.5
rain 61.5 7.5
rain 65.3 7.3
rain 86.3 7.3
rain 142.5 7.5
rain 145.3 7.3
rain 181.5 7.5
rain 3.3 10.4
rain 24.3 10.4
rain 55.5 10.6
rain 63.3 10.4
rain 115.5 10.6
rain 143.3 10.4
rain 163.3 10.4
palm 180.4 10.5
rain 183.3 10.4
palm 1.4 19.4
palm 61.4 19.4
palm 82.4 19.4
palm 161.4 19.4
palm 44.4 22.4
palm 83.4 22.4
palm 103.4 22.4
rain 112.5 23.6
rain 115.3 23.4
palm 164.4 22.4
palm 184.4 22.4
rain 6.5 25.6
rain 25.5 25.6
rain 45.5 25.6
rain 85.5 25.6
palm 150.4 25.4
rain 1.3 31.4
palm 11.4 34.4
rain 19.3 34.3
rain 23.5 34.5
rain 43.5 34.5
rain 59.3 34.3
rain 84.5 34.5
palm 91.4 34.4
rain 99.3 34.3
rain 103.5 34.5
palm 151.4 34.4
rain 164.5 34.5
palm 171.4 34.4
rain 179.3 34.3
rain 184.5 34.5
rain 1.5 37.5
rain 6.3 37.3
palm 13.4 37.4
rain 25.3 37.3
rain 41.5 37.5
rain 61.5 37.5
rain 85.3 37.3
rain 105.3 37.3
palm 133.4 37.4
rain 24.3 40.3
rain 43.3 40.3
palm 60.4 40.4
rain 104.3 40.3
rain 184.3 40.3
palm 1.4 49.4
rain 9.3 50.3
rain 13.5 50.5
rain 69.3 49.3
rain 93.5 49.5
palm 101.4 49.4
rain 109.3 49.3
rain 129.3 49.3
rain 133.5 49.5
palm 141.4 49.4
rain 149.3 49.3
rain 153.5 49.5
palm 161.4 49.4
palm 3.4 52.4
rain 31.5 52.5
rain 71.5 52.5
rain 91.5 52.5
palm 104.4 52.4
palm 163.4 52.4
palm 184.4 52.4
palm 49.4 55.4
rain 53.3 56.3
palm 69.4 55.4
rain 86.5 55.5
palm 109.4 55.4
rain 126.5 55.5
rain 146.5 55.5
rain 1.5 67.5
rain 6.3 67.3
rain 41.5 67.5
rain 45.3 67.3
palm 53.4 67.5
rain 61.5 67.5
palm 73.4 67.5
rain 121.5 67.5
rain 126.3 67.3
rain 141.5 67.5
rain 145.3 67.3
rain 161.5 67.5
palm 39.4 70.5
rain 103.3 70.3
palm 139.4 70.5
rain 143.3 70.3
rain 163.3 70.3
palm 179.4 70.5
rain 184.3 70.3
rain 31.3 76.3
rain 71.3 76.3
rain 91.3 76.3
rain 139.5 77.5
palm 1.4 79.5
rain 69.3 79.3
rain 73.5 79.5
rain 11.5 83.5
palm 23.4 83.5
rain 31.5 83.5
rain 35.3 83.3
rain 55.3 83.3
rain 71.5 82.5
rain 91.5 82.5
rain 95.3 82.3
palm 103.4 82.5
rain 116.3 82.3
rain 136.3 82.3
palm 143.4 82.5
palm 184.4 82.5
rain 6.5 85.5
palm 69.4 85.5
rain 105.5 85.5
palm 109.4 85.5
rain 166.5 85.5
palm 169.4 86.5
rain 1.3 91.3
palm 6.4 91.5
rain 22.3 91.3
rain 61.3 91.3
palm 86.4 91.5
rain 121.3 91.3
palm 146.4 91.5
palm 166.4 91.5
rain 169.5 92.5
rain 184.5 94.5
rain 1.5 97.5
rain 6.3 98.3
palm 13.4 98.5
rain 21.5 98.5
rain 25.3 98.3
rain 42.5 98.5
rain 45.3 98.3
palm 53.4 98.5
rain 61.5 98.5
rain 85.3 98.3
rain 141.5 98.5
rain 43.3 101.3
rain 84.3 101.3
palm 140.4 101.5
palm 159.4 100.5
palm 179.4 100.5
rain 184.3 100.3
rain 140.5 106.5
rain 159.5 106.5
rain 179.5 106.5
palm 1.4 109.5
rain 29.3 109.3
rain 33.5 109.5
palm 41.4 109.5
palm 61.4 109.5
palm 82.4 109.5
palm 83.4 112.5
rain 91.5 113.5
rain 95.3 113.3
palm 103.4 113.5
rain 111.5 113.5
rain 115.3 113.3
palm 123.4 113.5
rain 131.5 113.5
rain 135.3 113.3
palm 143.4 113.5
rain 151.5 113.5
rain 155.3 113.3
palm 163.4 113.5
rain 171.5 113.5
rain 175.3 113.3
palm 184.4 112.5
`);
