const machine = {
  start: "q0",
  validState: ["q1", "q2", "q3", "q4"],
  states: {
    q0: {0: "q1", 1: "q2"},
    q1: {0: "q5", 1: "q3"},
    q2: {0: "q4", 1: "q5"},
    q3: {0: "q1", 1: "q5"},
    q4: {0: "q5", 1: "q2"},
    q5: {0: "q5", 1: "q5"},
  },
};

const isValid = (machine, input) => {
  let currentState = machine.start;

  for (const char of input) {
    if (!machine.states[currentState]) return false; //quick Exit
    currentState = machine.states[currentState][char];
  }

  return machine.validState.includes(currentState);
};

console.log(isValid(machine, ""));
console.log(isValid(machine, "0"));
console.log(isValid(machine, "1"));
console.log(isValid(machine, "01"));
console.log(isValid(machine, "10"));
console.log(isValid(machine, "101"));
console.log(isValid(machine, "100"));
console.log(isValid(machine, "10100"));
console.log(isValid(machine, "20101"));
console.log(isValid(machine, ["1", "0", "1", "0", "0"]));
