const fs = require("fs");

function part2(input) {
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
    bottom = grid[row + i]?.[col];
    right = grid[row]?.[col + i];
    diagonal = grid[row + i]?.[col + i];

    if (bottom === '#' && right === '#' && diagonal === '#') {
      total++;
    }

    total += determineRotations(grid, row, col, i);

  } while(bottom && right && diagonal);

  return total;
}

function determineRotations(grid, row, col, i) {
  let total = 0;
  let j = 0;
  let bottom;
  let right;
  let diagonal;

  do {
    j++;

    bottom = grid[row + i]?.[col - j];
    right = grid[row + j]?.[col + i];
    diagonal = grid[row + i + j]?.[col + i - j];

    if (bottom === '#' && right === '#' && diagonal === '#') {
      total++;
    }
  } while(bottom && right && diagonal);

  return total;
}

const input = fs.readFileSync("input_day_3.txt", "utf-8").trim().split('\n').map((s) => Array.from(s));
console.log("Part 2:", part2(input));

module.exports = { part2 }