function convertToOldRoman(n) {
  const numerals = [
    [1000, "M"],
    [500, "D"],
    [100, "C"],
    [50, "L"],
    [10, "X"],
    [5, "V"],
    [1, "I"]
  ];

  let result = "";
  for (let [value, symbol] of numerals) {
    while (n >= value) {
        result += symbol;
      n -= value;
    }
  }
  return result;
}

module.exports = convertToOldRoman;
