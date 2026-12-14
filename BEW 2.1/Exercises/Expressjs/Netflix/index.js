
const express = require('express')
const mongoose = require('mongoose')

const showRoutes = require('./routes/shows_routes')

const app = express()
const PORT = 3000

app.use(express.json())
app.use('/shows', showRoutes)

mongoose
.connect("mongodb+srv://hhugokhoo_db_user:a2iqXmf2SQYrCfd7@b19-hugo.yl1qcgj.mongodb.net/netflix")
.then(() => {
    console.log("MongoDB Connected")
    app.listen(PORT, () => console.log(`Server is listening at http://localhost:${PORT}`))
})
.catch((e) => console.log(e))
// //catch the error then show it 