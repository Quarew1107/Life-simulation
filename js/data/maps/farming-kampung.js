// Hand-designed map: Farming town, kampung size (up to 60 founders). Drawn as rows of neighbourhoods in tools/map-plans.py and
// measured by tools/draw-maps.py: change the plan there and run it again, not this file. How to read it: js/data/town-maps.js.
//
// The idea: a market town among its fields. Padi and kampung houses lie all around, up and down the small river, with woods
// and hills at the edges and lakes for the water. The town itself is close together where the station road meets the bridge: the
// padang, two or three streets of shophouses, the food courts and the school, with a few terraces and flats behind. The rice mills
// and works stand beside the railway in the west.
LES.TownMaps.add('farming', 'kampung', `
size 168 85
river 4  0:72 15:80 31:87 47:83 64:77 85:90
centre 77 42

# streets: kind, h (east-west) or v (north-south), x, y, length, width
trunk h 0 31 168 4
street h 16 16 53 2
street h 3 49 66 2
street h 3 64 162 2
street h 3 80 66 2
street h 96 15 69 2
street h 96 48 69 2
street h 96 79 69 2
street v 16 16 19 2
street v 32 31 20 2
main v 66 16 66 3
street v 3 31 51 2
street v 128 15 20 2
street v 130 48 18 2
street v 96 15 66 2
street v 163 15 66 2

# neighbourhoods: name | district letter | x y w h, then what stands in it
place Station Road | N | 0 23 14 8
rail 0 23 s 14x2
station 3 25 s
place Hill | m | 10 4 14 11
hill 10 4 s
place Padi Fields | A | 29 3 14 11
padi 29 3 s 14x6
kampung 29 11 s
kampung 34 10 s
kampung 40 11 s
place Kampung | K | 48 5 14 10
kampung 48 6 s
kampung 53 5 s
kampung 59 6 s
kampung 49 12 s
kampung 54 11 s
kampung 59 12 s
place Wood | f | 20 19 14 11
forest 20 19 s
place Taman | T | 36 19 13 10
terrace 36 19 s
terrace 37 23 s
terrace 36 27 s
place Lake | k | 51 19 14 11
lake 51 19 s
place Gateway Square | G | 6 40 13 8
depot 6 42 s
memorial 13 40 s
place Mall | M | 20 39 11 9
mall 20 39 s
shoplot 27 39 s
shoplot 27 45 s
place Padang | g | 35 39 20 9
townhall 35 39 s
padang 44 39 s 11x9
place Flats | F | 56 37 9 11
flat 56 37 s*
flat 56 43 s*
place Factory | I | 7 55 12 8
factory 7 55 s
place Park | P | 21 52 14 11
park 21 52 s
gym 30 54 s
place Welfare Home | R | 37 54 13 9
welfare 37 55 s
flat 45 54 s
place Shophouses | S | 52 52 12 10
shoplot 52 52 s
shoplot 56 52 s
shoplot 60 52 s
shoplot 52 59 s
shoplot 56 59 s
shoplot 60 59 s
place Works | W | 10 70 14 9
construction 10 75 s
workshop 10 70 s
warehouse 18 70 s
place School and Clinic | Q | 29 71 13 8
hospital 29 71 s
school 37 71 s
place Justice Quarter | j | 47 68 15 11
police 47 68 s
jail 52 68 s
court 56 68 s
prison 47 73 s
rehab 58 73 s
place Bungalow Hill | B | 100 4 13 10
bungalow 100 4 s
bungalow 107 5 s
bungalow 101 10 s
bungalow 108 10 s
place Kampung 2 | K | 114 3 13 11
kampung 114 3 s
kampung 119 3 s
kampung 124 4 s
kampung 114 10 e
kampung 119 11 s
kampung 124 10 s
place Golf Club | Z | 132 3 14 11
golf 132 3 s
place Hill 2 | m | 148 3 14 11
hill 148 3 s
place Tech Corner | H | 100 20 13 10
techhub 100 20 s
shoplot 105 20 s
shoplot 109 20 s
shoplot 105 27 s
shoplot 109 27 s
place Offices | O | 114 18 13 11
office 114 18 s
bank 120 18 s
bursa 120 24 s
place College and Library | E | 133 18 13 10
kolej 133 18 s
library 140 18 s
hall 136 24 s
place Condos | C | 148 20 13 10
condo 148 20 s
condo 153 21 s
condo 158 20 s
place Park 2 | P | 102 36 14 11
gym 102 40 s
park 108 36 s
place School and Clinic 2 | Q | 120 36 16 9
school 120 37 s*
hospital 129 36 s
place Worship Row | J | 140 37 19 10
masjid 140 37 s
tokong 148 37 s
kuil 148 43 s
gereja 154 40 s
place Shophouses 2 | S | 100 53 16 10
shoplot 100 60 s
shoplot 104 60 s
shoplot 108 60 s
shoplot 112 60 s
shoplot 102 54 s
shoplot 109 54 s
place Dining Corner | Y | 117 51 12 10
finedine 117 51 s
spa 117 57 s
lounge 125 51 s
place Food Court | D | 134 51 13 10
mamak 134 51 s
hawker 140 51 s
mamak 136 57 s
place Night Out | V | 149 52 13 11
cinema 149 52 s
karaoke 156 52 s
bowling 149 59 s
futsal 156 58 s
place Lake 2 | k | 111 67 14 11
lake 111 67 s
place Campus | U | 138 67 13 9
university 138 67 s

# plots the town grows on, in the order they are built


# trees
palm 81.4 5.4
bush 71.4 6.4
bush 83.4 9.4
palm 74.4 11.4
palm 86.4 14.4
bush 77.4 15.4
bush 88.4 18.4
palm 79.4 20.4
palm 91.4 23.4
bush 81.4 24.4
bush 93.4 27.4
palm 83.4 29.4
bush 93.4 36.4
palm 83.4 38.4
palm 92.4 41.4
bush 81.4 42.4
bush 90.4 45.4
palm 80.4 47.4
palm 88.4 50.4
bush 78.4 51.4
bush 86.4 54.4
palm 75.4 56.4
palm 84.4 59.4
bush 74.4 60.4
palm 85.4 68.4
bush 76.4 69.4
bush 88.4 72.4
palm 79.4 74.4
palm 92.4 77.4
bush 82.4 78.4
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
rain 3.5 4.5
rain 44.5 4.5
palm 51.4 4.5
rain 59.3 4.3
rain 63.5 4.5
rain 84.5 4.5
palm 91.4 4.5
rain 163.5 4.5
rain 1.5 7.5
rain 5.3 7.3
rain 25.3 7.3
rain 45.3 7.3
rain 65.3 7.3
rain 86.3 7.3
palm 93.4 7.5
palm 113.4 8.5
rain 122.5 7.5
rain 165.3 7.3
rain 3.3 10.4
rain 44.3 10.4
rain 63.3 10.4
rain 95.5 10.6
palm 99.4 10.5
rain 163.3 10.4
rain 11.3 16.4
rain 71.3 16.4
rain 91.3 16.4
palm 1.4 19.4
rain 9.3 19.4
rain 13.5 19.6
rain 49.3 19.4
rain 70.3 19.4
rain 73.5 19.6
rain 93.5 19.6
rain 153.5 19.6
rain 35.3 22.4
rain 71.5 22.6
rain 75.3 22.4
rain 131.5 22.6
rain 13.3 26.4
palm 49.4 26.4
palm 70.4 25.4
rain 73.3 25.4
rain 105.5 25.6
palm 109.4 25.4
rain 133.3 25.4
rain 145.5 25.6
rain 166.5 25.6
rain 1.5 37.5
rain 6.3 37.3
palm 13.4 37.4
rain 21.5 37.5
rain 25.3 37.3
rain 41.5 37.5
rain 45.3 37.3
palm 53.4 37.4
palm 73.4 37.4
rain 101.5 37.5
rain 105.3 37.3
palm 154.4 37.4
rain 161.5 37.5
rain 166.3 37.3
rain 75.5 40.5
palm 99.4 40.4
palm 160.4 40.4
rain 11.3 47.3
rain 71.3 46.3
palm 75.4 46.4
rain 99.5 46.5
rain 119.5 46.5
rain 131.3 46.3
palm 135.4 46.4
palm 155.4 46.4
rain 159.5 46.5
palm 1.4 49.4
rain 70.3 49.3
rain 73.5 49.5
rain 93.5 49.5
rain 11.5 52.5
rain 15.3 52.3
rain 31.5 52.5
rain 35.3 52.3
palm 43.4 52.4
rain 71.5 52.5
rain 75.3 52.3
rain 91.5 52.5
palm 103.4 52.4
rain 111.5 52.5
rain 115.3 52.3
palm 70.4 55.4
palm 89.4 55.4
rain 93.3 55.3
rain 114.3 55.3
rain 133.3 56.3
rain 166.5 55.5
rain 1.3 61.3
rain 30.5 62.5
rain 41.3 61.3
rain 70.5 61.5
palm 85.4 62.4
rain 89.5 61.5
rain 122.3 62.3
rain 142.3 61.3
palm 145.4 61.4
palm 166.4 61.4
rain 1.5 67.5
rain 6.3 67.3
palm 13.4 67.5
rain 21.5 67.5
rain 25.3 67.3
palm 33.4 67.5
rain 41.5 67.5
rain 45.3 67.3
palm 73.4 67.5
palm 93.4 67.5
rain 101.5 67.5
rain 105.3 67.3
rain 126.3 67.3
palm 133.4 67.5
palm 153.4 67.5
rain 161.5 67.5
rain 166.3 67.3
rain 43.3 70.3
rain 63.3 70.3
palm 99.4 70.5
rain 103.3 70.3
rain 135.5 70.5
rain 155.5 70.5
palm 159.4 70.5
rain 71.3 76.3
palm 75.4 76.5
rain 79.5 77.5
rain 99.5 76.5
rain 131.3 76.3
palm 135.4 76.5
rain 139.5 77.5
rain 152.3 76.3
palm 155.4 76.5
rain 159.5 76.5
palm 1.4 79.5
rain 70.3 79.3
rain 73.5 79.5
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
rain 71.5 82.5
rain 75.3 82.3
palm 83.4 82.5
rain 96.3 82.3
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
