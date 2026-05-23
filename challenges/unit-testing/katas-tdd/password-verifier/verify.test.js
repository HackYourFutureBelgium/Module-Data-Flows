const verify = require('./verify');

test('rejects password shorter than 8 char', () => {
    expect(verify('short')).toBe('Password rejected');
});

test('accepts password with 8 or more characters', () => {
  expect(verify('longenough')).toBe('Password accepted');
});

test('rejects null password', () => {
    expect(verify(null)).toBe('Password rejected');
});
