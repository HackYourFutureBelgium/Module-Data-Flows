const verify = require('./verify');

test('rejects password shorter than 8 char', () => {
    expect(verify('short')).toBe('Password rejected');
});

test('accepts password with 8 or more characters', () => {
    expect(verify('Longenough1')).toBe('Password accepted');
});

test('rejects null password', () => {
    expect(verify(null)).toBe('Password rejected');
});

test('rejects password without uppercase letter', () => {
    expect(verify('lowercase')).toBe('Password rejected');
});

test('accepts password with uppercase letter', () => {
    expect(verify('Uppercase2')).toBe('Password accepted');
});

test('rejects password without a number', () => {
  expect(verify('NoNumbersHere')).toBe('Password rejected');
});

test('accepts valid password with number', () => {
  expect(verify('Valid1Password')).toBe('Password accepted');
});