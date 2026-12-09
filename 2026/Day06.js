const fs = require("node:fs");
const path = require("node:path");
const input = fs.readFileSync(path.join(__dirname, "Day06.txt"), "utf8").replace(/\r\n/g, "\n").trimEnd();

function parseInuput(input) {
    var array = [];
    for(const line of input.split("\n")) {
        let parts = line.split("-");
        let id = parseInt(parts[0]);
        let connections = parts[1].split(",").map(Number);
        array[id] = connections; // 0 will always be empty in this case, and the array-length will be 1 too many 
    }
    return array;
}

function addToNetwork(network, from, to) {
    if(!network[from]) {
        network[from] = new Set();
    }

    network[from].add(to);
}

function mapFullNetwork(connections) {
    let network = {};

    for(let i = 1;i<connections.length;i++) {
        if(connections[i] === undefined)
            continue;

        for(const connection of connections[i]) {
            addToNetwork(network, i, connection);
            addToNetwork(network, connection, i);
        }
    }
    
    return network;
}

function sortCornersEdgesInners(network) {
    let corners = [];
    let edges = [];
    let inners = [];

    for(const key of Object.keys(network)){
        switch(network[key].size) {
            case 2:
                corners.push(parseInt(key));
                break;
            case 3:
                edges.push(parseInt(key));
                break;
            default:
                inners.push(parseInt(key));
                break;
        }
    }
    
    return [corners, edges, inners];
}

function mapNetworkToGrid(network) {
    const [corners, edges, inners] = sortCornersEdgesInners(network);
    const squareSize = edges.length/4 + 2;

    const grid = new Array(squareSize).fill(null).map(() => new Array(squareSize).fill(null));

    // top left corner
    grid[0][0] = parseInt(corners[0]);
    // first edge piece
    grid[0][1] = [...network[corners[0]]][0];
    // top edge (includes top right corner)
    for(let i=1; i<squareSize-1; i++) {
        grid[0][i+1] = [...network[grid[0][i]]].find(node => !inners.includes(node) && node !== grid[0][i-1]);
    }
    
    //all other rows
    for(let j=1; j<squareSize; j++) {
        for(let i=0; i<squareSize; i++) {
            if(i === 0) {
                // left edge - should be connected to [j-1, i] but _should not be_ [j-1, i+1] (or [j-2, i] if j>1)
                let connectionsAbove = [...network[grid[j-1][i]]];
                let placed = [grid[j-1][i+1]];
                if(j>1) placed.push(grid[j-2][i]);
                
                grid[j][i] = connectionsAbove.find(node => !placed.includes(node));
            } else {   
                // find conencted to [j-1, i] and [j, i-1]
                let connectionsAbove = [...network[grid[j-1][i]]];
                let connectionsLeft = [...network[grid[j][i-1]]];

                grid[j][i] = connectionsAbove.find(node => connectionsLeft.includes(node) && node !== grid[j-1][i-1]);
            }
        }
    }

    return grid
}

function mapConnectionsToGrid(connections) {
    const network = mapFullNetwork(connections);
    const grid = mapNetworkToGrid(network);
    return grid;
}

function part1(input) {
    let connections = parseInuput(input);

    const grid = mapConnectionsToGrid(connections);
    const centerLight = grid[Math.floor(grid.length/2)][Math.floor(grid.length/2)];

    console.log(`Part 1: ${centerLight}`);
}

part1(`7-8
6-9,8
1-4,6
5-7,6,2
9-2,4
3-1
8-3`);

function findNodeInGrid(grid, node) {
    for(let x=0; x<grid.length; x++) {
        for(let y=0; y<grid[x].length; y++) {
            if(grid[x][y] === node) {
                return [x, y];
            }
        }
    }    
}

function part2(input, targetNode) {
    let connections = parseInuput(input);
    const network = mapConnectionsToGrid(connections);

    console.log(1, findNodeInGrid(network, 1));
    console.log(2, findNodeInGrid(network, 2));
    console.log(3, findNodeInGrid(network, 3));

    //transform the grid so that:
    // The light with ID 1 goes at coordinates 47,30.
    // The light with ID 2 goes at coordinates 29,59.
    // The light with ID 3 goes at coordinates 56,35.

    console.log(targetNode, findNodeInGrid(network, targetNode));
}

part2(`7-8
6-9,8
1-4,6
5-7,6,2
9-2,4
3-1
8-3`, 7);

// console.log("--- Answers ---);
// part1(input);
part2(input, 2026);