const controlPlayer = function () {
  let position = {x: 0, y: 0};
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
  };
};

const player = controlPlayer();

console.log(player.getPosition());
player.moveDown();
console.log(player.getPosition());
player.moveLeft();
console.log(player.getPosition());
player.moveRight();
player.moveRight();
console.log(player.getPosition());
player.moveUp();
player.moveUp();
console.log(player.getPosition());
