const fs = require("node:fs");
const path = require("node:path");
const input = fs.readFileSync(path.join(__dirname, "Day05.txt"), "utf8").replace(/\r\n/g, "\n").trimEnd();

function parseInput(input) {
    return input.split(" ").map(button => button.replace(/[\[\]]/g, ""));
}

function pressButton(currentValue, button) {
    if(button === "bksp") {
        return Math.floor(currentValue / 10); 
    } else if(button === "oct") {
        return parseInt(currentValue.toString(8));
    } else if(button.startsWith("*")) {
        let multiplier = parseInt(button.substring(1));
        return currentValue * multiplier;
    } else if(button.startsWith("/")) {
        let divisor = parseInt(button.substring(1));
        return Math.floor(currentValue / divisor);
    } else if(button.includes("->")) {
        let [from, to] = button.split("->").map(Number);
        return parseInt(currentValue.toString().replace(new RegExp(from, "g"), to));
    } else {
        return parseInt(currentValue.toString()+button);
    }
}

function pressThreeButtons(button1, button2, button3) {
    let result = 0;
    result = pressButton(result, button1);
    result = pressButton(result, button2);
    result = pressButton(result, button3);
    return result;
}

function part1(input) {
    let buttons = parseInput(input);

    let numbers = [];
    for(let i = 0; i < buttons.length; i++) {
        for(let j = 0; j < buttons.length; j++) {
            for(let k = 0; k < buttons.length; k++) {
                numbers.push(pressThreeButtons(buttons[i], buttons[j], buttons[k]));
            }
        }
    }
    let uniqueNumbers = [...new Set(numbers)];

    console.log(`Possible numbers: ${uniqueNumbers.join(", ")}`);
    console.log(`Part 1: ${uniqueNumbers.reduce((a, b) => a + b, 0)}`);
}

part1(`[9] [*9] [/2] [1->9] [oct] [bksp]`);

function pressAllTheButtons(buttons, currentValue, index, numbers) {
    for(let button of buttons) {
        let newValue = pressButton(currentValue, button);
        
        if(newValue.toString().length > 5) {
            continue;
        }
        
        if(!numbers.has(newValue)) {
            numbers.add(newValue);
            pressAllTheButtons(buttons, newValue, index + 1, numbers);
        }
    }
}

function part2(input) {
    let buttons = parseInput(input);

    let numbers = new Set([0]);
    pressAllTheButtons(buttons, 0, 0, numbers);

    console.log(`Possible numbers: ${[...numbers].join(", ")}`);
    console.log(`Part 2: ${[...numbers].reduce((a, b) => a + b, 0)}`);
}

part2(`[9] [*9] [/2] [1->9] [oct] [bksp]`);

// console.log("--- Answers ---");
// part1(input);
// part2(input);