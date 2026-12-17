const {Schema, model} = require("mongoose")

const instructorSchema = new Schema({
title:{
    type:String,
    required:true
},

qualification:String,
profile:String,
courseTaught:{
    type: Number,
    default:0
},

})

const Instructor = model("Instructor",
    instructorSchema
)

module.exports = Instructor