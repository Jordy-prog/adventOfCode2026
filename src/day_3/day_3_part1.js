const fs = require("fs");

function part1(input) {
  let total = 0;

  for (let row = 0; row < input.length; row++) {
    let treeLine = input[row];
    let col = treeLine.findIndex((v) => v === '#');

    while (col !== -1) {
      total += determineSquares(input, row, col);
      treeLine[col] = '.';
      col = treeLine.findIndex((v) => v === '#');
    }
  }

  return total;
}

function determineSquares(grid, row, col) {
  let total = 0;
  let i = 0;
  let bottom;
  let right;
  let diagonal;

  do {
    i++;
    bottom = grid.at(row + i)?.at(col);
    right = grid.at(row)?.at(col + i);
    diagonal = grid.at(row + i)?.at(col + i);

    if (bottom === '#' && right === '#' && diagonal === '#') {
      total++;
    }
  } while(bottom && right && diagonal);

  return total;
}

const input = fs.readFileSync("input_day_3.txt", "utf-8").trim().split('\n').map((s) => Array.from(s));
console.log("Part 1:", part1(input));

module.exports = { part1 }