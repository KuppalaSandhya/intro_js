const marks = [10, 20, 40, 50, 30];

const add = function (accumulater, element) {
  return accumulater + element;
};

const totalMarks = marks.reduce(add, 0);
console.log(totalMarks);
