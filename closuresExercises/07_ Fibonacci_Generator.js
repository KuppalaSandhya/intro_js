const generateFibonacci = function () {
  let prevoius = 0;
  let current = 1;
  return function () {
    const next = prevoius + current;
    prevoius = current;
    current = next;
    return prevoius;
  };
};

const fibonacci = generateFibonacci();

console.log(fibonacci());
console.log(fibonacci());
console.log(fibonacci());
console.log(fibonacci());
console.log(fibonacci());
console.log(fibonacci());
console.log(fibonacci());
