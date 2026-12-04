const fs = require("node:fs");
const path = require("node:path");
const input = fs.readFileSync(path.join(__dirname, "Day03.txt"), "utf8").replace(/\r\n/g, "\n").trimEnd();

const tree = "#";
const ground = ".";

function parseInput(input) {
    return input.split("\n").map(line => line.split(""));
}
function squaresStartingAt(i, j, map) {
    let count = 0
    for (let y = 1; i+y < map.length && j+y < map[i].length; y++) {
        if(map[i+y][j] === tree && map[i][j+y] === tree && map[i+y][j+y] === tree) {
            count++;
        }
    }
    return count;
}
function rotatingSquaresStartingAt(i, j, map) {
    let count = 0;
    for (let di = 0; i + di < map.length; di++) {
        for (let dj = 1; j + dj < map[i].length; dj++) {
            if(inBounds(i, j, di, dj, map) 
            && (map[i][j] === tree &&
                map[i + di][j + dj] === tree &&
                map[i + di + dj][j + dj - di] === tree &&
                map[i + dj][j - di] === tree)) {
                count++;
            }
        }
    }
    return count;
}
function inBounds(i, j, di, dj, map) {
    return i >= 0 
        && j >= 0 
        && i + di < map.length 
        && j + dj < map[i].length 
        && i + di + dj < map.length 
        && j + dj - di >= 0 
        && j + dj - di < map[i + di + dj].length 
        && i + dj < map.length 
        && j - di >= 0 
        && j - di < map[i + dj].length;
}
function countSquares(map, squareFinder) {
    let count = 0;
    for (let i = 0; i < map.length - 1; i++) {
        for (let j = 0; j < map[i].length - 1; j++) {
            if (map[i][j] === tree) {
                count += squareFinder(i, j, map);
            }
        }
    }
    return count;
}

function part1(input) {
    const map = parseInput(input);
    const count = countSquares(map, squaresStartingAt);
    console.log(`Part 1: ${count} squares`);
}

const example_oneSquare = [
`#...#
.....
.....
.....
#...#`,
`.#..#
.....
.....
.#..#
.....`,
`.....
.....
.##..
.##..
.....`,
`#.###
.##.#
##.##
.#.#.
.##.#`
];  
for (const example of example_oneSquare) {
    part1(example);
}
const example_twoSquare = [
`#..#
.##.
.##.
#..#`,

`#...#
.....
..#.#
.....
#.#.#`,

`#...#..
.......
..#...#
.......
#...#..
.......
..#...#`,

`.##..
.##.#
.....
#.##.
..##.`
];
for (const example of example_twoSquare) {
    part1(example);
}
part1( // 5 squares
`#.#.#
.....
#.#.#
.....
#.#.#`
);
part1( // 30 squares
`#####
#####
#####
#####
#####`
);

function part2(input) {
    const map = parseInput(input);
    const count = countSquares(map, rotatingSquaresStartingAt);
    console.log(`Part 2: ${count} squares`);
}

const example_oneSquareRotated = [
`#...#
.....
.....
.....
#...#`,
`.#...
....#
.....
#....
...#.`,
`..#..
.....
#...#
.....
..#..`,
`....#..
.......
#......
.......
......#
.......
..#....`
];
for (const example of example_oneSquareRotated) {
    part2(example);
}
const example_sixSquareRotated = [
`#..#..#
.......
.......
#..#..#
.......
.......
#..#..#`,
`..#....
....#..
.#....#
...#...
#....#.
..#....
....#..`
];
for (const example of example_sixSquareRotated) {
    part2(example);
}
part2( // 5 squares
`#.###
.##.#
##.##
.#.#.
.##.#`
);
part2( // 196 squares
`#######
#######
#######
#######
#######
#######
#######`
);

console.log("--- Answers ---");
part1(input);
part2(input);