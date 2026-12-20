const controlPlayer = function () {
  const initialPosition = {x: 0, y: 0};
  let position = {...initialPosition};
  return {
    moveUp: function () {
      position.y++;
    },
    moveDown: function () {
      position.y--;
    },
    moveLeft: function () {
      position.x--;
    },
    moveRight: function () {
      position.x++;
    },
    getPosition: function () {
      return position;
    },
    resetPosition: function () {
      position = {...initialPosition};
    },
  };
};

const player1 = controlPlayer();
const player2 = controlPlayer();

console.log("player1");

console.log(player1.getPosition());
player1.moveDown();
console.log(player1.getPosition());
player1.moveLeft();
console.log(player1.getPosition());
player1.moveRight();
player1.moveRight();
console.log(player1.getPosition());
player1.moveUp();
player1.moveUp();
console.log(player1.getPosition());

console.log("player2");

console.log(player2.getPosition());
player2.moveDown();
console.log(player2.getPosition());
player2.moveLeft();
console.log(player2.getPosition());
player2.moveRight();
player2.moveRight();
console.log(player2.getPosition());
player2.moveUp();
player2.moveUp();
console.log(player2.getPosition());

console.log("changedPlayer1");

player1.moveUp();
console.log(player1.getPosition());

console.log("nothing changed Player2");

console.log(player2.getPosition());
