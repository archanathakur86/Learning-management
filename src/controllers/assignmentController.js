const Assignment = require('../models/Assignment');
const {cloudinary} = require('../config/cloudinary');

const uploadAssignment = async (req, res) => {
    try {
        if(!req.file) {
            return res.status(400).json({ success: false, message: 'Please upload a file' });
        }
        const result = await cloudinary.uploader.upload(req.file.path, {
            resource_type: 'auto',
            folder: 'ngskillforge/assignments',
        });
        const assignment = await Assignment.create({
            user: req.user.id,
            course: req.params.courseId,
            fileUrl: result.secure_url,
            fileType: req.file.mimetype,
            publicId: result.public_id,
        });
        res.status(201).json({ success: true, assignment });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
};
const getMyAssignments = async (req, res) => {
    try {
        const assignments = await Assignment.find({ user: req.user.id })
            .populate('course', 'title');
        res.status(200).json({ success: true, total: assignments.length, assignments });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
};
module.exports = { uploadAssignment, getMyAssignments };