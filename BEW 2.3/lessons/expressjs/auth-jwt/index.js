const express = require("express")
const user_routes = require("./routes/user_routes")
const mongoose = require("mongoose")
require("dotenv").config()

const app = express()
const PORT = 3000

app.use(express.json())
app.use("/user", user_routes)



mongoose
    .connect(process.env.MONGO_DB_URI)
    .then(() => {
        console.log("MongoDB Connected")
        app.listen(PORT, () => {
            console.log(`Server is running at http://localhost:${PORT}`)
        })
    })
    .catch(err => console.log(err))