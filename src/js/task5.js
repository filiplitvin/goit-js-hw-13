const products = [
  { name: "Apple", price: 30, quantity: 3 },
  { name: "Banana", price: 20, quantity: 5 },
  { name: "Orange", price: 40, quantity: 2 },
];

function getAllPropValues(arr, prop) {
  const result = [];

  for (const { name, price, quantity } of arr) {
    const obj = { name, price, quantity };
    if (prop in obj) {
      result.push(obj[prop]);
    }
  }

  return result;
}
// це завдання я скопіював з минулого де використав ЩІ і переробив через деструктуризацію. Чи треба було його повністю переробити?
