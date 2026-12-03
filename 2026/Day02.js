const example1 = "obbvb";   // 16
const example2 = "roygbv";  // 11
const example3 = "vbgyor";  // 30
const example4 = "vvvvvv";  // 35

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

function part1(input) {
    let count = runProgram(input);
    console.log(`Part 1: ${count}`);
}

part1(example1);
part1(example2);
part1(example3);
part1(example4);