const makeIterator = function (fn, start) {
  let x = start;
  return function () {
    const previous = x;
    x = fn(x);
    return previous;
  };
};

const consecutiveIterator = makeIterator((x) => x + 1, 0);
const isEven = makeIterator((x) => x + 2, 0);
const powerOf3 = makeIterator((x) => 3 * x, 1);
const squaresOfConsecutive = makeIterator((x) => 2 * (x + 1), 1);

// console.log(consecutiveIterator());
// console.log(consecutiveIterator());
// console.log(consecutiveIterator());

// console.log(isEven());
// console.log(isEven());
// console.log(isEven());
// console.log(isEven());

// console.log(powerOf3());
// console.log(powerOf3());
// console.log(powerOf3());
// console.log(powerOf3());
// console.log(powerOf3());
// console.log(powerOf3());

// console.log(squaresOfConsecutive());
// console.log(squaresOfConsecutive());
// console.log(squaresOfConsecutive());
// console.log(squaresOfConsecutive());
// console.log(squaresOfConsecutive());
// console.log(squaresOfConsecutive());
