// Shopping
// Toros went to the supermarket to buy K items. There were a total of N items. Each item had a distinct price Pi. He is cost-effective, so he would buy the K cheapest item. But he knows that the more cheaper an item is, the more is the chances that it can be defective. So he planned to ignore 2 cheapest items and buy K from the remaining ones. Find the total cost of all items that he would buy.

let prices = [4, 1, 2, 3, 5];
let n = prices.length;
let k = 2;

function supermarket(prices, n, k) {

  prices.sort((a, b) => a - b);

  let sum = 0;

  for (let i = 2; i < 2 + k; i++) {
    sum += prices[i];
  }

  return sum;
}

let result = supermarket(prices, n, k);

console.log(result);
