const mongoose = require("mongoose")

mongoose 
.connect("mongodb+srv://hhugokhoo_db_user:a2iqXmf2SQYrCfd7@b19-hugo.yl1qcgj.mongodb.net/")
.then(()=> console.log("MongoDB Connected"))
.catch(err => console.log(err))