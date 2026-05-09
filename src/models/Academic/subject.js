const mongoose = require('mongoose');
const { Schema } = mongoose;

const subjectSchema = new Schema(
    {
        name: {
            type: String,        // ✅ Fix 1: removed stray ' after }
        },
        description: {
            type: String,
        },
        teacher: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Teacher',
        },
        academicYear: {
            type: Schema.Types.ObjectId,
            ref: 'AcademicYear',
            required: true,      // ✅ Fix 2: refquired → required
        },
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'admin',
            required: true,
        },
        duration: {
            type: String,        // ✅ Fix 3: string → String
            required: true,
            default: '3 months',
        },
    },
    { timestamps: true }
);                               // ✅ Fix 4: removed dangling },' after this line