const fs = require("node:fs");
const path = require("node:path");

function parseInput(input) {
    // split on empty lines, then split each line on newlines, then split each line on spaces
    return input.split("\n\n").map(section => section.split("\n").map(line => line.split("")));
}

function findShortestPath(map, startRow, startCol) {
    let queue = [[startRow, startCol, ""]];
    let visited = new Set();
    while (queue.length > 0) {
        let [row, col, path] = queue.shift();
        if (map[row][col] === "S") {
            return path;
        }
        visited.add(`${row},${col}`);
        // add neighbors to queue
        let directions = [[-1,0,"U"],[1,0,"D"],[0,-1,"L"],[0,1,"R"]];
        for (let [dr, dc, move] of directions) {
            let newRow = row + dr;
            let newCol = col + dc;
            if (newRow >= 0 && newRow < map.length && newCol >= 0 && newCol < map[0].length && 
                !visited.has(`${newRow},${newCol}`) && 
                map[newRow][newCol] !== "#") {
                queue.push([newRow, newCol, path + move]);
            }
        }
    }
    throw new Error("No path to any S found");
}
function getInstructions(map) {
    // find shortest possible path from each @ to each S, then return the instructions for each path
    let allPaths = ""
    for (let row = 0; row < map.length; row++) {
        for (let col = 0; col < map[row].length; col++) {
            if (map[row][col] === "@") {
                allPaths += findShortestPath(map, row, col);
            }
        }
    }
    return allPaths;
}

function part1(input) {
    let maps = parseInput(input);
    let multipliedInstructions = maps.reduce((acc, map) => acc * getInstructions(map).length, 1); 
    console.log(`Part 1: ${multipliedInstructions}`);
}

part1(`###################
#@#...#@....#@....#
#.#.#.#.###.#.#####
#...#.#.#.#.#.#...#
#.#####.#.#.#.#.#.#
#....S#...#S#...#S#
###################

#########################
#@..#.#@....#@..#.#@....#
#.###.#.#####.#.#.#####.#
#.....#.#...#.#.#.#.#...#
#####.#.#.###.###.#.#.###
#....S#....S#....S#....S#
#########################

#########################
#@..#...#@....#.#@......#
#.#.#.#.#.#####.#.#.#####
#.#...#.#.#.....#.#.....#
#.#######.#.###.#.#####.#
#...#...#.#...#.#.#...#.#
#.#.#.###.###.#.#.###.#.#
#.#....S#.....#S#...#..S#
#########################`)

function part2(input) {
}

console.log("--- Answers ---");
const input = fs.readFileSync(path.join(__dirname, "Day10.txt"), "utf8").replace(/\r\n/g, "\n").trimEnd();
part1(input);
// part2(input);