let convertToOldRoman = require("./convert-to-old-roman");

test("returns I if passed 1 as an argument", function () {
  expect(convertToOldRoman(1)).toBe('I');
  // Arrange
  // Act
  // Assert
});

test("returns V if passed 5", function () {
  expect(convertToOldRoman(5)).toBe("V");
});


