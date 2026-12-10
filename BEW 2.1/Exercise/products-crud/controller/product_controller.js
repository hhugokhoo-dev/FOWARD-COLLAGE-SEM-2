let products =[
	{ id: 101, name: "Wireless Mouse", price: 79.90, stock: 25 },
	{ id: 102, name: "Mechanical Keyboard", price: 199.00, stock: 10 },
	{ id: 103, name: "USB-C Hub", price: 59.50, stock: 0 }
]

exports.getAllProducts = (req,res) => {
    res.json(products)
}

exports.getProductsById = (req,res) => {
    const productId = req.params.id
    const product = products.find(p => p.id == productId)
     res.json(product)
}

exports.addNewProduct = (req,res) => {
    const newProduct = req.body
    products.push(newProduct)
    //pushing entire thing into let products
    res.status(201).json(newProduct)
}

// Update product by ID
exports.updateProduct = (req, res) => {
    const productId = req.params.id // Coming from your request url -> /:id
    const product = products.find(p => p.id == productId) // Find the product that matches the ID and assigns that product to a new variable
    if(!product){
        return res.status(404).json({ message: "Product not found" })
    } // If no such product, return 404
    const { name, price, stock } = req.body // Destructuring what is inside the body
    // If you are confused, reference BEW 2.2 -> modern_javascript -> destructuring.js

    // Replacing the values of whatever exists in the body
    if(name !== undefined) product.name = name
    if(price !== undefined) product.price = price
    if(stock !== undefined) product.stock = stock

    res.json(product)
}

// Delete product by ID
exports.deleteProduct = (req, res) => {
    const productId = req.params.id // Coming from your request url -> /:id
    const index = products.findIndex(p => p.id == productId) // Get the index of the product you are trying to find
    if(index === -1){
        return res.status(404).json({ message: "Product not found" })
    } // If there is no such product, return 404

    const deletedProduct = products.splice(index, 1)[0] // .splice modifies the existing array, by replacing whatever is at the specified index
    // In this case, instead of replacing, it is removing 1 item starting from the index specified.
    // You get the index from line 42
    // After you splice and delete it, use [0] to retain it, and pass it back as a new variable, see this at the start of line 47 -> "const deletedProduct"
    res.json({ message: "Product deleted", deletedProduct: deletedProduct, newProducts: products}) // Outputs 3 items -> the message, the deleted product that was retained as a variable in line 47, and also the new array of products after deletion.
}




