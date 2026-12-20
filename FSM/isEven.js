const machine = {
  start: "q0",
  validState: ["q0"],
  states: {
    q0: {1: "q1"},
    q1: {1: "q0"},
  },
};

const isValid = (machine, input) => {
  let currentState = machine.start;
  for (const char of input) {
    currentState = machine.states[currentState][char];
  }
  return machine.validState.includes(currentState);
};

console.log(isValid(machine, ""));
