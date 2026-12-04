const fs = require("node:fs");
const path = require("node:path");
const input = fs.readFileSync(path.join(__dirname, "Day02.txt"), "utf8").replace(/\r\n/g, "\n").trimEnd();

function runProgram(input) {
    const waypoints = "roygbv";
    let pointer = 0;
    let count = 0;

    while(input.length > 0) {
        let index = waypoints.indexOf(input[0]);
        
        let dist = index - pointer;
        if (dist <= 0) dist = (waypoints.length - pointer) + index;

        count += dist;
        pointer = index;

        input = input.slice(1)
    }
    return count;
}

function reorderProgram(input) {
    const waypoints = "roygbv";
    let program = "";
    let pointer = 0;

    let waypointFreqs = {};
    for (let i = 0; i < input.length; i++) {
        if (!waypointFreqs[input[i]]) waypointFreqs[input[i]] = 0;
        waypointFreqs[input[i]]++;
    }

    while(program.length < input.length) {
        let nextLetter = getNextLetter(pointer, waypoints, waypointFreqs);
        program += nextLetter;
        pointer = waypoints.indexOf(nextLetter);
    }

    return program;
}

function getNextLetter(pointer, waypoints, waypointFreqs) {
    for (let i = 0; i < waypoints.length; i++) {
        let nextBestPointer = pointer-i;
        if(nextBestPointer < 0) nextBestPointer += waypoints.length;
        let nextBest = waypoints[nextBestPointer];

        if(waypointFreqs[nextBest] > 0) {
            waypointFreqs[nextBest]--;
            return nextBest;
        }
    }
}

function part1(input) {
    let count = runProgram(input);
    console.log(`Part 1: ${count}`);
}

part1("obbvb");     // 16
part1("roygbv");    // 11
part1("vbgyor");    // 30
part1("vvvvvv");    // 35

function part2(input) {
    let program = reorderProgram(input);
    let count = runProgram(program);
    console.log(`Part 2: ${count} <= ${program}`);
}

part2("rybryb");            //  32, rrbbyy
part2("vrvbvg");            //  33, rvvvbg
part2("groovyyoyo");        //  55, rvgyyyoooo
part2("roygbvroygbvroygbv");// 103, rrrvvvbbbgggyyyooo

console.log("--- Answers ---");
part1(input);
part2(input);