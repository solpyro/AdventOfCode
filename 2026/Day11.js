const fs = require("node:fs");
const path = require("node:path");

function tokenize(line) {
    let tokens = line.split(" ");

    let hasCondition = tokens.length > 5;

    return {
        operation: tokens[3],
        value: tokens[3] === "+" ? parseInt(tokens[4]) : parseInt(tokens[2]),
        condition: hasCondition,
        conditionOperator: tokens.length > 5 ? tokens[7] : null,
        conditionValue: hasCondition ? parseInt(tokens[8]) : null,
    }
}

function parseInput(input) {
    return input.split("\n").map(line => tokenize(line));
}

function executeOperation(acc, operation) {
    if(operation.condition) {
        switch(operation.conditionOperator) {
            case "<":
                if(acc >= operation.conditionValue) return acc;
                break;
            case ">":
                if(acc <= operation.conditionValue) return acc;
                break;
            default:
                throw new Error(`Unknown condition operator: ${operation.conditionOperator}`);
        }
    }

    switch(operation.operation) {
        case "+":
            acc += operation.value;
            break;
        case "-":
            acc = operation.value - acc;
            break;
        default:
            throw new Error(`Unknown operation: ${operation.operation}`);
    }

    return acc;
}

function part1(input, target) {
    let operations = parseInput(input);
    let acc = target;
    return operations.reduce((acc, operation) => executeOperation(acc, operation), acc);
}

let example = part1(`acc = acc + 48 if acc < 460
acc = 1538 - acc
acc = 2109 - acc if acc > 1055
acc = acc + 513
acc = acc + -8 if acc > 1554
acc = 3937 - acc
acc = 4773 - acc if acc > 2385
acc = acc + 1 if acc > 2380
acc = 4765 - acc if acc < 2382
acc = acc + -1 if acc < 2384
acc = 4769 - acc if acc < 2385
acc = acc + -359`, 2026)
console.log(`Part 1: ${example} = 3545`);

function part2(input) {
    // run the programme backwards, inverting each operation, starting from the target value, and find the initial value of acc that would lead to the target value after executing all operations.
    // note that the conditional should be applied and checked if it _would_ have been applied the other way
}

console.log("--- Answers ---");
const input = fs.readFileSync(path.join(__dirname, "Day11.txt"), "utf8").replace(/\r\n/g, "\n").trimEnd();
console.log(`Part 1: ${part1(input, 2026)}`);
// console.log(`Part 2: ${part2(input, 2026)}`);