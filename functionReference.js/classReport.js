const students = [
  {name: "Amit", marks: [75, 80, 90]},
  {name: "Priya", marks: [70, 35, 50]},
  {name: "Rahul", marks: [85, 90, 95]},
  {name: "Neha", marks: [15, 50, 55]},
];

const add = function (accumulater, element) {
  return accumulater + element;
};

const getAvg = function (marks) {
  return marks.reduce(add, 0) / marks.length;
};

const hasPassed = function (student) {
  const avg = getAvg(student.marks);
  return avg >= 50;
};

const getNames = function (object) {
  return object.name;
};

const result = students.filter(hasPassed).map(getNames);
console.log(result);
