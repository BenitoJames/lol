//authRoutes
const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const multer = require('multer');
const { isGuest } = require('../middleware/authMiddleware');
const { validateRegister, validateLogin } = require('../middleware/validationMiddleware');

// Configure Multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'public/uploads/avatars'),
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + '.' + file.originalname.split('.').pop());
  }
});

const upload = multer({ storage });

router.get('/login', isGuest, authController.getLogin);
router.post('/login', validateLogin, authController.postLogin);

router.get('/register', isGuest, authController.getRegister);
router.post('/register', upload.single('avatar'), validateRegister, authController.postRegister);

router.get('/logout', (req, res) => { req.session.destroy(() => { res.redirect('/'); }); });

module.exports = router;