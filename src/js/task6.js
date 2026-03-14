const products = [
  { name: "Apple", price: 30, quantity: 3 },
  { name: "Banana", price: 20, quantity: 5 },
  { name: "Orange", price: 40, quantity: 2 },
];

for (const { name, quantity } of products) {
  console.log(name);
  console.log(quantity);
}
