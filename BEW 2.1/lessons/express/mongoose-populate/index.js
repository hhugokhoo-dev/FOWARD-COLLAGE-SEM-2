const express = require("express");
const mongoose = require("mongoose");
const Blog = require("./models/Blog");
const Comment = require("./models/Comments")

const app = express();
const PORT = 3000;

const getAllBlog = async () => {
    const blogPost = await Blog.findById("6b21ef4efd60898de66046cd").populate("comments")
    //                                                                  connect diff
    console.log(blogPost)
}

const saveNewBlog = async () =>{
    const newBlogWithError = new Blog({
        title:123
    })
    newBlogWithError.save()
    .then(()=> console.log("Blog post saved !"))
    .catch(e => console.log(e))
}

const findBlogWithError = async () =>{
    try{
    const blogWithError = await Blog.findOne({title:" Non-eExistent Article"})
    console.log(blogWithError)
    }catch(err) {
        console.log(err)
    }
}

mongoose
  .connect(
    "mongodb+srv://hhugokhoo_db_user:a2iqXmf2SQYrCfd7@b19-hugo.yl1qcgj.mongodb.net/mongoose_population"
  )
  .then(() => { 
    console.log("MongoDB Connected");
    app.listen(PORT, () => {
      getAllBlog()
      saveNewBlog()
      findBlogWithError()
      console.log(`Server is listening at http://localhost:${PORT}`);
    });
  })
  .catch((e) => console.log(e));
