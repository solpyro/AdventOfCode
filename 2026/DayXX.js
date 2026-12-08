const fs = require("node:fs");
const path = require("node:path");
const input = fs.readFileSync(path.join(__dirname, "DayXX.txt"), "utf8").replace(/\r\n/g, "\n").trimEnd();

function cookieFitsPattern(cookie, barcode) {
    for (let i = 0; i < barcode.length; i += cookie.length) {
        console.log(`Checking cookie against barcode segment starting at index ${i}, cookie is ${cookie.join("")}`);
        for(let j = 0; j < cookie.length && i + j < barcode.length; j++) {
            if(barcode[i + j] !== '?') {
                if (cookie[j] === '?'
                ) {
                    cookie[j] = barcode[i + j];
                } else if (barcode[i + j] !== cookie[j]) {
                    return false;
                }
            } 
        }
    }
    return true;
}

function calculateMinimumInstruction(barcode) {
    let knownValues = barcode.replace(/\?/g, "");
    let values = new Set(knownValues);

    console.log(`Evaluating barcode: ${barcode}`);

    // unknown -> return whatever
    if(knownValues.length === 0) {
        return "r";
    }

    // one colour -> return that colour
    if(values.size === 1) {
        return [...values][0];
    }
    
    //intact -> return as is
    if(values.size === barcode.length) {
        return barcode;
    }

    // from minimum possible size (count of unique values) to the length of the barcode -1
    for(let i = values.size; i <= barcode.length; i++) {
        let cookie = new Array(i).fill('?');
        console.log(`Trying cookie of size ${cookie.length}`);
        if(cookieFitsPattern(cookie, barcode)) {
            while(cookie.includes('?')) {
                cookie[cookie.indexOf('?')] = 'r';
            }
            console.log(`found cookie: ${cookie.join("")}`)
            return cookie.join("");
        }

        console.log(`cookie size ${cookie.length} did not fit: ${cookie.join("")}`)
    }

    // we should never get here
    throw new Error(`No valid barcode found for "${barcode}". Known values: ${knownValues}. Unique values: ${values.size}`);
}

function part1(input) {
    const barcodes = input.split("\n");
    let instructions = [];

    for (const barcode of barcodes) {
        instructions.push(calculateMinimumInstruction(barcode));
    }

    console.log(instructions);
    console.log(`Part 1: ${instructions.reduce((sum, val) => sum + val.length, 0)}`);
}

part1(
`rgbrgbrgbr
?rv
o??v???y
??bg?v??
??b?????
???`);

function part2(input) {
    const barcode = input.replace(/\n/g, "");

    const instruction = calculateMinimumInstruction(barcode);

    console.log(instruction);
    console.log(`Part 2: ${instruction.length}`);
}

part2(`rro??
?g
?g???
??r?????
??g?
??
yy?v?o
???v
b?g??
?y??v?or
????r?o
??
?????
?r??v?r`);

console.log("--- Answers ---");
part1(input);
part2(input);