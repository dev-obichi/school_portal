const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema(
    {
        firstName:        { type: String, required: true },
        lastName:         { type: String, required: true },
        email:            { type: String, required: true, unique: true },
        dateOfBirth:      { type: Date,   required: true },
        gender:           { type: String, enum: ['Male', 'Female'], required: true },
        password:         { type: String, required: true, minlength: 6 },
        studentId: {
            type: String,
            required: true,
            unique: true,
            default: function () {
                return (
                    'STD-' +
                    Math.floor(100 + Math.random() * 900) +
                    Date.now().toString().slice(2, 4) +
                    this.firstName.split(' ').map(n => n[0]).join('').toUpperCase() +
                    this.lastName.split(' ').map(n => n[0]).join('').toUpperCase()
                );
            },
        },
        isWithdrawn:  { type: Boolean, default: false },
        isSuspended:  { type: Boolean, default: false },
        role:         { type: String,  default: 'student' },
        classLevels: [{ type: mongoose.Schema.Types.ObjectId, ref: 'ClassLevel', required: true }],
        currentClassLevel: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'ClassLevel',
        },
        academicYear: { type: mongoose.Schema.Types.ObjectId, ref: 'AcademicYear', required: true },
        dateAdmitted: { type: Date, default: Date.now },
        // ✅ Fixed: added missing curly braces
        examResults:  [{ type: mongoose.Schema.Types.ObjectId, ref: 'ExamResult' }],
        program:      { type: mongoose.Schema.Types.ObjectId, ref: 'Program', required: true },
        isPromotedToLevel200: { type: Boolean, default: false },
        isPromotedToLevel300: { type: Boolean, default: false },
        isPromotedToLevel400: { type: Boolean, default: false },
        isGraduated:   { type: Boolean, default: false }, // ✅ Fixed typo
        graduatedDate: { type: Date,    default: null },
        behavioralRecords: [{ type: mongoose.Schema.Types.ObjectId, ref: 'BehavioralRecord' }],
    },
    { timestamps: true }
);

const Student = mongoose.model('Student', studentSchema);
module.exports = Student;