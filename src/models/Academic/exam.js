const mongoose = require('mongoose');
const academicYear = require('./academicYear');
const { Schema } = mongoose;

const examSchema = new Schema(
    {
        name: {
            type: String,
            required: true,
        },
        description: {
            type: String,
            required: true,
        },
        subject: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Subject',
            required: true,
        },
        classLevel: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'ClassLevel',
            required: true,
        },
        program: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Program',
            required: true,
        },
        passMark: {
            type: Number,
            ref: 'PassMark',
            required: true,
            default: 50,
        },
        totalMark: {
            type: Number,
            ref: 'TotalMark',
            required: true,
            default: 100,
        },
        academicTerm:{
            type: mongoose.Schema.Types.ObjectId,
            ref: 'AcademicTerm',
            required: true,


        },duration:{
            type: String,
            required: true,
            default: '90 minutes',
        },
        examDate:{
            type: Date,
            required: true,
        },
        examTime:{
            type: String,
            required: true,
            default: '2:00 PM',
        },
        examType:{
            type: String,
            required: true,
            default: 'Written',
        },
        examStatus:{
            type: String,
            required: true,
            default: 'Scheduled',
            enum: ['Scheduled', 'Ongoing', 'Completed', 'Cancelled'],
        },
        questions: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Question',
            }
        ],
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Teacher',
            required: true,

        },academicYear: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'AcademicYear',
            required: true,
        },
    },
    { timestamps: true }
);
const Exam = mongoose.model('Exam', examSchema);
module.exports = Exam;
