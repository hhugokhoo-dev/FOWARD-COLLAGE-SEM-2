const express = require("express");
const mongoose = require("mongoose");
const Blog = require("./models/Blog");

const app = express();
const PORT = 3000;

const getAllBlog = async () => {
    const blogPost = await Blog.findById("6b20db25fd60898de66046c5").populate("comments")
    console.log(blogPost)
}

mongoose
  .connect(
    "mongodb+srv://hhugokhoo_db_user:a2iqXmf2SQYrCfd7@b19-hugo.yl1qcgj.mongodb.net/mongoose_population"
  )
  .then(() => {
    console.log("MongoDB Connected");
    app.listen(PORT, () => {
      getAllBlog()
      console.log(`Server is listening at http://localhost:${PORT}`);
    });
  })
  .catch((e) => console.log(e));
