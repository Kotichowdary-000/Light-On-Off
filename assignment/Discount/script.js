let price = 1200;
let totalAmount;
if (price > 1000) {
  totalAmount = price - (price * 20) / 100;
} else if (price > 500) {
  totalAmount = price - (price * 10) / 100;
} else {
  totalAmount = price;
}
console.log(totalAmount);
