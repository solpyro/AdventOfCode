const fs = require("node:fs");
const path = require("node:path");
const input = fs.readFileSync(path.join(__dirname, "Day07.txt"), "utf8").replace(/\r\n/g, "\n").trimEnd();

function parseInput(input) {
    const lines = input.split("\n");
    let points = {};
    for (const line of lines) {
        if(line.includes(" is at ")) {
            const [name, coords] = line.split(" is at ");
            const [x, y] = coords.split(",").map(Number);
            points[name] = {"at": { x, y } };
        } else if(line.includes(" is between")) {
            const [name, rest] = line.split(" is between ");
            const [point1, point2] = rest.split(" and ");
            points[name] = {"between": [point1, point2] };
        } else {
            const [name, rest] = line.split(" is ");
            const [dx, dy, ref] = rest.match(/([+-]?\d+),([+-]?\d+) from (\w+)/).slice(1);
            points[name] = {"from": { ref, dx: Number(dx), dy: Number(dy) } };
        }
    }
    return points;
}

function resolvePositionsOf(points, target) {
    if(points[target] === undefined)
        throw new Error(`Point "${target}" is not defined`);

    if(points[target].at)
        return points[target].at;

    if(points[target].between) {
        const [point1, point2] = points[target].between;
        const pos1 = resolvePositionsOf(points, point1);
        const pos2 = resolvePositionsOf(points, point2);
        return {
            x: (pos1.x + pos2.x) / 2,
            y: (pos1.y + pos2.y) / 2
        };
    }
    if(points[target].from) {
        const { ref, dx, dy } = points[target].from;
        const pos = resolvePositionsOf(points, ref);
        return {
            x: pos.x + dx,
            y: pos.y + dy
        };
    }

    throw new Error(`Cannot resolve position of point "${target}"`);
}

function part1(input) {
    let points = parseInput(input);
    let pointPositions = resolvePositionsOf(points, "SHOVEL");

    console.log(`Part 1: ${pointPositions.x},${pointPositions.y}`);
}

part1(
`A is at 10606,13707
B is +17,-161 from A
C is -91,+60 from D
E is at 10379,13888
G is +0,-0 from H
SHOVEL is between F and C
F is at 9960,13817
D is between E and B`);

function part2(input) {
    let points = parseInput(input);
    
    // The point "X" is defined by "QTCBFF" which has no definition
    // Need to implement another way to infer the position of "X" based on other points
    let pointPositions = resolvePositionsOf(points, "X");

    console.log(`Part 2: ${pointPositions.x},${pointPositions.y}`);
}

console.log("--- Answers ---");
part1(input);
part2(input);