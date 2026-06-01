const express = require('express');
const router = express.Router();
const multer = require('multer');
const { uploadAssignment, getMyAssignments } = require('../controllers/assignmentController');
const { protect } = require('../middleware/authMiddleware');

const storage = multer.diskStorage({});
const fileFilter = (req, file, cb) => {
    const allowed = ['image/jpeg', 'image/png', 'application/pdf'];
    if (allowed.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error('Only images and PDFs are allowed'), false);
    }
};
const upload = multer({ storage, fileFilter });

router.post('/:courseId', protect, upload.single('file'), uploadAssignment);
router.get('/', protect, getMyAssignments);

module.exports = router;