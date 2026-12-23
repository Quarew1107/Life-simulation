// Hand-designed map: Resort town, kampung size (up to 60 founders). Drawn as rows of neighbourhoods in tools/map-plans.py and
// measured by tools/draw-maps.py: change the plan there and run it again, not this file. How to read it: js/data/town-maps.js.
//
// The idea: a holiday town on a broad water. The promenade follows both banks: restaurants, lounges and spas, cinemas and bowling,
// food courts and parks look onto the river from north to south, with the malls by the middle bridge. Behind them stand the condos
// and the villas on the eastern hills with the golf club; the people who work here live in terraces, flats and kampungs in the west,
// near the station.
LES.TownMaps.add('resort', 'kampung', `
size 180 85
river 9  0:119 17:110 34:103 51:104 68:112 85:119
centre 70 39

# streets: kind, h (east-west) or v (north-south), x, y, length, width
trunk h 0 31 180 4
street h 16 16 83 2
street h 3 49 96 2
street h 3 64 174 2
street h 3 80 96 2
street h 131 15 46 2
street h 131 48 46 2
street h 131 79 46 2
street v 16 16 19 2
street v 63 16 35 2
main v 96 16 66 3
street v 3 31 51 2
street v 38 49 33 2
street v 131 15 66 2
street v 175 15 66 2

# neighbourhoods: name | district letter | x y w h, then what stands in it
place Station Road | N | 0 23 14 8
rail 0 23 s 14x2
station 3 25 s
place Padi Fields | A | 6 4 14 11
padi 6 4 s 14x6
kampung 6 12 s
kampung 11 11 s
kampung 17 12 s
place Kampung | K | 21 3 14 10
kampung 21 4 s
kampung 26 3 s
kampung 32 4 s
kampung 22 10 s
kampung 27 9 s
kampung 32 10 s
place Mall | M | 39 3 9 10
mall 39 3 s*
shoplot 39 10 s
shoplot 43 10 s
place Night Out | V | 49 4 13 11
cinema 49 4 s
karaoke 56 4 s
bowling 49 11 s
futsal 56 10 s
place School and Clinic | Q | 67 7 13 8
hospital 67 7 s
school 75 7 s
place Lake | k | 81 3 14 11
lake 81 3 s
place Taman | T | 22 20 13 10
terrace 22 20 s
terrace 23 24 s
terrace 22 28 s
place Padang | g | 39 19 20 9
townhall 39 19 s
padang 48 19 s 11x9
place Offices | O | 67 19 13 11
office 67 19 s
bank 73 19 s
bursa 73 25 s
place Shophouses | S | 82 20 12 10
shoplot 82 20 s
shoplot 86 20 s
shoplot 90 20 s
shoplot 82 27 s
shoplot 86 27 s
shoplot 90 27 s
place Gateway Square | G | 10 40 13 8
depot 10 42 s
memorial 17 40 s
place Tech Corner | H | 28 36 13 10
techhub 28 36 s
shoplot 33 36 s
shoplot 37 36 s
shoplot 33 43 s
shoplot 37 43 s
place Park | P | 45 37 14 11
park 45 37 s
gym 54 39 s
place Food Court | D | 67 36 13 10
mamak 67 36 s
hawker 73 36 s
mamak 69 42 s
place Dining Corner | Y | 82 38 12 10
finedine 82 38 s
spa 82 44 s
lounge 90 38 s
place Justice Quarter | j | 7 52 15 11
police 7 52 s
jail 12 52 s
court 16 52 s
prison 7 57 s
rehab 18 57 s
place Welfare Home | R | 24 52 13 9
welfare 24 53 s
flat 32 52 s
place School and Clinic 2 | Q | 42 52 16 9
school 42 53 s*
hospital 51 52 s
place Flats | F | 60 52 9 11
flat 60 52 s*
flat 60 58 s*
place College and Library | E | 70 52 13 10
kolej 70 52 s
library 77 52 s
hall 73 58 s
place Dining Corner 2 | Y | 84 53 11 10
lounge 84 53 s
finedine 89 53 s
spa 89 59 s
place Works | W | 7 70 14 9
construction 7 75 s
workshop 7 70 s
warehouse 15 70 s
place Wood | f | 23 67 14 11
forest 23 67 s
place Factory | I | 45 71 12 8
factory 45 71 s
place Campus | U | 61 70 13 9
university 61 70 s
place Park 2 | P | 78 67 14 11
gym 78 71 s
park 84 67 s
place Bungalow Hill | B | 138 4 13 10
bungalow 138 4 s
bungalow 145 5 s
bungalow 139 10 s
bungalow 146 10 s
place Hill | m | 156 3 14 11
hill 156 3 s
place Food Court 2 | D | 138 21 14 9
hawker 138 25 s
mamak 146 21 s
mamak 147 26 s
place Golf Club | Z | 157 18 14 11
golf 157 18 s
place Park 3 | P | 135 36 14 11
park 135 36 s
gym 144 38 s
place Shophouses 2 | S | 151 36 12 10
shoplot 151 36 s
shoplot 155 36 s
shoplot 159 36 s
shoplot 151 43 s
shoplot 155 43 s
shoplot 159 43 s
place Condos | C | 165 36 9 11
condo 165 36 s*
condo 165 40 s*
condo 165 44 s*
place Night Out 2 | V | 137 52 13 11
futsal 137 52 s
bowling 144 53 s
cinema 144 58 s
karaoke 137 59 s
place Worship Row | J | 153 51 19 10
masjid 153 51 s
tokong 161 51 s
kuil 161 57 s
gereja 167 54 s
place Lake 2 | k | 138 67 14 11
lake 138 67 s
place Hill 2 | m | 157 67 14 11
hill 157 67 s

# plots the town grows on, in the order they are built


# trees
palm 128.4 5.4
bush 113.4 6.4
bush 126.4 9.4
palm 110.4 11.4
palm 123.4 14.4
bush 108.4 15.4
bush 121.4 18.4
palm 105.4 20.4
palm 119.4 23.4
bush 103.4 24.4
bush 117.4 27.4
palm 101.4 29.4
bush 114.4 36.4
palm 114.4 41.4
bush 114.4 45.4
palm 115.4 50.4
bush 101.4 51.4
bush 117.4 54.4
palm 102.4 56.4
palm 119.4 59.4
bush 104.4 60.4
palm 124.4 68.4
bush 109.4 69.4
bush 125.4 72.4
palm 111.4 74.4
palm 128.4 77.4
bush 113.4 78.4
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
rain 130.5 2.5
rain 141.3 1.4
palm 145.4 1.4
rain 149.5 1.6
rain 161.3 1.4
palm 165.4 1.4
rain 169.5 1.6
rain 3.5 4.5
rain 63.5 4.5
palm 71.4 4.5
rain 79.3 4.3
rain 99.3 4.3
rain 103.5 4.5
palm 131.4 5.5
palm 151.4 4.5
palm 171.4 4.5
rain 1.5 7.5
rain 25.3 8.4
rain 65.3 7.3
rain 101.5 7.5
rain 105.3 7.3
palm 134.4 7.5
palm 153.4 7.5
palm 173.4 7.5
rain 3.3 10.4
rain 15.5 11.6
rain 36.5 10.6
rain 63.3 10.4
rain 96.5 10.6
palm 99.4 10.5
rain 103.3 10.4
rain 135.5 10.6
rain 175.5 10.6
rain 11.3 16.4
rain 100.5 16.6
palm 1.4 19.4
rain 9.3 19.4
rain 13.5 19.6
palm 61.4 19.4
palm 101.4 19.4
rain 129.3 19.4
rain 134.5 19.6
palm 141.4 19.4
rain 149.3 19.4
rain 153.5 19.6
rain 173.5 19.6
rain 35.3 22.4
palm 123.4 22.4
rain 135.3 22.4
palm 143.4 22.4
rain 152.5 22.6
rain 155.3 22.4
rain 172.5 22.6
rain 13.3 26.4
rain 85.5 25.6
palm 89.4 25.4
rain 93.3 25.4
rain 125.5 25.6
palm 129.4 25.4
rain 134.3 25.4
rain 153.3 25.4
rain 173.3 25.4
rain 1.5 37.5
rain 6.3 37.3
palm 13.4 37.4
rain 21.5 37.5
rain 25.3 37.3
rain 42.5 37.5
palm 54.4 37.4
rain 61.5 37.5
rain 121.5 37.5
rain 125.3 37.3
rain 15.5 40.5
rain 24.3 40.3
rain 35.5 41.5
palm 39.4 41.4
rain 43.3 40.3
palm 60.4 40.4
palm 119.4 40.4
rain 123.3 40.3
rain 155.5 41.5
palm 159.4 41.4
rain 163.3 40.3
palm 15.4 47.4
rain 32.3 47.3
palm 55.4 47.4
rain 59.5 46.5
palm 75.4 46.4
rain 79.5 46.5
rain 119.5 46.5
palm 1.4 49.4
palm 121.4 49.4
rain 129.3 49.3
palm 123.4 52.4
rain 135.3 52.3
rain 151.5 52.5
rain 171.5 52.5
rain 125.5 55.5
palm 129.4 55.4
rain 134.3 55.3
rain 173.3 55.3
rain 1.3 61.3
palm 25.4 61.4
rain 29.5 61.5
rain 41.3 61.3
palm 45.4 61.4
rain 49.5 61.5
rain 70.5 61.5
rain 81.3 61.3
rain 101.3 61.3
rain 122.3 61.3
palm 125.4 61.4
rain 129.5 61.5
palm 165.4 62.4
rain 169.5 61.5
rain 1.5 67.5
rain 6.3 67.3
palm 13.4 67.5
rain 21.5 67.5
rain 41.5 67.5
rain 45.3 67.3
palm 53.4 67.5
rain 61.5 67.5
rain 65.3 67.3
palm 73.4 67.5
rain 81.5 67.5
palm 93.4 67.5
rain 101.5 67.5
rain 105.3 67.3
palm 134.4 67.5
palm 153.4 67.5
palm 173.4 67.5
rain 43.3 70.3
palm 59.4 70.5
rain 75.5 70.5
palm 100.4 70.5
rain 103.3 70.3
rain 135.5 70.5
rain 155.5 70.5
rain 59.5 76.5
palm 75.4 76.5
rain 100.5 76.5
palm 135.4 76.5
palm 155.4 76.5
rain 172.3 76.3
palm 1.4 79.5
palm 101.4 79.5
rain 109.3 79.3
rain 129.3 80.3
palm 3.4 83.5
rain 11.5 83.5
rain 15.3 83.3
palm 23.4 83.5
rain 31.5 83.5
rain 35.3 83.3
palm 43.4 83.5
rain 51.5 83.5
rain 55.3 83.3
palm 63.4 83.5
rain 71.5 83.5
rain 75.3 83.3
palm 83.4 83.5
rain 91.5 83.5
rain 95.3 83.3
palm 103.4 82.5
rain 111.5 82.5
rain 115.3 83.3
rain 132.5 82.5
rain 135.3 82.3
palm 143.4 82.5
rain 151.5 82.5
rain 155.3 82.3
palm 163.4 82.5
rain 171.5 82.5
rain 175.3 82.3
`);
