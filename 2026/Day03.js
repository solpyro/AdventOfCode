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
function countSquares(map) {
    let count = 0;
    for (let i = 0; i < map.length - 1; i++) {
        for (let j = 0; j < map[i].length - 1; j++) {
            if (map[i][j] === tree) {
                count += squaresStartingAt(i, j, map);
            }
        }
    }
    return count;
}

function part1(input) {
    const map = parseInput(input);
    const count = countSquares(map);
    console.log(`Part1: ${count} squares`);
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
for (const example of example_oneSquare) {
    part1(example);
}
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
#####`);

