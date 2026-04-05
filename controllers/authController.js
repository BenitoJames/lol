//authController
const bcrypt = require('bcrypt');
const User = require('../model/userModel');

// GET /login
exports.getLogin = (req, res) => {
    res.render('login');
};

// POST /login
exports.postLogin = async (req, res) => {
    const { identifier, password, rememberMe } = req.body;

    try {
        const user = await User.findOne({
            $or: [
                { email: identifier },
                { username: identifier }
            ]
        });

        if (!user) 
            return res.render('login', { error: 'User not found' });

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) 
            return res.render('login', { error: 'Incorrect password' });

        req.session.userId = user._id;
        req.session.userRole = user.role;
        req.session.username = user.username;

        if (rememberMe) {
            // keep session for 7 days
            req.session.cookie.maxAge = 7 * 24 * 60 * 60 * 1000;
        } else {
            // session expires when browser closes
            req.session.cookie.expires = false;
        }

        res.redirect('/profile');
    } catch (err) {
        console.error(err);
        res.status(500).send('Server error');
    }
};

// GET /register
exports.getRegister = (req, res) => {
    res.render('register');
};

// POST /register
exports.postRegister = async (req, res) => {
    const { username, email, password, confirmPassword, bio } = req.body;
    const avatarUrl = req.file 
    ? `/uploads/avatars/${req.file.filename}` 
    : '/assets/img/default-avatar.png';

    try {
        if (password !== confirmPassword) {
            return res.render('register', { error: 'Passwords do not match', username, email, bio });
        }

        const existingUser = await User.findOne({
            $or: [{ username }, { email }]
        });

        if (existingUser) {
            if (existingUser.username === username) {
                return res.render('register', { 
                    error: 'Username already taken', 
                    username, 
                    email, 
                   bio 
                });
            }

            if (existingUser.email === email) {
                return res.render('register', { 
                    error: 'Email already registered', 
                    username, 
                    email, 
                    bio 
                });
           }

            return res.render('register', { 
                error: 'User already exists', 
                username, 
                email, 
                bio 
            });
        }

        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        const newUser = new User({
            username,
            email,
            password: hashedPassword,
            bio,
            avatarUrl
        });

        await newUser.save();

        res.redirect('/login');
    } catch (err) {
        console.error(err);
        res.status(500).send('Server error');
    }
};