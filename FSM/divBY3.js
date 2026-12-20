const machine = {
  start: "q0",
  validState: ["q0"],
  states: {
    q0: {0: "q0", 1: "q1"},
    q1: {0: "q2", 1: "q0"},
    q2: {0: "q1", 1: "q2"},
  },
};

const isValid = function (machine, input) {
  let currentState = machine.start;

  for (const char of input) {
    if (!machine.states[currentState]) return false;
    currentState = machine.states[currentState][char];
  }

  return machine.validState.includes(currentState);
};

console.log(isValid(machine, "100000101"));
