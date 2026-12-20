const makeAccount = function (startingBalance) {
  let balance = startingBalance;
  return {
    deposit: function (amount) {
      balance = balance + amount;
    },
    withDraw: function (amount) {
      balance = balance - amount;
    },
    getBalance: function () {
      return balance;
    },
  };
};

const account = makeAccount(20000);

account.deposit(10000);
console.log(account.getBalance());

account.withDraw(4000);
console.log(account.getBalance());
console.log(account.getBalance());
