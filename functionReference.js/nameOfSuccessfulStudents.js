const students = [
  {name: "sandhya", score: 60},
  {name: "san", score: 0},
  {name: "dhya", score: 90},
];

const isStudentQualified = function (student) {
  return student.score >= 40;
};

const getName = function (student) {
  return student.name;
};

const successfulStudentNames = students.filter(isStudentQualified).map(getName);
console.log(successfulStudentNames);
