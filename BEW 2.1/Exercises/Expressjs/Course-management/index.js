require("dotenv").config()
const express = require("express")
const mongoose = require("mongoose")
const Instructor_routes = require("./routes/Instructor-routes")
const Course_routes = require("./routes/Course_routes")
const app = express()
const PORT = 3000

app.use('/instructor',Instructor_routes)
app.use('/course',Course_routes)

mongoose
.connect(process.env.MONGO_DB_URI)
.then(() => {
    console.log("MongoDB Connected")
    app.listen(PORT, async () => console.log(`Server is listening at http://localhost:${PORT}`))
})
.catch((e) => console.log(e))
