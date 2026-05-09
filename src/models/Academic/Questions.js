const  mongoose = require('mongoose');
const { Schema } = mongoose;

const questionSchema = new Schema(
    {
        question: {
            type: String,
            required: true,
        },
        optionA: [
            {
                type: String,
                required: true,
            }
        ],
        optionB: [
            {
                type: String,
                required: true,
            }
        ],
        optionC: [
            {
                type: String,
                required: true,
            }
        ],
        optionD: [
            {
                type: String,
                required: true,
            }
        ],
        correctAnswer: {
            type: String,
            required: true,
        },
        isCorrect:{
            type: Boolean,
            default: false, 
        },
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Teacher',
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
        academicTerm: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'AcademicTerm',    
            required: true,
        },
        exam: {
            type: mongoose.Schema.Types.ObjectId,   
            ref: 'Exam',
            required: true,

        },        program: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Program',
            required: true,
        },        academicYear: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'AcademicYear',
            required: true,
        },
    },
    { timestamps: true }
);

const Question = mongoose.model('Question', questionSchema);
module.exports = Question;