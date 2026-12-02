const DELIVERED = "Delivered";

const orders = [
  {id: 1, status: DELIVERED, items: [200, 150, 50]}, // Sum: 400 -> 10% off: 360
  {id: 2, status: "Cancelled", items: [500, 300]}, // Ignore (Cancelled)
  {id: 3, status: DELIVERED, items: [100, 200]}, // Sum: 300 -> 10% off: 270
  {id: 4, status: "Pending", items: [400, 100]}, // Ignore (Pending)
  {id: 5, status: DELIVERED, items: [250, 250]}, // Sum: 500 -> 10% off: 450
];

const add = function (accumulater, element) {
  return accumulater + element;
};

const getRevenue = function (product) {
  const sum = product.items.reduce(add, 0);
  return sum * 0.9;
};

const isDelivered = function (order) {
  const cleanedStatus = order.status.toLowerCase().trim();
  return cleanedStatus === DELIVERED;
};

const totalRevenue = orders.filter(isDelivered).map(getRevenue).reduce(add, 0);
console.log(totalRevenue);
