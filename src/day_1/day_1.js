const fs = require("fs");

function part1(input) {
  const occurrences = input.map((v) => [input.filter((id) => id === v).length, v]).sort().reverse();
  const unique = new Array(...new Set(occurrences.map(JSON.stringify))).map(JSON.parse);
  const top3 = unique.slice(0,3).map((entry) => entry[1]).map(Number);

  return top3[0] * top3[1] * top3[2]
}

function part2(input) {
  const occurrences = input.map((v) => [input.filter((id) => id === v).length, v]).sort();
  const unique = new Array(...new Set(occurrences.map(JSON.stringify))).map(JSON.parse);
  const top3 = unique.slice(0,3).map((entry) => entry[1]).map(Number);

  return top3[0] * top3[1] * top3[2]
}

const input = fs.readFileSync("input_day_1.txt", "utf-8").trim().split("\n");
console.log("Part 1:", part1(input));
console.log("Part 2:", part2(input));