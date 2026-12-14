const express = require("express")
const product_routes = require ("./routes/product_routes")

const app = express()

app.use("/products",product_routes )

const port = 3001
app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`)
})