const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');

const createCourse = async (req, res) => {
    try {
        const { title, description, price, category } = req.body;
        if (!title || !description) {
            return res.status(400).json({ success: false, message: 'Title and description are required' });
        }
        const course = await Course.create({
            title,
            description,
            price: price || 0,
            category,
            instructor: req.user.id,
        });
        res.status(201).json({ success: true, course });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
};
const getAllCourses = async (req, res) => {
    try {
        const { page = 1, limit = 5, search, sort } = req.query;
        const query = {};
        if (search) {
            query.$or = [
                { title: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } },
            ];
        }
        const sortOption = sort === 'latest' ? { createdAt: -1 } : { createdAt: 1 };
        const courses = await Course.find(query)
            .sort(sortOption)
            .skip((page - 1) * limit)
            .limit(Number(limit))
            .populate('instructor', 'name email');
        const total = await Course.countDocuments(query);
        res.status(200).json({
            success: true,
            total,
            page: Number(page),
            pages: Math.ceil(total / limit),
            courses,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
};
const getCourseById = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id).populate('instructor', 'name email');
        if (!course) {
            return res.status(404).json({ success: false, message: 'Course not found' });
        }
        res.status(200).json({ success: true, course });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
};
const updateCourse = async (req, res) => {
    try {
        const course = await Course.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!course) {
            return res.status(404).json({ success: false, message: 'Course not found' });
        }
        res.status(200).json({ success: true, course });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
};
const deleteCourse = async (req, res) => {
    try {
        const course = await Course.findByIdAndDelete(req.params.id);
        if (!course) {
            return res.status(404).json({ success: false, message: 'Course not found' });
        }

        res.status(200).json({ success: true, message: 'Course deleted successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
};
const enrollCourse = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);
        if (!course) {
            return res.status(404).json({ success: false, message: 'Course not found' });
        }
        const alreadyEnrolled = await Enrollment.findOne({
            user: req.user.id,
            course: req.params.id,
        });
        if (alreadyEnrolled) {
            return res.status(400).json({ success: false, message: 'Already enrolled in this course' });
        }
        const enrollment = await Enrollment.create({
            user: req.user.id,
            course: req.params.id,
        });
        res.status(201).json({ success: true, message: 'Enrolled successfully', enrollment });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
};
const getAllUsers = async (req, res) => {
    try {
        const User = require('../models/User');
        const users = await User.find({ isVerified: true });
        res.status(200).json({ success: true, total: users.length, users });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
};
const deleteUser = async (req, res) => {
    try {
        const User = require('../models/User');
        const user = await User.findByIdAndDelete(req.params.id);
        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }
        res.status(200).json({ success: true, message: 'User deleted successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
};
module.exports = { createCourse, getAllCourses, getCourseById, updateCourse, deleteCourse, enrollCourse, getAllUsers, deleteUser };