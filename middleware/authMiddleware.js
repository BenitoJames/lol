function isAuthenticated(req, res, next) {
    if (req.session.userId) {
        return next();
    }
    res.redirect('/login');
}

function isGuest(req, res, next) {
    if (!req.session.userId) {
        return next();
    }
    res.redirect('/profile');
}

function isOwner(req, res, next) {
    if (req.session.userRole === 'owner') {
        return next();
    }
    res.status(403).send('Forbidden: Owners only');
}

module.exports = {
    isAuthenticated,
    isGuest,
    isOwner
};