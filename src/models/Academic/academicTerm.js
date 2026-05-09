const mongoose = require('mongoose');
const { Schema } = mongoose;

const academicTermSchema = new Schema(
    {
        name: {
            type: String,
            required: true,
        },
        description: {
            type: String,
        },
        duration: {
            type: String,
            required: true,
        },
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'admin',
            required: true,
        },
    },
    { timestamps: true }
);
const AcademicTerm = mongoose.model('AcademicTerm', academicTermSchema);
module.exports =  AcademicTerm;