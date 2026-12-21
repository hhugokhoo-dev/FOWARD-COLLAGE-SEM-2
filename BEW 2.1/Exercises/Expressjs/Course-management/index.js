const express = require("express")
const mongoose = require("mongoose")
const Instructor_routes = require("./routes/Instructor-routes")
const Course_routes = require("./routes/Course_routes")
const app = express()
const PORT = 3000

app.use('/instructor',Instructor_routes)
app.use('/course',Course_routes)

mongoose
.connect("mongodb+srv://hhugokhoo_db_user:a2iqXmf2SQYrCfd7@b19-hugo.yl1qcgj.mongodb.net/Course-management")
.then(() => {
    console.log("MongoDB Connected")
    app.listen(PORT, async () => console.log(`Server is listening at http://localhost:${PORT}`))
})
.catch((e) => console.log(e))
