const verify = require('./verify');

test('rejects password shorter than 8 char', () => {
    expect(verify('short')).toBe('Password rejected');
});
