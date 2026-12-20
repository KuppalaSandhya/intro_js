const makeCountDown = function (x) {
  return function () {
    return Math.max(x--, 0);
  };
};

const countDown = makeCountDown(3);

console.log(countDown());
console.log(countDown());
console.log(countDown());
console.log(countDown());
console.log(countDown());
console.log(countDown());
