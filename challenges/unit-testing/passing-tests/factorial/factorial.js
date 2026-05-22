// int is an integer
// a factorial is the product of all non-negative integers
// less than or equal to the iniital number.

// for example the factorial of 5 is 120
// 120 = 1 * 2 * 3 * 4 * 5

// calculate and return the factorial of int
// note: factorial of 0 is 1

function factorial(int) {
    // base case: the fct of 0 is 1
    // dat is a math rule that stops recursion
    if (int === 0) {
        return 1;
    }

    // if the number is negative, return undefined
    // fct is defined only for non-negative numbers
    if (int < 0 ) {
        return undefined;
    }

    // recursive case: n! = n × (n-1)!
    // multiply the current number by the factorial of the previous number
    // recursion continues until the base case (int === 0) is reached
    return int * factorial(int - 1);
}

module.exports = factorial;
