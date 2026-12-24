/* Searching algorithm
importance: 5
The task has two parts.

Given the following objects: */

/* 
Use __proto__ to assign prototypes in a way that any property lookup will follow the path: pockets → bed → table → head. For instance, pockets.pen should be 3 (found in table), and bed.glasses should be 1 (found in head).
Answer the question: is it faster to get glasses as pockets.glasses or head.glasses? Benchmark if needed.
*/

// solution 
const head = {
  glasses: 1
};

const table = {
  pen: 3,
  __proto__: head
};

const bed = {
  sheet: 1,
  pillow: 2,
  __proto__: table
};

const pockets = {
  money: 2000,
  __proto__: bed
};

console.log( pockets.pen ); // 3
console.log( bed.glasses ); // 1
console.log( table.money ); // undefined