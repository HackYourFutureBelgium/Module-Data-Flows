let order = [
  { itemName: "Hot cakes", quantity: 1, unitPricePence: 232 },
  { itemName: "Apple Pie", quantity: 2, unitPricePence: 139 },
  { itemName: "Egg McMuffin", quantity: 1, unitPricePence: 280 },
  { itemName: "Sausage McMuffin", quantity: 1, unitPricePence: 300 },
  { itemName: "Hot Coffee", quantity: 2, unitPricePence: 100 },
  { itemName: "Hash Brown", quantity: 4, unitPricePence: 40 },
];
// Print the header row
console.log("QTY     ITEM                TOTAL");

// Initialize total order cost
let totalOrderCost = 0;

// Loop through each item using object destructuring
for (const { itemName, quantity, unitPricePence } of order) {
  // Calculate total price for the current item in pounds/dollars
  const itemTotal = (quantity * unitPricePence) / 100;

  // Add the item total to the overall order total
  totalOrderCost += itemTotal;

  // Print the formatted item row
  // Note: Using padEnd to match the spacing in the expected result
  const formattedQuantity = quantity.toString().padEnd(8, " ");
  const formattedName = itemName.padEnd(20, " ");
  const formattedPrice = itemTotal.toFixed(2);

  console.log(`${formattedQuantity}${formattedName}${formattedPrice}`);
}

// Print empty line and the final total cost
console.log("");
console.log(`Total: ${totalOrderCost.toFixed(2)}`);
