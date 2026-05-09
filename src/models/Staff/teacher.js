const mongoose = require('mongoose'); // Fix 1: corrected typo

const teacherSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
        },
        password: {
            type: String,
            required: true,
            minlength: 6,
        },
        dateEmployed: {
            type: Date,
            required: true,
        },
        teacherId: {
            type: String,
            required: true,
            unique: true,
            default: function () {
                return (
                    'TCH-' +
                    Math.floor(100 + Math.random() * 900) +
                    Date.now().toString().slice(2, 4) +
                    this.name.split(' ').map(name => name[0]).join('').toUpperCase() // Fix 5: removed space in this.name
                );
            },
        },
        isWithdrawn: {
            type: Boolean,
            default: false,
        },
        isSuspended: {
            type: Boolean,
            default: false,
        },
        role: {
            type: String,
            default: 'teacher',
        },
        subject: [ // Fix 6: changed to an array
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Course',
            }
        ],
        applicationStatus: {
            type: String,
            enum: ['pending', 'approved', 'rejected'],
            default: 'pending',
        },
        program: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Program',
            required: true,
        },
        classLevels: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'ClassLevel',
            }
        ],
        academicYear: { // Fix 2: moved inside the fields object
            type: mongoose.Schema.Types.ObjectId,
            ref: 'AcademicYear',
            required: true,
        },
        examsCreated: [ // Fix 2: moved inside the fields object
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Exam',
            }
        ],
        createdBy: { // Fix 2: moved inside the fields object
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Admin',
            required: true,
        },
        academicTerm: { // Fix 2: moved inside the fields object
            type: mongoose.Schema.Types.ObjectId,
            ref: 'AcademicTerm',
            required: true,
        },
    },
    { timestamps: true } // Fix 3: moved to second argument position
); // Fix 4: removed extra stray `}` and `);`

const Teacher = mongoose.model('Teacher', teacherSchema); // Fix 1: corrected typo
module.exports = Teacher;