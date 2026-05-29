const sales = [
  { id: 1, region: 'North', product: 'A', amount: 100, month: 'Jan' },
  { id: 2, region: 'South', product: 'B', amount: 200, month: 'Jan' },
  { id: 3, region: 'North', product: 'A', amount: 150, month: 'Feb' },
  { id: 4, region: 'East', product: 'C', amount: 300, month: 'Feb' },
  { id: 5, region: 'South', product: 'B', amount: 250, month: 'Mar' },
  { id: 6, region: 'North', product: 'C', amount: 400, month: 'Mar' }
];


// TASK 1 & 2
// Group sales by region and calculate total amount

function groupByRegion(sales) {
  const grouped = {};

  sales.forEach(item => {
    if (!grouped[item.region]) {
      grouped[item.region] = 0;
    }

    grouped[item.region] += item.amount;
  });

  return grouped;
}

const regionSales = groupByRegion(sales);

console.log("Sales by Region:");
console.log(regionSales);



// TASK 3
// Find Top 3 Performing Products

function topProducts(sales) {
  const productTotals = {};

  sales.forEach(item => {
    if (!productTotals[item.product]) {
      productTotals[item.product] = 0;
    }

    productTotals[item.product] += item.amount;
  });

  const sortedProducts = Object.entries(productTotals);

  sortedProducts.sort((a, b) => b[1] - a[1]);

  return sortedProducts.slice(0, 3);
}

const top3Products = topProducts(sales);

console.log("\nTop 3 Products:");
console.log(top3Products);



// TASK 4
// Calculate Growth Trends (Monthly Sales)

function growthTrends(sales) {
  const monthlySales = {};

  sales.forEach(item => {
    if (!monthlySales[item.month]) {
      monthlySales[item.month] = 0;
    }

    monthlySales[item.month] += item.amount;
  });

  return monthlySales;
}

const monthlyGrowth = growthTrends(sales);

console.log("\nGrowth Trends:");
console.log(monthlyGrowth);