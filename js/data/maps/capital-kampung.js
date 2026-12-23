// Hand-designed map: Capital town, kampung size (up to 60 founders). Drawn as rows of neighbourhoods in tools/map-plans.py and
// measured by tools/draw-maps.py: change the plan there and run it again, not this file. How to read it: js/data/town-maps.js.
//
// The idea: a seat of government laid out on the east bank. The station road crosses the river to the square with the town hall;
// offices, banks and malls stand round it, and a chain of lakes and parks makes a green axis through the middle. Condos and the
// bungalow hills lie behind the towers, the old shophouse town and the flats across the water in the west, and the few factories
// stay in one corner.
LES.TownMaps.add('capital', 'kampung', `
size 168 85
river 4  0:69 17:64 36:69 53:72 70:67 85:63
centre 85 42

# streets: kind, h (east-west) or v (north-south), x, y, length, width
trunk h 0 31 168 4
street h 16 16 44 2
street h 3 49 57 2
street h 3 64 162 2
street h 3 80 57 2
street h 79 15 86 2
street h 79 48 86 2
street h 79 79 86 2
street v 16 16 19 2
main v 57 16 66 3
street v 3 31 51 2
street v 113 15 20 2
street v 126 31 19 2
street v 79 15 66 2
street v 163 15 66 2
street v 112 64 17 2

# neighbourhoods: name | district letter | x y w h, then what stands in it
place Station Road | N | 0 23 14 8
rail 0 23 s 14x2
station 3 25 s
place Padi Fields | A | 8 4 14 11
padi 8 4 s 14x6
kampung 8 12 s
kampung 13 11 s
kampung 19 12 s
place Hill | m | 25 3 14 11
hill 25 3 s
place Taman | T | 42 5 13 10
terrace 42 5 s
terrace 43 9 s
terrace 42 13 s
place Wood | f | 22 19 14 11
forest 22 19 s
place Kampung | K | 40 19 14 10
kampung 40 20 s
kampung 45 19 s
kampung 51 20 s
kampung 41 26 s
kampung 46 25 s
kampung 51 26 s
place Shophouses | S | 9 38 12 10
shoplot 9 38 s
shoplot 13 38 s
shoplot 17 38 s
shoplot 9 45 s
shoplot 13 45 s
shoplot 17 45 s
place Park | P | 24 36 14 11
park 24 36 s
gym 33 38 s
place Tech Corner | H | 41 38 13 10
techhub 41 38 s
shoplot 46 38 s
shoplot 50 38 s
shoplot 46 45 s
shoplot 50 45 s
place Gateway Square | G | 10 55 13 8
depot 10 57 s
memorial 17 55 s
place School and Clinic | Q | 27 55 13 8
hospital 27 55 s
school 35 55 s
place Flats | F | 44 52 9 11
flat 44 52 s*
flat 44 58 s*
place Works | W | 9 70 14 9
construction 9 75 s
workshop 9 70 s
warehouse 17 70 s
place Factory | I | 26 71 12 8
factory 26 71 s
place Welfare Home | R | 41 70 13 9
welfare 41 71 s
flat 49 70 s
place Mall | M | 83 5 11 9
mall 83 5 s
shoplot 90 5 s
shoplot 90 11 s
place Lake | k | 96 3 14 11
lake 96 3 s
place Park 2 | P | 112 3 14 11
gym 112 7 s
park 118 3 s
place Bungalow Hill | B | 132 3 13 10
bungalow 132 3 s
bungalow 139 4 s
bungalow 133 9 s
bungalow 140 9 s
place Hill 2 | m | 147 3 14 11
hill 147 3 s
place Offices | O | 84 19 13 11
office 84 19 s
bank 90 19 s
bursa 90 25 s
place Dining Corner | Y | 99 18 12 10
finedine 99 18 s
spa 99 24 s
lounge 107 18 s
place Tech Corner 2 | H | 118 18 14 10
techhub 128 18 s
shoplot 118 19 s
shoplot 123 19 s
shoplot 118 25 s
shoplot 122 25 s
place Dining Corner 2 | Y | 134 20 11 10
lounge 134 20 s
finedine 139 20 s
spa 139 26 s
place Golf Club | Z | 147 18 14 11
golf 147 18 s
place Padang | g | 84 38 20 9
townhall 84 38 s
padang 93 38 s 11x9
place School and Clinic 2 | Q | 107 36 16 9
school 107 37 s*
hospital 116 36 s
place Food Court | D | 131 36 13 10
mamak 131 36 s
hawker 137 36 s
mamak 133 42 s
place Condos | C | 147 37 13 10
condo 147 37 s
condo 152 38 s
condo 157 37 s
place Justice Quarter | j | 85 52 15 11
police 85 52 s
jail 90 52 s
court 94 52 s
prison 85 57 s
rehab 96 57 s
place Offices 2 | O | 104 51 15 10
office 104 51 s*
office 104 57 s*
bank 115 54 s
place Shophouses 2 | S | 122 53 16 10
shoplot 122 60 s
shoplot 126 60 s
shoplot 130 60 s
shoplot 134 60 s
shoplot 124 54 s
shoplot 131 54 s
place Worship Row | J | 141 51 19 10
masjid 141 51 s
tokong 149 51 s
kuil 149 57 s
gereja 155 54 s
place Mall 2 | M | 84 68 9 10
mall 84 68 s*
shoplot 84 75 s
shoplot 88 75 s
place Lake 2 | k | 96 67 14 11
lake 96 67 s
place Night Out | V | 117 67 13 11
cinema 117 67 s
karaoke 124 67 s
bowling 117 74 s
futsal 124 73 s
place College and Library | E | 133 68 13 10
kolej 133 68 s
library 140 68 s
hall 136 74 s
place Campus | U | 148 67 13 9
university 148 67 s

# plots the town grows on, in the order they are built


# trees
palm 74.4 5.4
bush 64.4 6.4
bush 72.4 9.4
palm 62.4 11.4
palm 71.4 14.4
bush 71.4 18.4
palm 71.4 23.4
bush 62.4 24.4
bush 73.4 27.4
palm 63.4 29.4
bush 76.4 36.4
palm 66.4 38.4
bush 67.4 42.4
palm 68.4 47.4
bush 69.4 51.4
palm 68.4 56.4
bush 67.4 60.4
palm 74.4 68.4
bush 64.4 69.4
bush 73.4 72.4
palm 62.4 74.4
palm 71.4 77.4
bush 70.4 81.4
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
rain 3.5 4.5
rain 23.5 4.5
rain 40.3 4.3
rain 59.3 4.3
rain 79.3 4.3
palm 111.4 4.5
rain 163.5 4.5
rain 1.5 7.5
rain 5.3 7.3
rain 41.5 8.6
rain 61.5 7.5
rain 81.5 7.5
rain 145.3 7.3
rain 162.5 7.5
rain 165.3 7.3
rain 3.3 10.4
rain 23.3 10.4
palm 40.4 11.5
rain 56.5 10.6
palm 59.4 10.5
rain 75.5 10.6
palm 79.4 10.5
rain 163.3 10.4
rain 11.3 16.4
palm 75.4 16.4
palm 1.4 19.4
rain 9.3 19.4
rain 13.5 19.6
rain 49.3 19.4
palm 61.4 19.4
rain 74.5 19.6
palm 82.4 19.4
rain 55.3 22.4
rain 75.3 22.4
rain 95.3 22.4
rain 116.3 22.4
rain 13.3 26.4
rain 166.5 25.6
rain 1.5 37.5
rain 6.3 37.3
rain 22.5 37.5
rain 61.5 37.5
rain 82.5 37.5
rain 105.3 37.3
rain 145.3 37.3
rain 161.5 37.5
rain 166.3 37.3
palm 39.4 40.4
rain 55.5 40.5
rain 63.3 40.3
rain 124.3 40.3
palm 35.4 46.4
rain 39.5 46.5
palm 55.4 46.4
rain 111.3 46.3
palm 115.4 46.4
rain 119.5 46.5
rain 131.3 46.3
rain 139.5 46.5
palm 1.4 49.4
palm 61.4 49.4
rain 11.5 52.5
rain 15.3 52.3
palm 23.4 52.4
rain 31.5 52.5
rain 35.3 52.3
rain 55.3 52.3
palm 63.4 52.4
palm 83.4 52.4
rain 115.3 52.3
palm 123.4 52.4
rain 131.5 52.5
rain 135.3 52.3
rain 155.3 52.3
rain 6.5 55.5
palm 9.4 55.4
rain 13.3 55.3
rain 25.5 55.5
rain 54.3 55.3
rain 65.5 55.5
palm 129.4 55.4
rain 166.5 55.5
rain 1.3 61.3
palm 6.4 61.4
rain 9.5 62.5
palm 25.4 61.4
rain 41.3 61.3
rain 61.3 61.3
rain 82.3 61.3
rain 101.3 61.3
palm 105.4 62.4
rain 141.3 61.3
palm 146.4 61.4
rain 161.3 61.3
palm 166.4 61.4
rain 1.5 67.5
rain 6.3 67.3
palm 13.4 67.5
rain 21.5 67.5
rain 25.3 67.3
palm 33.4 67.5
rain 41.5 67.5
rain 45.3 67.3
palm 53.4 67.5
rain 61.5 67.5
rain 82.5 67.5
palm 94.4 67.5
rain 166.3 67.3
rain 24.3 70.3
palm 39.4 70.5
rain 55.5 70.5
rain 76.5 71.5
rain 115.5 70.5
rain 39.5 76.5
palm 55.4 76.5
palm 75.4 76.5
palm 115.4 76.5
rain 131.3 76.3
rain 151.3 77.3
palm 156.4 77.5
rain 159.5 77.5
palm 1.4 79.5
palm 61.4 79.5
rain 74.5 79.5
palm 3.4 83.5
rain 11.5 83.5
rain 15.3 83.3
palm 23.4 83.5
rain 31.5 83.5
rain 35.3 83.3
palm 43.4 83.5
rain 51.5 83.5
rain 55.3 83.3
rain 75.3 82.3
palm 83.4 82.5
rain 91.5 82.5
rain 95.3 82.3
palm 103.4 82.5
rain 111.5 82.5
rain 115.3 82.3
palm 123.4 82.5
rain 131.5 82.5
rain 135.3 82.3
palm 143.4 82.5
rain 151.5 82.5
rain 155.3 82.3
palm 163.4 82.5
`);
