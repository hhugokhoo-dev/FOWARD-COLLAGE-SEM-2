const express = require('express')
const mongoose = require('mongoose')

const app = express()

mongoose
.connect("mongodb+srv://hhugokhoo_db_user:a2iqXmf2SQYrCfd7@b19-hugo.yl1qcgj.mongodb.net/mongoose-blog")

.then(()=> {
    console.log("MongoDB Connected")
    app.listen(prompt,() => console.log('Server is listening at https://localhost:${PORT}'))
})
.catch((e)=> console.log(e))