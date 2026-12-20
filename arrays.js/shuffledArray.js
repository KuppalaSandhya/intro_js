const generateNum = function () {
  const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  const newArr = [];
  while (newArr.length < 9) {
    const randomPosition = Math.floor(Math.random() * 9);

    if (!newArr.includes(arr[randomPosition])) {
      newArr.push(arr[randomPosition]);
    }
  }

  const cropped = newArr.slice(0, 4);
  let string = "";
  for (const element of cropped) {
    string += element;
  }
  return string;
};

console.log(generateNum());
