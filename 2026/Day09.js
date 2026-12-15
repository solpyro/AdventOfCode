const fs = require("node:fs");
const path = require("node:path");

function parseInput(input) {
    return input.split("\n").map(line => line.split(""));
}
function printBoard(board) {
    board.forEach(row => console.log(row.join("")));
}


function reconstructCorners(board) {
    if(board[0][0] !== '#') 
        board[0][0] = 'F';
    if(board[0][board[0].length - 1] !== '#') 
        board[0][board[0].length - 1] = '7';
    if(board[board.length - 1][0] !== '#') 
        board[board.length - 1][0] = 'L';
    if(board[board.length - 1][board[board.length - 1].length - 1] !== '#') 
        board[board.length - 1][board[board.length - 1].length - 1] = 'J';
    return board;
}
function reconstructEdge(edge, startCorner, endCorner) {
    for (let i = 1; i < edge.length - 1; i++) {
        if (edge[i] !== '.')
            continue;

        if(edge[i-1] === '#' && edge[i+1] === '#') {
            edge[i] = '#';// we shouldn't be able to do this, but I'll assume we just won't see this case
        } else {
            if(edge[i-1] === '#')
                edge[i] = startCorner;
            if(edge[i+1] === '#')
                edge[i] = endCorner;
        }
    }
    return edge;
}
function reconstructEdges(board) {
    board[0] = reconstructEdge(board[0], 'F', '7'); // top edge
    board[board.length - 1] = reconstructEdge(board[board.length - 1], 'L', 'J'); // bottom edge
    let leftEdge = reconstructEdge(board.map(row => row[0]), 'F','L'); // left edge
    let rightEdge = reconstructEdge(board.map(row => row[row.length - 1]), '7','J'); // right edge
    
    for (let row = 0; row < board.length; row++) {
        board[row][0] = leftEdge[row];
        board[row][board[row].length - 1] = rightEdge[row];
    }

    return board;
}
function reconstructInnerCells(board, changed) {
    for (let row = 0; row < board.length; row++) {
        for (let col = 0; col < board[row].length; col++) {
            if (board[row][col] !== '.')
                continue;

            const neighbors = {
                top: row > 0 ? board[row-1][col] : null,
                bottom: row < board.length - 1 ? board[row+1][col] : null,
                left: col > 0 ? board[row][col-1] : null,
                right: col < board[row].length - 1 ? board[row][col+1] : null
            };

            // straight connection
            if(neighbors.top && neighbors.bottom && ("F7|".includes(neighbors.top) && "LJ|".includes(neighbors.bottom))) {
                board[row][col] = '|';
                changed = true;
            }
            if(neighbors.left && neighbors.right && ("FL-".includes(neighbors.left) && "7J-".includes(neighbors.right))) {
                board[row][col] = '-';
                changed = true;
            }

            // blocked on corners
            if((!neighbors.top || "LJ-#".includes(neighbors.top)) && (!neighbors.left || "7J|#".includes(neighbors.left))) {
                board[row][col] = 'F';
                changed = true;
            }
            if((!neighbors.top || "LJ-#".includes(neighbors.top)) && (!neighbors.right || "FL|#".includes(neighbors.right))) {
                board[row][col] = '7';
                changed = true;
            }
            if((!neighbors.bottom || "F7-#".includes(neighbors.bottom)) && (!neighbors.left || "7J|#".includes(neighbors.left))) {
                board[row][col] = 'L';
                changed = true;
            }
            if((!neighbors.bottom || "F7-#".includes(neighbors.bottom)) && (!neighbors.right || "FL|#".includes(neighbors.right))) {
                board[row][col] = 'J';
                changed = true;
            }
            //connected on corners
            if(neighbors.top && neighbors.left && ("F7|".includes(neighbors.top)) && (neighbors.left && "FL-".includes(neighbors.left))) {
                board[row][col] = 'J';
                changed = true;
            }
            if(neighbors.top && neighbors.right && ("F7|".includes(neighbors.top)) && (neighbors.right && "7J-".includes(neighbors.right))) {
                board[row][col] = 'L';
                changed = true;
            }
            if(neighbors.bottom && neighbors.left && ("LJ|".includes(neighbors.bottom)) && (neighbors.left && "FL-".includes(neighbors.left))) {
                board[row][col] = '7';
                changed = true;
            }
            if(neighbors.bottom && neighbors.right && ("LJ|".includes(neighbors.bottom)) && (neighbors.right && "7J-".includes(neighbors.right))) {
                board[row][col] = 'F';
                changed = true;
            }

            //corridor
            if((!neighbors.top || "LJ-#".includes(neighbors.top)) && (!neighbors.bottom || "F7-#".includes(neighbors.bottom))) {
                board[row][col] = '-';
                changed = true;
            }
            if((!neighbors.left || "J7|#".includes(neighbors.left)) && (!neighbors.right || "LF|#".includes(neighbors.right))) {
                board[row][col] = '|';
                changed = true;
            }
        }
    }
    return { board, changed };
}
function reconstructBoard(board) {
    board = reconstructCorners(board);
    board = reconstructEdges(board);
    let changed = true;
    while (changed) {
        changed = false;

        let result = reconstructInnerCells(board, changed);
        board = result.board;
        changed = result.changed;

    }
    return board;
}

console.log("Reconstruction:")
let reconstructed = reconstructBoard(parseInput(`...#..
......
F...F.
L..7..
......
...#..`));
printBoard(reconstructed);

function basePrintTime(cell) {
    switch (cell) {
        case '|': return 2;
        case '-': return 3;
        case 'F': return 5;
        case '7': return 7;
        case 'L': return 11;
        case 'J': return 13;
        default: throw new Error(`Unknown cell type: ${cell}`);
    }
}
function positionFactor(row, col) {
    return 1 + row  + (1000 * col);
}
function findPrintTime(board) {
    let totalTime = 0;
    for (let row = 0; row < board.length; row++) {
        for (let col = 0; col < board[row].length; col++) {
            if("|-F7LJ".includes(board[row][col])) {
                totalTime += basePrintTime(board[row][col]) * positionFactor(row, col);
            }
        }
    }
    return totalTime;
}

console.log("Timer Tests:")
console.log(findPrintTime(parseInput(`F-7
|#|
L-J`)), 50104);
console.log(findPrintTime(reconstructed), 290521);
console.log(findPrintTime(parseInput(`F7F-.....7
|||F..|L..
..||FJL-..
...LJF-..J
L..7#L..-7
F..JF-.F7|
|F7#L..|||
|||F...JLJ
||||..---7
LJLJL----J`)), 1853455);

function part1(input) {
    const board = parseInput(input);
    const reconstructedBoard = reconstructBoard(board);
    const printTime = findPrintTime(reconstructedBoard);

    console.log(`Part 1: ${printTime}`);
}

console.log("Full tests:");
part1(`...#..
......
F...F.
L..7..
......
...#..`)
console.log(`Expected: 290521`);
part1(`..........
.|.F..|...
..|....-..
...L.F-..J
L...#...-.
.....-...|
..7#L..|..
|.........
..||..-.-.
..........`);
console.log(`Expected: 1853455`);
printBoard(reconstructBoard(parseInput(`..........
.|.F..|...
..|....-..
...L.F-..J
L...#...-.
.....-...|
..7#L..|..
|.........
..||..-.-.
..........`)));

// function part2(input) {
// }

console.log("--- Answers ---");
const input = fs.readFileSync(path.join(__dirname, "Day09.txt"), "utf8").replace(/\r\n/g, "\n").trimEnd();
part1(input);
// part2(input);