// const mongoose = require("mongoose")
// const {Schema, model} = mongoose;
// //the long way = 2 lines

//The shorter way
// const { Schema, model } = require("mongoose");

// const blogSchema = new Schema({
//   title: String,
//   slug: String,
//   published: Boolean,
//   author: String,
//   content: String,
//   tags: [String],
//   createdAt: Date,
//   updatedAt: Date,
//   comments: [{ user: String, content: String, votes: Number }]
// });

// const Blog= model("Blog",blogSchema)
// model.exports=Blog

//--------------------------------------------------

//another way to do this
const mongoose = require("mongoose");
// sometimes pp will write their code like this

const blogSchema = new mongoose.Schema({
  title: String,
  slug: String,
  published: Boolean,
  author: String,
  content: String,
  tags: [String],
  // array of string 
  createdAt: Date,
  updatedAt: Date,
  comments: [{ user: String, content: String, votes: Number }]
});

// use "mongoose.model" so the one on top you should use 
const Blog= mongoose.model("Blog",blogSchema)
module.exports = Blog