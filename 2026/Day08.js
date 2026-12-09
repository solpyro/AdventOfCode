const fs = require("node:fs");
const path = require("node:path");
const input = fs.readFileSync(path.join(__dirname, "Day08.txt"), "utf8").replace(/\r\n/g, "\n").trimEnd();

function parseInput(input) {
    const lines = input.split("\n");
    let data = {};
    for (const line of lines) {
        if(line.startsWith("Seed: ")) {
            data.seed = line.slice(6);
        } else if(line.startsWith("Password start: ")) {
            data.start = Number(line.slice(16));
        } else if(line.startsWith("Password length: ")) {
            data.length = Number(line.slice(17));
        }
    }
    return data;
}

function reverseString(str) {
    return str.split("").reverse().join("");
}

function extendSeed(seed, length) {
    let result = seed;
    let i = 0;
    while(result.length < length) {
        i++;
        result += reverseString(result.substring(i-1, i+i-1));
    }
    return result.slice(0, length);
}

function generatePassword({ seed, start, length }) {
    let streamLength = start + length;
    let stream = extendSeed(seed, streamLength);
    return stream.slice(start-1, start-1 + length);
}

function part1(input) {
    const parameters = parseInput(input);
    const password = generatePassword(parameters);
    console.log(`Part 1: ${password}`);
}

part1(
`Seed: abcde
Password start: 60
Password length: 8`);

function part2(input) {
    const parameters = parseInput(input);
    parameters.start += 100000000000000; // Adjust start for part 2
    // For part 2, the password start is significantly increased, extending the seed is not feasable.
    const password = generatePassword(parameters);
    console.log(`Part 2: ${password}`);
}

part2(
`Seed: abcde
Password start: 60
Password length: 8`);

// console.log("--- Answers ---");
// part1(input);
// part2(input);