function sales(carsSold) {
    // empty object create for result count
    // keys are mark auto, value is total
    const totals = {};

    // loop through each car in array
    for (let i = 0; i < carsSold.length; i++) {
        const car = carsSold[i]; // current car

        const make = car.make; // mark auto (for example "Ford")
        const price = car.price; // price of car

        // check if the same mark already exists in the totals object
        if (totals[make]) {
            // if mark already exist - add price to total
            totals[make] += price;
        } else {
            // if mark does not exist yet - create new record with a price
            totals[make] = price;
        }   
    }
    // return obj with summ total of each mark
    return totals;
}

module.exports = sales;
