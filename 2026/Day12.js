const fs = require("node:fs");
const path = require("node:path");
const { parse } = require("node:path/posix");
const testInput = fs.readFileSync(path.join(__dirname, "Day12.test"), "utf8").replace(/\r\n/g, "\n").trimEnd();

function parseInput(input) {
    // create a dictionary of room names, and their recursive & mundane maps
    let schematic = input.split("\n\n\n")
                         .map(section => section.split("\n\n"))
                         .reduce((acc, definition) => {
                             let [name, recursive, mundane] = definition;
                             acc[name[6]] = {
                                 recursive: recursive.split("\n"),
                                 mundane: mundane.split("\n")
                             };
                             return acc;
                         }, {});
    schematic.dimension = schematic["T"].recursive.length;
    return schematic;
}

function expansion(deployment, schematic, isRecursive) {
    let newDimension = schematic.dimension * deployment.length;
    // create a new deployment map based on the expansion type
    let newDeployment = new Array(newDimension).fill("");
    for (let i = 0; i < deployment.length; i++) {
        for (let j = 0; j < deployment[i].length; j++) {
            for(let k = 0; k < schematic.dimension; k++) {
                newDeployment[i * schematic.dimension + k] += isRecursive ? schematic[deployment[i][j]].recursive[k] : schematic[deployment[i][j]].mundane[k];
            }
        }
    }
    return newDeployment;
}
function recursiveExpansion(deployment, schematic) {
    // expand the schematic into a recursive map
    return expansion(deployment, schematic, true);
}
function mundaneExpansion(deployment, schematic) {
    // expand the schematic into a mundane map
    return expansion(deployment, schematic, false);
}

function exploreFrom(map, startRow, startCol) {
    let visited = Array.from({length: map.length}, () => Array(map[0].length).fill(false));
    let stack = [[startRow, startCol, 0]];
    let shortest = Infinity;
    while(stack.length > 0) {
        let [row, col, dist] = stack.pop();
        if(row < 0 || row >= map.length || col < 0 || col >= map[0].length) continue;
        if(map[row][col] === "#" || visited[row][col]) continue;
        if(col === map[0].length - 1) {
            shortest = Math.min(shortest, dist);
            continue;
        }
        visited[row][col] = true;
        stack.push([row-1, col, dist+1]);
        stack.push([row+1, col, dist+1]);
        stack.push([row, col-1, dist+1]);
        stack.push([row, col+1, dist+1]);
    }
    return shortest;
}

function shortestPath(map) {
    // Implement an orthogonal path finding algorithm to 
    // find the shortest path from _any_ left '.' to right
    // Branching is handled by exploring all possible orthogonal moves from each position
    // For now, return a placeholder value
    let shortestPath = Infinity;

    for (let i = 0; i < map.length; i++) {
        if(map[i][0] === ".") {
            shortestPath = Math.min(shortestPath, exploreFrom(map, i, 0));
        }
    }

    return shortestPath === Infinity ? -1 : shortestPath;
}

function part1(input, recursiveExpansions) {
    let schematic = parseInput(input);
    let deployment = schematic["T"].recursive;
    for(let i=0; i<recursiveExpansions;i++) {
        deployment = recursiveExpansion(deployment, schematic);
    }
    let mundaneMap = mundaneExpansion(deployment, schematic);
    return shortestPath(mundaneMap);
}

console.log("Test 1:",part1(testInput, 0), 40);
console.log("Test 2:",part1(testInput, 8), 19472200);

// function part2(input) {
// }

// console.log("--- Answers ---");
// const input = fs.readFileSync(path.join(__dirname, "Day12.txt"), "utf8").replace(/\r\n/g, "\n").trimEnd();
// console.log("Part 1:", part1(input, 8));
// part2(input);