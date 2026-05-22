const add = require("./calc");

test("empty string returns 0", function () {
    expect(add("")).toBe(0);
});
