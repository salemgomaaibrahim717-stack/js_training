const products = [
  {
    id: 1,
    name: "Laptop",
    category: "Electronics",
    price: 15000,
    quantity: 5,
  },
  {
    id: 2,
    name: "Chair",
    category: "Furniture",
    price: 300,
    quantity: 10,
  },
  {
    id: 3,
    name: "Phone",
    category: "Apple",
    price: 15000,
    quantity: 10,
  },
];

//<==========================================================================>//
//<=======This Function For Search Products By Id<=======//
// function getProductById(id) {
//   return products.find(function (ele) {
//     return ele.id === id;
//   });
// }
const getProductById = (id) => products.find((ele) => ele.id === id);
console.log(getProductById(2));

//============================================================================================//

//<=======This Function For Search Products By Category <=======//
// const getProductsByCategory = (categoryName) => products.filter((ele) => ele.category === categoryName);
function getProductsByCategory(category) {
  return products.filter(function (ele) {
    return ele.category === category;
  });
}
console.log(getProductsByCategory("Apple"));

//==============================================================================================//

//<=======This Function For applyDiscount <=======//
let newArrayApplyDiscount;
function applyDiscount() {
  return (newArrayApplyDiscount = products.map(function (ele) {
    return ele.price > 1000 ? ele.price - (10 * 100) / 100 : ele.price;
  }));
}
console.log(applyDiscount(newArrayApplyDiscount));
//==============================================================================================//

//<=======This Function For isStockAvailable <=======//
function isStockAvailable(id, requiredQuantity) {
  let product = products.find((ele) => {
    return ele.id === id;
  });
  if (product !== undefined) {
    if (product.quantity >= requiredQuantity) {
      return true;
    } else {
      return false;
    }
  }
}

console.log(isStockAvailable(3, 11));

//<=========================================== calculateTotalValue ===========================================>//
let calculateTotalValue = () => {
  let total = 0;
  products.forEach((e) => {
    total += e.price * e.quantity;
  });
  return total;
};
console.log(calculateTotalValue());
