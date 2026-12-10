const mongoose = require("mongoose")
const Blog = require("./models/Blog")

mongoose 
.connect("mongodb+srv://hhugokhoo_db_user:a2iqXmf2SQYrCfd7@b19-hugo.yl1qcgj.mongodb.net/mongoose-blog")
.then(()=> console.log("MongoDB Connected"))
.catch(err => console.log(err))


const saveNewBlog = async () => {
const article = new Blog({
  title: 'Awesome Post!',
  slug: 'awesome-post',
  published: true,
  content: 'This is the best post ever',
  tags: ['featured', 'announcement'],
});
await article.save();

}

saveNewBlog()