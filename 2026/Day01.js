const fs = require("node:fs");
const path = require("node:path");
const input = fs.readFileSync(path.join(__dirname, "Day01.txt"), "utf8").replace(/\r\n/g, "\n").trimEnd();

function parse(input) {
    return input.split("\n").reduce((acc, val) => acc.set(val, (acc.get(val) || 0) + 1), new Map());
}

function part1(input) {
    const map = parse(input)
    var sorted_HighLow = [...map.entries()].sort((a,b) => b[1] - a[1]);
    
    console.log(`Part 1: ${sorted_HighLow[0][0]*sorted_HighLow[1][0]*sorted_HighLow[2][0]}`);
}


var example = 
`57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`;

part1(example);

function part2(input) {
    const map = parse(input)
    var sorted_LowHigh = [...map.entries()].sort((a,b) => a[1] - b[1]);
    
    console.log(`Part 2: ${sorted_LowHigh[0][0]*sorted_LowHigh[1][0]*sorted_LowHigh[2][0]}`);
}

part2(example);

console.log("--- Answers ---");
part1(input);
part2(input);