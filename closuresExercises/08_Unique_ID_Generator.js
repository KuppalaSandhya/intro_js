const makeIdGenerator = function () {
  let count = 0;
  return function () {
    return count++;
  };
};

const first = makeIdGenerator();
const second = makeIdGenerator();

console.log(first());
console.log(first());
console.log(second());
console.log(first());
console.log(second());
console.log(first());
console.log(first());
