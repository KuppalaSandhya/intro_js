const products = [
  {name: "Phone", price: 10000},
  {name: "Laptop", price: 50000},
  {name: "Mouse", price: 1000},
];

const hasValidForDiscount = (product) => product.price >= 5000;
const getDiscountPrices = (product) => product.price * 0.9;

const discountProductPrices = products
  .filter(hasValidForDiscount)
  .map(getDiscountPrices);
console.log(discountProductPrices);
