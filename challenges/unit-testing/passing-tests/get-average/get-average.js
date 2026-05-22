// the input is an array of numbers and strings
// return the average of all the numbers
// be sure to exclude the strings

function average(numbers) {
    // filter the array, leaving only numbers
    // typeof item === "number" checks the element type
    // filters out strings and other data types
    const onlyNumbers = numbers.filter(item => typeof item === 'number');

    // If the array is empty after filtering, return 0
    // Avoid division by zero
    if (onlyNumbers.length === 0) {
        return 0;
    }

    // calculate the sum of all numbers using the reduce() method
    // reduce((accumulator, current) => accumulator + current, 0)
    // accumulator is the accumulated sum, current is the current element
    const sum = onlyNumbers.reduce((accumulator, current) => accumulator + current, 0);

    // divide the sum by the number of numbers to get the average
    return sum / onlyNumbers.length;
}

module.exports = average;

