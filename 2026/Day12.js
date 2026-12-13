const fs = require("node:fs");
const path = require("node:path");
const { parse } = require("node:path/posix");
const input = fs.readFileSync(path.join(__dirname, "Day12.txt"), "utf8").replace(/\r\n/g, "\n").trimEnd();

function parseInput(input) {
    // create a dictionary of room names, and their recursive & mundane maps
}
function recursiveExpansion(schematic) {
    // expand the schematic into a recursive map
}
function mundaneExpansion(schematic) {
    // expand the schematic into a mundane map
}

function part1(input, recusiveExpansions) {
    let rooms = parseInput(input);
    let schematic = rooms["T"].recursive;
    for(let i=0; i<recusiveExpansions;i++) {
        schematic = recursiveExpansion(schematic);
    }
    let mundaneMap = mundaneExpansion(schematic);
    //pathfinder to find the shortest parth from left to right
    //note try _all_ entry points
}

function part2(input) {
}

console.log("--- Answers ---");
part1(input);
part2(input);