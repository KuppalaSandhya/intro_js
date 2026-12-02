const numbers = [1, 2, 3, 4, 5, 6, 1, 4, 5, 6];

const isElementValid = (element, index, array) => {
  return array.indexOf(element) === index;
};

const removedDuplicates = numbers.filter(isElementValid);
console.log(removedDuplicates);
