const { string } = require('joi');
const mongoose = require('mongoose');
const { Schema } = mongoose;

const examResultsSchema = new Schema(
    {
        student: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Student',
            required: true,
        },
        exam: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Exam',
            required: true,
        },
        score: {
            type: Number,
            required: true,
        },
        grade: {
            type: String,
            required: true,
        },
        passMark: {
            type: Number,
            required: true,
            default: 50,
        },
        isPassed: {
            type: Boolean,
            default: false,
        },
        //failed/passed
        status:{
            type:string,
            required:true,
            enum:['failed','passed'],
            default:'failed',
        },
        //Excellent/Good?poor
        remarks:{
            type:string,
            required:true,
            enum:['Excellent','Good','poor'],
            default:'poor',
        },
        position:{
            type:Number,
            required:true,
        },
        classLevel:{
            type:mongoose.Schema.Types.ObjectId,
            ref:'ClassLevel',
        },
        academicTerm:{
            type:mongoose.Schema.Types.ObjectId,
            ref:'AcademicTerm',
            required:true,
        },
        academicYear:{
            type:mongoose.Schema.Types.ObjectId,
            ref:'AcademicYear',
            required:true,
        },
        isPublished:{
            type:Boolean,
            default:false,

    },
},
    { timestamps: true }
);

const ExamResults = mongoose.model('ExamResults', examResultsSchema);
module.exports = ExamResults;