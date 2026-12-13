const fs = require("node:fs");
const path = require("node:path");
const input = fs.readFileSync(path.join(__dirname, "Day10.txt"), "utf8").replace(/\r\n/g, "\n").trimEnd();

function parseInput(input) {
    // split on empty lines, then split each line on newlines, then split each line on spaces
    return input.split("\n\n").map(section => section.split("\n").map(line => line.split(" ")));
}

function getInstructions(map) {
    // find shortest possible path from each @ to each S, then return the instructions for each path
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
part1(input);
part2(input);