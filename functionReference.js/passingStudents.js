const students = [
  {name: "sandhya", score: 20},
  {name: "san", score: 0},
  {name: "dhya", score: 90},
];

const isStudentQualified = function (student) {
  return student.score >= 40;
};

const qualifiedStudents = students.filter(isStudentQualified);

console.log(qualifiedStudents);
