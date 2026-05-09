const mongoose = require('mongoose');

const programSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },
        description: {
            type: String,
            required: true,
        },
        duration: {
            type: Number,
            required: true,
            default: 4,
        },
        code: {
            type: String,
            default: function () {
                return (
                    this.name
                        .split(' ')
                        .map((name) => name[0])
                        .join('')
                        .toUpperCase() +
                    Math.floor(10 + Math.random() * 90) +
                    Math.floor(10 + Math.random() * 90)
                );
            },
        },
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'admin',
            required: true,
        },
        teachers: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Teacher',
            },
        ],
        students: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Student',
            },
        ],
        subjects: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Course',
            },
        ],
    },
    { timestamps: true }
);

const Program = mongoose.model('Program', programSchema);

module.exports = Program;