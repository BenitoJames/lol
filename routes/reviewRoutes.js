//reviewRoutes

const express = require('express');
const router = express.Router();
const multer = require('multer');
const fs = require('fs');
const path = require('path');
const reviewController = require('../controllers/reviewController');
const { toggleBookmark } = require('../controllers/bookmarkController'); // bookmark logic
const { isAuthenticated } = require('../middleware/authMiddleware');

// Upload folder path
const uploadPath = path.join(__dirname, '../uploads/reviews');

// Create folder if it doesn't exist
if (!fs.existsSync(uploadPath)) {
    fs.mkdirSync(uploadPath, { recursive: true });
}

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadPath);
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname);
    }
});

const upload = multer({ storage });

// GET /review/create/:establishmentId
router.get('/create/:establishmentId', isAuthenticated, reviewController.getCreateReviewPage);

// POST /review/create/:establishmentId
router.post('/create/:establishmentId', isAuthenticated, upload.array('images', 5), reviewController.createReview);

// GET /review/create/:reviewId
router.get('/edit/:reviewId', isAuthenticated, reviewController.getEditReviewPage);

// POST /review/edit/:reviewId
router.post('/edit/:reviewId', isAuthenticated, upload.array('images', 5), reviewController.editReview);

// POST /review/delete/:reviewId
router.post('/delete/:reviewId', isAuthenticated, reviewController.deleteReview);

// POST /bookmark/:establishmentId
router.post('/bookmark/:establishmentId', isAuthenticated, toggleBookmark);

module.exports = router;