let convertToNewRoman = require("./convert-to-new-roman");

test("returns I for 1", () => {
  expect(convertToNewRoman(1)).toBe("I");
});

test("returns IV for 4", () => {
  expect(convertToNewRoman(4)).toBe("IV");
});

test("returns IX for 9", () => {
  expect(convertToNewRoman(9)).toBe("IX");
});

test("returns XIV for 14", () => {
  expect(convertToNewRoman(14)).toBe("XIV");
});

test("returns XLIV for 44", () => {
  expect(convertToNewRoman(44)).toBe("XLIV");
});

test("returns XCIX for 99", () => {
  expect(convertToNewRoman(99)).toBe("XCIX");
});

test("returns CD for 400", () => {
  expect(convertToNewRoman(400)).toBe("CD");
});

test("returns CMXLIV for 944", () => {
  expect(convertToNewRoman(944)).toBe("CMXLIV");
});
