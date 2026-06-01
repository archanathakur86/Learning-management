const express = require('express');
const router = express.Router();

const {
    createCourse,
    getAllCourses,
    getCourseById,
    updateCourse,
    deleteCourse,
    enrollCourse,
    getAllUsers,
    deleteUser,
} = require('../controllers/courseController');
const { protect, restrictTo } = require('../middleware/authMiddleware');

router.get('/', getAllCourses);
router.get('/:id', getCourseById);

router.post('/:id/enroll', protect, restrictTo('user'), enrollCourse);

router.post('/', protect, restrictTo('admin'), createCourse);
router.patch('/:id', protect, restrictTo('admin'), updateCourse);
router.delete('/:id', protect, restrictTo('admin'), deleteCourse);

router.get('/admin/users', protect, restrictTo('admin'), getAllUsers);
router.delete('/admin/users/:id', protect, restrictTo('admin'), deleteUser);

module.exports = router;