# Advent of Code 2026

I'm going back to basics with some simple JS/ES6 scripts, run in the VS Code terminal using `node filename`. I might add libraries if I want/need/feel like it.

## Day 1: Dusty Shed ⭐⭐

Easy enough to count the frequency into a map, convert the map to an array and order by frequency. Multiplying the numbers together for the solution felt a bit rough; probably I should have used a reduce there, and completely reordering the array for Part 2 seemed bad as well, I could well have used length-1... 

## Day 2: Fulminating Farmland ⭐⭐

I was pleased with my approach for handling the waypoints and how lightweight the program actually was.

Part 2 was a little more complicated, but satisfying that I got the answer with the first try

## Day 3: Foggy Forest ⭐⭐

This was a a straightforward puzzle, to the point that I was almost about to accidentally implement finding every _rectangle_ until I realized that finding perfect squares was a much easier subset.

I knew there must be a way to scan all sizes and rotations of square in a discrete grid, but I couldn't derive it fast enough so I had a [short discussion with Gemini](https://share.google/aimode/rVj3slwGjunWsjuM9) that gave me enough understanding to construct the algorithm I wanted.

## Day 4: Perilous Pier ⭐⭐

The problem space here was daunting, but I chipped away at it until I had some plan in mind. It still took most of the day's free moments to implement part 1.

I was worried that my code wouldn't stand up to part 2, but everything went smoothly

## Day 5: Rhythmic Factory ⭐⭐

Building a fun little calculator. Part 1 was nice and easy, but part 2 really exploded tohe problem space. Fortunately for me, I already have "press _a_ button" abstracted to its own function, but now I feel the call of `branching recursion` to cover all possile button presses.

I'm pretty sure my recursive, depth-first tree function is correct, but at some point I exceeded the call stack depth. After pivoting to a collection of candidates (qualifying me for a [NASA position](https://www.reddit.com/r/TechNook/comments/1vwx061/nasa_doesnt_allow_recursion_in_their_code_here_is/)?) I was able to earn the second star.

## Day 6: Obscured Airfield ⭐

This seems like a blow-up in difficulty; or at least problem size. A solid few hours in and I was working towards reconstructing the complete grid, but there were too many typos, bugs and confusing x & y. Retruning to it later, I was able to spot and fix a couple of the issues, and eventally realised that my lists of corners, edges and inenrs were strings not numbers, so not filtering anything.

## Day 7: Lava Flows ⭐

A little Regex and not-quite-recursion makes light work of the input.

I thought the trick would be that the call stack would be too deep for part 2, but it's worse: `X` is derived from `QTCBFF` _which has no definition of it's own_ and is only referenced as a datum for `J`. Is the input broken? According to [a reddit post](https://www.reddit.com/r/adventofcode/comments/1yfi195/day_7_part_2_imposter_syndrome/), I might have to understand and implement a [Gauss-Jordan elimination algorithm](https://en.wikipedia.org/wiki/Gaussian_elimination) (although I have no idea how)

## Day 8: Word Pass ⭐

Clearly generating the complete stream is inefficient, but for both the example and my input, the start and length were short enough that it didn't matter.

As with yesterday, there must be some special algorithm that I should be using. The naive solution of just adding 100000000000000 to the start clearly isn't enough (as my run on the test data _still_ hasn't completed).

## Day 9: Peaceful Parlor ⭐

This one felt daunting, and it took some time to craft the correct logic into code, but now all the examples pass. For some reason though, my solution is not correct.
I had to print my circuit board and then figured the trick was to look for single `.` (vertically or horizontally) and figure out why I hadn't placed something there.

I'm not really sure where to start on part 2...

## Day 10: Icy Expanse ⭐

Here's the A\* day we were waiting for, albeit with a little twist. Alright, I used BFS in the end, but in the end it was easy enough.

As I anticipated, part 2 wants me to move all robots simultaneously. I've no idea what algorithm I should use for this.

## Day 11: Sprawling Warehouse ⭐

It looks like I'm writing an emulator in Javascript for this. Actually, the language was so simple that it didn't take long at all to complete part 1.

## Day 12: Unfathomable Workshop

I know what I must do, but I don't know if I can...
Ok, I tried, but I got `JavaScript heap out of memory`, presumably while trying to expand the map to it's 9765625x9765625 size. Presumably, I should have some kind of "inflate in time" system in place.