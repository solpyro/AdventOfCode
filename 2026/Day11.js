const fs = require("node:fs");
const path = require("node:path");
const test = fs.readFileSync(path.join(__dirname, "Day11.test"), "utf8").replace(/\r\n/g, "\n").trimEnd();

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

let example = part1(test, 2026)
console.log(`Part 1: ${example} = 3545`);

function undoOperation(acc, operation) {
    // think about how to handle the condition when undoing the operation
    let newAcc = [];
    for(let a of acc) {
        switch(operation.operation) {
            case "+":
                newAcc.push(a - operation.value);
                break;
            case "-":
                newAcc.push(operation.value - a);
                break;
            default:
                throw new Error(`Unknown operation: ${operation.operation}`);
        }
    }
    return newAcc;
}

function part2(input, target) {
    let operations = parseInput(input);
    let acc = [target];
    // run the programme backwards, inverting each operation, starting from the target value, and find the initial value of acc that would lead to the target value after executing all operations.
    acc = operations.reverse().reduce((acc, operation) => undoOperation(acc, operation), acc);
    return acc;
}

let testResult = part2(test, 2026);
console.log(`Part 2: ${testResult.length} -> ${testResult.join(", ")}`);

console.log("--- Answers ---");
const input = fs.readFileSync(path.join(__dirname, "Day11.txt"), "utf8").replace(/\r\n/g, "\n").trimEnd();
console.log(`Part 1: ${part1(input, 2026)}`);
let result = part2(input, 2026);
console.log(`Part 2: ${result.length} -> ${result.join(", ")}`);