function verify(password) {
    if (password === null) return 'Password rejected';
    if (password.length < 8) return 'Password rejected';
    return 'Password accepted';
}

module.exports = verify;