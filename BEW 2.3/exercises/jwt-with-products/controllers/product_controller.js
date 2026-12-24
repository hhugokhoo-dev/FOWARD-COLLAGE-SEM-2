const Product = require("../models/Product")

exports.allProducts = async (req, res) => {
    res.json(await Product.find())
}

exports.getProductsbyId = async (req, res) => {
    res.json(await Product.findById(req.params.id))
}

exports.addNewProduct = async (req,res) => {
    const newProduct = new Product(req.body)
    await newProduct.save()
    res.json(newProduct)
     
}


exports.updateProduct = async (req, res) =>{
    const productId = req.params.id
    const product = await Product.findById(productId)

if (product === null) return res.status(404).json({ message: "Product not found" })

    const {name, description, price, category, inStock, imageUrl}= req.body

    if(name !== undefined) product.name = name
    if(description !== undefined) product.description = description
    if(price !== undefined) product.price = price
    if(category !== undefined) product.category = category
    if(inStock !== undefined) product.inStock = inStock
    if(imageUrl !== undefined) product.imageUrl = imageUrl



   await product.save()
    res.json (product)

}

exports.deleteProduct = async (req,res) =>{
const productId = req.params.id
const product = await Product.findByIdAndDelete(productId)
const remainingProduct = await Product.find() 
const response ={ message: "Product deleted", deletedProduct:product,
     remainingProduct: remainingProduct}
    // if (show ===     null) return res.status(404).json({ message: "Show not found" })
        // same anot   nothing
    // res.json({ message: "Show deleted" })
    res.json(response)

}