const machine = {
  start: "q0",
  isValid: ["q2"],
  states: {
    q0: {0: "q1", 1: "q0"},
    q1: {0: "q1", 1: "q2"},
    q2: {0: "q1", 1: "q0"},
  },
};

const isValid = function (machine, input) {
  let currentState = machine.start;

  for (const char of input) {
    if (!machine.states[currentState]) return false;
    currentState = machine.states[currentState][char];
  }

  return machine.isValid.includes(currentState);
};

console.log(isValid(machine, "0111"));
