const fs = require("fs");

const waypointOrder = 'roygbv';

function part1(input) {
  let total = 0;
  let lastWayPoint = 'r';

  for (const newWayPoint of input) {
    total += calculateDistance(lastWayPoint, newWayPoint);
    lastWayPoint = newWayPoint;
  }

  return total;
}

function part2(input) {
  let total = 0;
  let current = 'r';

  while(input.length > 0) {
    for (let distance = 6; distance > 0; distance--) {
      const newWayPoint = getWaypointByDistance(waypointOrder.indexOf(current), distance);

      if (input.includes(newWayPoint)) {
        const count = Array.from(input).filter((waypoint) => waypoint === newWayPoint).length;
        total += distance;
        total += 6 * (count - 1);
        input = input.replaceAll(newWayPoint, '');
        current = newWayPoint;
        break;
      }
    }
  }

  return total;
}

function calculateDistance(x, y) {
  const Xi = waypointOrder.indexOf(x);
  const Yi = waypointOrder.indexOf(y);
  
  const dist = Yi - Xi;
  return dist <= 0 ? dist + waypointOrder.length : dist
}

function getWaypointByDistance(index, distance) {
  return waypointOrder.charAt((index + distance) % waypointOrder.length);
}

const input = fs.readFileSync("input_day_2.txt", "utf-8").trim();
console.log("Part 1:", part1(input));
console.log("Part 2:", part2(input));

module.exports = { part1, part2 }