// import the express module
const express = require("express")
const apiRoutes = require("./routes/api")

// create an instance of express
const app = express()

// TYPE OF BUILDING MIDDLEWARE
// allow express app to accept incoming body as json
// app.use(express.json())

app.use(express.urlencoded({ extended: true }))

// WILL COME OUT IN EXAM
app.use(express.static("public"))
// useful if your express app only serve files

// define a middleware function
app.use((req, res, next) => {
    console.log(`Request method ${req.method}, Request URL: ${req.url}`)
    next()
})

app.use((req, res, next) => {
    console.log("Middleware 1")
    next()
})

app.use((req, res, next) => {
    console.log("Middleware 2")
    next()
})

// Application Level Middleware
app.use((req, res, next) => {
    console.log("Time: ", Date.now())
    next()
})
/*
    - this middleware is application level
    - because its written at the root app file
    - will run no matter what route is being accessed
*/

// req - what comes in
// res - what goes out

// Error Handling Middleware
app.use((err, req, res, next) => {
    console.error(err.stack)
    res.status(500).send("Something broke!")
    // res.status(503).send("Something broke!")
})

app.get("/error", (req, res, next) => {
    // res.status(503).send("Error")
    const err = new Error("Oh no! Something went wrong!")
    next(err)
})

// define a route
app.get('/', (req, res) => {
    res.send("Home Page Route")
})

app.get('/hello', (req, res) => {
    res.send("This is with /hello")
})

app.post('/', (req, res) => {
    res.send(`Message received: ${req.body.msg}`)
})

// route parameters
app.get('/users/:userId', (req, res) => {
    res.send(`User ID: ${req.params.userId}`)
})

// use api
app.use("/api", apiRoutes)

// start the server
const port = 3001
app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`)
})