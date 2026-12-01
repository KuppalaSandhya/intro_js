const reduce = function (array, reducer, initialValue) {
  const accumulater = initialValue;

  for (const element of array) {
    reducer(element, accumulater);
  }

  return accumulater;
};

const filter = function (array, predicate) {
  return reduce(
    array,
    function (element, accumulater) {
      if (predicate(element)) {
        accumulater.push(element);
        return accumulater;
      }
    },
    [],
  );
};

const isOdd = function (num) {
  return num % 2 !== 0;
};

console.log(filter([1, 2, 3, 4, 5, 6, 7], isOdd));
