const reduce = function (array, reducer, initialValue) {
  let accumulater = initialValue;

  for (const element of array) {
    accumulater = reducer(accumulater, element);
  }

  return accumulater;
};

const map = function (array, mapper) {
  return reduce(
    array,
    function (accumulater, element) {
      accumulater.push(mapper(element));
      return accumulater;
    },
    [],
  );
};

const double = function (num) {
  return num * 2;
};

console.log(map([1, 2, 3], double));
