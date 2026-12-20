// minlength 2
const machine = {
  start: "q0",
  validState: "q2",
  states: {
    q0: {1: "q1"},
    q1: {1: "q2"},
    q2: {1: "q2"},
  },
};

//min length 4
// const machine = {
//   start: "q0",
//   validState: "q4",
//   states: {
//     q0: {1: "q1"},
//     q1: {1: "q2"},
//     q2: {1: "q3"},
//     q3: {1: "q4"},
//     q4: {1: "q4"},
//   },
// };

const isValid = (machine, input) => {
  let currentState = machine.start;
  for (const char of input) {
    currentState = machine.states[currentState][char];
  }
  return currentState === machine.validState;
};

console.log(isValid(machine, "1"));
