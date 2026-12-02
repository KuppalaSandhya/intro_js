const products = [
  {name: "Laptop", category: "Electronics", price: 50000, inElectronics: true},
  {name: "T-Shirt", category: "Clothing", price: 800, inStock: true},
  {name: "Headphones", category: "Electronics", price: 2000, inStock: false},
  {name: "Smartphone", category: "Electronics", price: 20000, inStock: true},
  {name: "Jeans", category: "Clothing", price: 1500, inStock: true},
];

const add = function (accumulater, element) {
  return accumulater + element;
};

const getPrices = function (product) {
  return product.price;
};

const isElectronicsAvailable = function (product) {
  return product.inStock && product.category === "Electronics";
};

const result = products
  .filter(isElectronicsAvailable)
  .map(getPrices)
  .reduce(add, 0);
console.log(result);
