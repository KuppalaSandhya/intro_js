const makeCycler = function (array) {
  let index = 0;

  return function () {
    const element = array[index];
    index = (index + 1) % array.length;

    return element;
  };
};

const cycle = makeCycler(["red", "yellow", "green"]);

console.log(cycle());
console.log(cycle());
console.log(cycle());
console.log(cycle());
console.log(cycle());
console.log(cycle());
console.log(cycle());
