const products = [
  {
    id: 1,
    name: "Laptop",
    category: "electronics",
    price: 1000,
    inStock: true
  },
  {
    id: 2,
    name: "Phone",
    category: "electronics",
    price: 500,
    inStock: false
  },
  {
    id: 3,
    name: "Shoes",
    category: "fashion",
    price: 100,
    inStock: true
  },
  {
    id: 4,
    name: "Watch",
    category: "fashion",
    price: 200,
    inStock: true
  }
];

function filterProducts(products, category, minPrice, maxPrice) {
  return products.filter(product =>
    product.category === category &&
    product.price >= minPrice &&
    product.price <= maxPrice
  );
}

function transformProducts(products) {
  return products.map(product => ({
    name: product.name,
    originalPrice: product.price,
    discountedPrice: product.price - (product.price * 0.10)
  }));
}

function sortByPrice(products) {
  return [...products].sort((a, b) => a.price - b.price);
}

const filteredProducts = filterProducts(
  products,
  "electronics",
  400,
  1200
);

const transformedProducts = transformProducts(products);

const sortedProducts = sortByPrice(products);

console.log("Filtered Products:");
console.log(filteredProducts);

console.log("Transformed Products:");
console.log(transformedProducts);

console.log("Sorted Products:");
console.log(sortedProducts);