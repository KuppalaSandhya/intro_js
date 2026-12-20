// 1
// const byNumber = (left, right) => left - right;

// console.log([3, 20, 100].sort());
// console.log(["b10", "b9", "a1"].sort());
// console.log([3, 1, 2].toSorted((left, right) => right - left));
// console.log(byNumber(10, 4) > 0);

// 2
// const products = [
//   {name: "pen", price: 20},
//   {name: "Bag", price: 450},
//   {name: "notebook", price: 60},
// ];

// console.log(products.toSorted((left, right) => left.price - right.price));

// 3
// const topThree = (scores) => {
//   const topToLast = scores.toSorted((left, right) => right - left);
//   return topToLast.slice(0, 3);
// };

// console.log(topThree([40, 95, 7, 100, 62]));

// 4
const median = (nums) => {
  const ascending = nums.toSorted((left, right) => left - right);
  return ascending[Math.floor(ascending.length / 2)];
};
console.log(median([9, 100, 25, 3, 40]));
