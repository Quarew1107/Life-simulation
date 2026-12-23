// Hand-designed map: Industrial town, kampung size (up to 60 founders). Drawn as rows of neighbourhoods in tools/map-plans.py and
// measured by tools/draw-maps.py: change the plan there and run it again, not this file. How to read it: js/data/town-maps.js.
//
// The idea: a town that works. The railway and the main road serve one long belt of factories and works in the south, on both
// banks. A green belt of woods, lakes and playing fields keeps it away from the homes: rows of terraces and workers' flats in the
// north-west, each with its food courts and shops, the old centre by the bridge, and a small hill of bungalows upwind in the
// north-east.
LES.TownMaps.add('industrial', 'kampung', `
size 168 85
river 4  0:96 21:101 42:105 64:101 85:107
centre 72 39

# streets: kind, h (east-west) or v (north-south), x, y, length, width
trunk h 0 31 168 4
street h 16 16 77 2
street h 3 49 90 2
street h 3 64 162 2
street h 3 80 90 2
street h 113 15 52 2
street h 113 48 52 2
street h 113 79 52 2
street v 16 16 19 2
street v 54 16 19 2
street v 35 49 17 2
main v 90 16 66 3
street v 3 31 51 2
street v 113 15 66 2
street v 163 15 66 2

# neighbourhoods: name | district letter | x y w h, then what stands in it
place Station Road | N | 0 23 14 8
rail 0 23 s 14x2
station 3 25 s
place Padi Fields | A | 8 4 14 11
padi 8 4 s 14x6
kampung 8 12 s
kampung 13 11 s
kampung 19 12 s
place Kampung | K | 25 3 14 10
kampung 25 4 s
kampung 30 3 s
kampung 36 4 s
kampung 26 10 s
kampung 31 9 s
kampung 36 10 s
place Shophouses | S | 46 3 12 10
shoplot 46 3 s
shoplot 50 3 s
shoplot 54 3 s
shoplot 46 10 s
shoplot 50 10 s
shoplot 54 10 s
place Taman | T | 60 5 13 10
terrace 60 5 s
terrace 61 9 s
terrace 60 13 s
place Food Court | D | 75 3 13 10
mamak 75 3 s
hawker 81 3 s
mamak 77 9 s
place Tech Corner | H | 22 20 13 10
techhub 22 20 s
shoplot 27 20 s
shoplot 31 20 s
shoplot 27 27 s
shoplot 31 27 s
place Offices | O | 38 19 13 11
office 38 19 s
bank 44 19 s
bursa 44 25 s
place Park | P | 59 19 14 11
park 59 19 s
gym 68 21 s
place Dining Corner | Y | 76 20 12 10
finedine 76 20 s
spa 76 26 s
lounge 84 20 s
place Park 2 | P | 7 37 14 11
gym 7 41 s
park 13 37 s
place Flats | F | 23 36 9 11
flat 23 36 s*
flat 23 42 s*
place Mall | M | 34 39 11 9
mall 34 39 s
shoplot 41 39 s
shoplot 41 45 s
place Shophouses 2 | S | 47 36 12 10
shoplot 47 36 s
shoplot 51 36 s
shoplot 55 36 s
shoplot 47 43 s
shoplot 51 43 s
shoplot 55 43 s
place School and Clinic | Q | 61 40 13 8
hospital 61 40 s
school 69 40 s
place College and Library | E | 76 36 13 10
kolej 76 36 s
library 83 36 s
hall 79 42 s
place Gateway Square | G | 7 55 13 8
depot 7 57 s
memorial 14 55 s
place Welfare Home | R | 21 52 13 9
welfare 21 53 s
flat 29 52 s
place Padang | g | 39 52 20 9
townhall 39 52 s
padang 48 52 s 11x9
place Wood | f | 61 52 14 11
forest 61 52 s
place Night Out | V | 76 52 13 11
cinema 76 52 s
karaoke 83 52 s
bowling 76 59 s
futsal 83 58 s
place Factory | I | 8 71 12 8
factory 8 71 s
place School and Clinic 2 | Q | 23 70 16 9
school 23 71 s*
hospital 32 70 s
place Factory 2 | I | 42 69 14 10
factory 43 70 s
place Factory 3 | I | 59 71 12 8
factory 59 71 s
place Lake | k | 74 68 14 11
lake 74 68 s
place Condos | C | 117 4 13 10
condo 117 4 s
condo 122 5 s
condo 127 4 s
place Hill | m | 132 3 14 11
hill 132 3 s
place Hill 2 | m | 148 3 14 11
hill 148 3 s
place Golf Club | Z | 122 19 14 11
golf 122 19 s
place Bungalow Hill | B | 143 18 13 10
bungalow 143 18 s
bungalow 150 19 s
bungalow 144 24 s
bungalow 151 24 s
place Worship Row | J | 121 37 19 10
masjid 121 37 s
tokong 129 37 s
kuil 129 43 s
gereja 135 40 s
place Campus | U | 145 36 13 9
university 145 36 s
place Lake 2 | k | 122 52 14 11
lake 122 52 s
place Justice Quarter | j | 142 51 15 11
police 142 51 s
jail 147 51 s
court 151 51 s
prison 142 56 s
rehab 153 56 s
place Works | W | 122 69 14 9
construction 122 74 s
workshop 122 69 s
warehouse 130 69 s
place Works 2 | W | 143 67 14 9
construction 143 67 s
workshop 151 72 s
warehouse 143 72 s

# plots the town grows on, in the order they are built


# trees
palm 103.4 5.4
bush 94.4 6.4
bush 104.4 9.4
palm 95.4 11.4
palm 106.4 14.4
bush 96.4 15.4
bush 107.4 18.4
palm 97.4 20.4
palm 108.4 23.4
bush 98.4 24.4
bush 109.4 27.4
palm 99.4 29.4
palm 101.4 38.4
bush 102.4 42.4
palm 101.4 47.4
palm 110.4 50.4
bush 100.4 51.4
bush 109.4 54.4
palm 99.4 56.4
palm 108.4 59.4
bush 98.4 60.4
palm 108.4 68.4
bush 98.4 69.4
bush 109.4 72.4
palm 100.4 74.4
bush 102.4 78.4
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
rain 43.5 4.5
palm 91.4 4.5
palm 111.4 4.5
rain 163.5 4.5
rain 1.5 7.5
rain 5.3 7.3
palm 33.4 7.5
rain 41.5 7.5
rain 45.3 7.3
palm 53.4 8.5
palm 73.4 7.5
palm 113.4 7.5
rain 165.3 7.3
rain 3.3 10.4
rain 23.3 10.4
palm 40.4 10.5
rain 43.3 10.4
palm 59.4 10.5
rain 75.5 10.6
rain 83.3 10.4
rain 115.5 10.6
rain 163.3 10.4
rain 11.3 16.4
rain 111.3 16.4
palm 1.4 19.4
rain 9.3 19.4
rain 13.5 19.6
rain 49.3 19.4
rain 69.3 19.4
rain 73.5 19.6
rain 94.5 19.6
rain 110.3 19.4
palm 141.4 19.4
palm 161.4 19.4
rain 36.3 22.4
rain 51.5 22.6
rain 95.3 23.4
rain 111.5 22.6
rain 116.3 22.4
rain 156.3 22.4
rain 13.3 26.4
palm 29.4 25.4
rain 33.3 25.4
rain 74.3 25.4
rain 94.3 26.4
rain 166.5 25.6
rain 1.5 37.5
rain 6.3 37.3
palm 33.4 37.4
rain 41.5 37.5
rain 45.3 37.3
rain 61.5 37.5
rain 65.3 37.3
palm 73.4 37.4
palm 94.4 37.4
rain 141.5 37.5
rain 161.5 37.5
rain 166.3 37.3
rain 55.5 41.5
palm 59.4 40.4
rain 95.5 40.5
palm 99.4 41.4
rain 116.5 40.5
palm 119.4 40.4
rain 143.3 40.3
palm 159.4 40.4
rain 59.5 47.5
palm 75.4 46.4
rain 79.5 47.5
palm 95.4 46.4
rain 111.3 46.3
palm 116.4 46.4
rain 119.5 46.5
palm 135.4 46.4
rain 139.5 46.5
palm 155.4 46.4
rain 159.5 46.5
palm 1.4 49.4
rain 94.5 49.5
rain 11.5 52.5
rain 15.3 52.3
rain 95.3 52.3
rain 116.3 52.3
rain 6.5 55.5
palm 9.4 55.4
rain 94.3 55.3
rain 166.5 55.5
rain 1.3 61.3
palm 6.4 62.4
rain 21.3 61.3
palm 25.4 61.4
rain 41.3 62.3
palm 45.4 61.4
rain 49.5 62.5
rain 109.5 62.5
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
rain 65.3 67.3
palm 94.4 67.5
rain 121.5 67.5
rain 125.3 67.3
palm 133.4 67.5
rain 141.5 67.5
rain 161.5 67.5
rain 166.3 67.3
palm 40.4 70.5
rain 56.5 70.5
rain 95.5 70.5
rain 116.5 70.5
palm 119.4 70.5
palm 139.4 70.5
palm 159.4 70.5
rain 40.5 76.5
palm 56.4 76.5
rain 72.3 76.3
palm 95.4 76.5
rain 99.5 77.5
rain 111.3 76.3
palm 116.4 76.5
rain 119.5 76.5
rain 139.5 76.5
rain 151.3 77.3
palm 156.4 77.5
rain 159.5 76.5
palm 1.4 79.5
rain 94.5 79.5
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
rain 95.3 82.3
palm 103.4 82.5
rain 115.3 82.3
palm 123.4 82.5
rain 131.5 82.5
rain 135.3 82.3
palm 143.4 82.5
rain 151.5 82.5
rain 155.3 82.3
palm 163.4 82.5
`);
