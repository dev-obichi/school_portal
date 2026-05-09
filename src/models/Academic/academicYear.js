const { required } = require('joi');
const mongoose = require('mongoose');

const academicYearSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },
        startDate: {
            type: Date,
            required: true,
        },
        endDate: {
            type: Date,
            required: true,
        },
        isCurrent: {
            type: Boolean,
            default: false,
        },
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'admin',
            required: true,
        },
        students: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Student',
            }
        ],
        teachers: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Teacher',
            }
        ],
        //Finance
        //Librarian
    },
    { timestamps: true }
);

module.exports = mongoose.model('AcademicYear', academicYearSchema);