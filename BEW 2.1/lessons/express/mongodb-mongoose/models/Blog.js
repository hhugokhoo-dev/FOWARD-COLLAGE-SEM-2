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
    title: { 
	  type: String, 
	  required: true, 
    // cannot leave empty
  },
  slug: { 
    //网站里面的des：slug-example-shown.com
	  type: String, 
	  required: true, 
	  lowercase: true, 
  },
  published: { 
	  type: Boolean, 
	  default: false, 
  },
  author: { 
	  type: String, 
	  required: true, 
  },
  content: String,
  // u can still just specify date type if you do not plan to use more advanced validation 
  tags: [String],
  createdAt: { 
	  type: Date, 
	  default: () => Date.now(), 
	  immutable: true, 
  },
  updatedAt: Date,
  comments: [{ 
	  user: String, 
	  content: String, 
	  votes: Number 
   }]
});

blogSchema.pre('save',async function(){
  this.updatedAt= Date.now()
 
})

// remember schema is just a rule set, the on tht actually interacts with your database is actually the model
const Blog= mongoose.model("Blog",blogSchema)
module.exports = Blog