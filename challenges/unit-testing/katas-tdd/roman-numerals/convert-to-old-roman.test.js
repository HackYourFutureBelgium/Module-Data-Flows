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

test('returns X for 10', () => {
  expect(convertToOldRoman(10)).toBe('X');
});

test('returns II for 2', () => {
  expect(convertToOldRoman(2)).toBe('II');
});

test('returns XVIII for 18', () => {
  expect(convertToOldRoman(18)).toBe('XVIII');
});

test('returns XXII for 22', () => {
  expect(convertToOldRoman(22)).toBe('XXII');
});


