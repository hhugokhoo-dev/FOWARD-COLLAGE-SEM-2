/*

Steps
1.    Write the import statements and create the express app
2.    Use the router imported at root path ('/')
3. 
3.    Start the app → .listen (?)
*/


const express = require("express")
const route = require ("./routes/route")

const app = express()

app.use("/", route)

const port = 3002
app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`)
})