const mongoose = require('mongoose');

const { Schema } = mongoose;

const classLevelSchema = new Schema(
    {
        name: {
            type: String,
            required: true,
        },
        description: {
            type: String,
        },
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'admin',
            required: true,
        },
        students:[
            {
            type: Schema.Types.ObjectId,
            ref: "student",
            },
        ],
        subjects: [
            {
                type: Schema.Types.ObjectId,
                ref: 'Subject',
            },
        ],
        teachers: [
            {
            type: Schema.Types.ObjectId,
            ref: "Teacher"
        }
        ]
    },
    { timestamps: true }
);

const ClassLevel = mongoose.model('ClassLevel', classLevelSchema);
module.exports = ClassLevel;