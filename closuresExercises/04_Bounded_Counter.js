const makeCounter = function (lower, upper) {
  let x = lower;
  return {
    increment: function () {
      x = Math.min(upper, x + 1);
      return x;
    },
    decrement: function () {
      x = Math.max(lower, x - 1);
      return x;
    },
  };
};

const counter = makeCounter(5, 10);

console.log(counter.increment());
console.log(counter.increment());
console.log(counter.increment());
console.log(counter.increment());
console.log(counter.increment());
console.log(counter.increment());
console.log(counter.increment());
console.log(counter.increment());
console.log(counter.increment());
console.log(counter.decrement());
console.log(counter.decrement());
console.log(counter.decrement());
console.log(counter.decrement());
console.log(counter.decrement());
console.log(counter.decrement());
console.log(counter.decrement());
