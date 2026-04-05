function validateRegister(req, res, next) {
    const { username, email, password, confirmPassword } = req.body;

    if (!username || !email || !password || !confirmPassword) {
        return res.render('register', { error: 'All fields are required' });
    }

    if (password.length < 6) {
        return res.render('register', { error: 'Password must be at least 6 characters' });
    }

    if (password !== confirmPassword) {
        return res.render('register', { error: 'Passwords do not match' });
    }

    next();
}

function validateLogin(req, res, next) {
    const { identifier, password } = req.body;

    if (!identifier || !password) {
        return res.render('login', { error: 'All fields are required' });
    }

    next();
}

module.exports = {
    validateRegister,
    validateLogin
};