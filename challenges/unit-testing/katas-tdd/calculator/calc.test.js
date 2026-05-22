const add = require("./calc");

test("empty string returns 0", function () {
    expect(add("")).toBe(0);
});

test("single number returns the number", function () {
    expect(add("1")).toBe(1);
});