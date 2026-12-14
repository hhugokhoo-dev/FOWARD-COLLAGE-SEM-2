const mongoose = require("mongoose")
const Blog = require("./models/Blog")
//block import from models file

mongoose 
.connect("mongodb+srv://hhugokhoo_db_user:a2iqXmf2SQYrCfd7@b19-hugo.yl1qcgj.mongodb.net/mongoose-blog")
.then(()=> console.log("MongoDB Connected"))
.catch(err => console.log(err))


const saveNewBlog = async () => {
const article = new Blog({
//create a new block obj 

  title: 'Awesome Post!',
  slug: 'awesome-post',
  published: true,
  content: 'This is the best post ever',
  tags: ['featured', 'announcement'],
});
await article.save();

}

const getAllBlogs = async () => {
const allArticles = await Blog.find({})
console.log(allArticles)

}
getAllBlogs()

const getFirstArticle = async () => {
const firstArticle = await Blog.findOne({});
console.log(firstArticle);
}
getFirstArticle()
// saveNewBlog()

const getOneBlogById = async () => {
const article = await Blog.findById("6b1a173f05c54e38a0d172ee")
  console.log(article)
}

getOneBlogById()

const updateBlogById = async () => {
  const article = await Blog.findById("6b1a173f05c54e38a0d172ee")
  if (!article) {
    console.log("Blog not found")
    return
  }
  article.title = "The Most Awesomest Post!!"
  await article.save()
  console.log(article)
}
updateBlogById()



const deleteBlog = async () =>{
  const article = await Blog.findByIdAndDelete ("6b1a173f05c54e38a0d172ee")
  console.log(article)
}

const deleteManyBlog = async () =>{
const deletedBlogs = await Blog.deleteMany({title:"Awesome Post!"})
console.log(deletedBlogs)
}

deleteManyBlog()

const createError = async () => {
  try {
    const errorBlog = new Blog({
      title: "sdw",
      slug: "This-Is-A-New!",
      author: "Morgan",
    })
    await errorBlog.save()
    console.log(errorBlog)
  } catch (err) {
    console.log(err.message)
  }
}

createError()
// saveNewBlog();
// getAllBlogs()
// getFirstArticle();
// getBlogById()
// updateBlog()
// deleteBlog()
// deleteManyBlogs()