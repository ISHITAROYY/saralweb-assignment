const moduleFn = require('./my-module.js');

// Example input
const ranges = [
  [1000, 2000],
  [2500, 4000],
  [3900, 4100],
  [8000, 9000],
  [9050, 9500]
];
const threshold = 200;

// Run the function
console.log("Merged Ranges:");
console.log(moduleFn.mergeTimeRanges(ranges, threshold));
