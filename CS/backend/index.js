const express = require("express")
const mongoose = require("mongoose")
require("dotenv").config()
const cors = require("cors")
const venue_route = require("./routes/venue_route")
const event_route = require("./routes/event_route")
const user_route = require ("./routes/user_route")
const booking_route = require("./routes/booking_route")

const app = express()
const PORT = 3000

app.use(cors())
app.use(express.json())
app.use("/venues", venue_route)
app.use("/events", event_route)
app.use("/user",user_route)
app.use("/bookings", booking_route)
app.use((req, res) => {
    res.status(404).json({ error: "Route not found" })
})

mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("MongoDB Connected")
        app.listen(PORT, () => console.log(`Server is running at http://localhost:${PORT}`))
    })
    .catch((err) => console.log(err))