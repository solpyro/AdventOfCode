open System

let city = 
    System.IO.File.ReadAllLines("2023/AdventOfCode2023/tests/11.txt")
    // System.IO.File.ReadAllLines("2023/AdventOfCode2023/inputs/11.txt")
    |> array2D

// implement an A* algorithm, but with a backcheck when adding forward steps that we haven't moved 3 steps in a straight line
// best path's total weight
// |> printfn "Part 1: %i"

// input
// |> printfn "Part 2: %i"
