function add(numbers) {
  if (numbers === '') return 0;

  const nums = numbers.split(',').map(Number);
  const negatives = nums.filter(num => num < 0);

  if (negatives.length > 0) {
    throw new Error(`negatives not allowed: ${negatives.join(', ')}`);
  }

  return nums
    .filter(num => num <= 1000)
    .reduce((sum, num) =>  sum + num, 0);
}

module.exports = add;