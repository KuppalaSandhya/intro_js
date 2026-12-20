const machine = {
  start: "q0",
  validState: ["q3"],
  states: {
    q0: {0: "q0", 1: "q3"},
    q1: {0: "q0", 1: "q3"},
    q2: {0: "q3", 1: "q1"},
    q3: {0: "q2", 1: "q1"},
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

module.exports = {
  machine,
  isValid,
};
