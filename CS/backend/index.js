const express = require("express")
const mongoose = require("mongoose")
require("dotenv").config()
const venue_route = require("./routes/venue_route")

const app = express()
const PORT = 3000

app.use(express.json())
app.use("/venues", venue_route)

mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("MongoDB Connected")
        app.listen(PORT, () => console.log(`Server is running at http://localhost:${PORT}`))
    })
    .catch((err) => console.log(err))