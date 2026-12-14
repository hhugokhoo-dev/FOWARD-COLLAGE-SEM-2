const express = require ("express")
const product_controller = require ("../controllers/product_controller")

const router = express.Router()

router.get("/", product_controller.getAllProducts)
router.get("/:id", product_controller.getProductsById)
router.post("/", product_controller.updateProduct)
router.delete("/:id", product_controller.deleteProduct)


module.exports = router