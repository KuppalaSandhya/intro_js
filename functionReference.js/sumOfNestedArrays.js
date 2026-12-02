const numbers = [
  [1, 2, 3],
  [4, 5],
  [6, 7, 8, 9],
];

function sum(acc, ele) {
  return acc + ele;
}

const mapper = function (array) {
  return array.reduce(sum, 0);
};

const result = numbers.map(mapper);
console.log(result);
