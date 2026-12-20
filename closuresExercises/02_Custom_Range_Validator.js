const makeRangeValidator = function (lower, upper) {
  return (x) => lower <= x && x <= upper;
};

const range = makeRangeValidator(5, 10);

console.log(range(11));
