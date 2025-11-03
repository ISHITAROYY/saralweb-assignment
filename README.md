# SaralWeb SDE Assignment – Merge Discontinuous Time Ranges (Node.js)

## 🧩 Problem Description
This project is a Node.js module that merges an array of time ranges (given as UNIX timestamps in milliseconds) into continuous, non-overlapping intervals.  
If any two ranges overlap or have a small gap smaller than a given threshold, they are merged.

---

## 📘 Function Signature
js
const { mergeTimeRanges } = require('./my-module.js');

const ranges = [
  [1000, 2000],
  [2500, 4000],
  [3900, 4100],
  [8000, 9000],
  [9050, 9500]
];
const threshold = 200;

console.log(mergeTimeRanges(ranges, threshold));
[ [ 1000, 2000 ], [ 2500, 4100 ], [ 8000, 9500 ] ]

