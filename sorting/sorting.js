const onePass = (nums, times, comparater) => {
  const [...copy] = nums;

  for (let i = 0; i < nums.length - times - 1; i++) {
    if (comparater(copy[i], copy[i + 1]) > 0) {
      copy[i + 1] = copy[i];
      copy[i] = nums[i + 1];
    }
  }

  return copy;
};

// 3;
const bubbleSorting = (nums) => {
  let copy = nums;

  for (let i = 0; i < nums.length - 1; i++) {
    copy = onePass(copy, i);
  }

  return copy;
};

// 3
// const bubbleSorting = (nums) => {
//   let i = 0;
//   while (i < nums.length - 1) {
//     if (nums[i] > nums[i + 1]) {
//       nums = onePass(nums, 0);
//       i = 0;
//     }

//     i++;
//   }

//   return nums;
// };

const bubbleSortWith = (nums, comparater) => {
  let copy = nums;

  for (let i = 0; i < nums.length - 1; i++) {
    copy = onePass(copy, i, comparater);
  }

  return copy;
};

const byNumber = (left, right) => left - right;
const byLength = (left, right) => left.length - right.length;

const byText = (left, right) => {
  if (left < right) {
    return -1;
  }

  if (left > right) {
    return 1;
  }

  return 0;
};

const people = [
  {name: "Asha", age: 31},
  {name: "Ravi", age: 24},
  {name: "Meera", age: 28},
];

console.log(bubbleSortWith([5, 2, 4, 1, 3], byNumber));
console.log(bubbleSortWith([5, 2, 4, 1, 3], (left, right) => right - left));
console.log(bubbleSortWith(["pear", "apple", "fig", "banana"], byText));
console.log(bubbleSortWith(["pear", "apple", "fig", "banana"], byLength));
console.log(bubbleSortWith(people, (left, right) => left.age - right.age));
