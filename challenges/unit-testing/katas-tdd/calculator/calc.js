function add(numbers) {
  if (numbers === '') return 0;

  return numbers
    .split(",")
    .map(Number)
    .filter(num => num <= 1000)
    .reduce((sum, num) =>  sum + num, 0);
}

module.exports = add;