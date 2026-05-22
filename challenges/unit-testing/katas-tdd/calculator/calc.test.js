const add = require("./calc");

test("empty string returns 0", function () {
    expect(add("")).toBe(0);
});

test("single number returns the number", function () {
    expect(add("1")).toBe(1);
});

test("two numbers returns the sum of the numbers", function () {
    expect(add("1,2")).toBe(3);
});

test("three numbers returns the sum of the numbers", function () {
    expect(add("1,2,3")).toBe(6);
});

test("six numbers returns the sum of the numbers", function () {
    expect(add("1,2,3,4,5,6")).toBe(21);
});

test("ignore numbers greater than 1000", () => {
    expect(add("2,1021")).toBe(2);
});

