# HKGalaxyGenerator

Generate Hollow Knight bingo boards for the Galaxy gamemode without having to reroll on BingoSync for valid boards.

**[Try it here](https://teppi-txt.github.io/HKGalaxyGenerator/)**

## What is Galaxy?

Galaxy is a popular casual bingo gamemode in the Hollow Knight community played by 4 players. Each player is assigned a line of 6 squares and must complete them **in order** going inwards, without marking the center square or other players' goals.

BingoSync, the main bingo board hosting site, doesn't support generation of valid galaxy boards so players have to reroll boards until a valid board is found. This web app generates Galaxy boards with dependencies in mind.

## Example board with player lines highlighted

<p align="center">
  <img
    width="714"
    height="667"
    alt="Example Galaxy Board"
    src="https://github.com/user-attachments/assets/ac7cd0fb-2e4f-4222-98ad-f3ad6b5fb479"
  />
</p>

## Features

Boards can be generated using a custom seed and a variety of configurable generation settings, including:

- Increased weighting for major abilities
- Forcing resource limitations (geo, tolls, etc.)
- Customizable center square
- Adjustable logic presets for skips and limitations
  - See: [Skip List](skip_list.md)

See the list below for a more detailed explanation:

| Setting | Effect |
|---|---|
| Seed | Reproduces a board when used with the same settings and version |
| Center square | Choose between a random or specific center goal |
| Major abilities | Makes major ability goals more likely |
| Geo / toll / grub limit | Guarantees that the board will have the corresponding resource goal |
| Multiple saves | Allows goal combinations that need more than one save file |
| Darkrooms | Drops the Lumafly Lantern requirement for all eligible goals that require a dark room|
| Hard / extreme skips | Allows dependencies that rely on harder skips ([skip list](skip_list.md)) |

## Running locally

```bash
git clone https://github.com/Teppi-txt/HKGalaxyGenerator
cd HKGalaxyGenerator
cd gh-pages
npm run start
```

## Contributing

If you've found an impossible board any would like to improve the development of the generator, feel free to open an issue with the seed, settings, and version shown at the bottom of the page!
