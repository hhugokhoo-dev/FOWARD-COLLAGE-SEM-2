const express = require("express")

const product_controller = require ("../controllers/product_controller")
const auth = require ("../middleware/auth")

const router = express.Router()

router.use(express.json())

router.get("/",auth,product_controller.allProducts)
router.get("/:id",auth,product_controller.getProductsbyId)
router.post("/",product_controller.addNewProduct)
router.patch("/:id", auth,product_controller.updateProduct)
router.delete("/:id", product_controller.deleteProduct)



module.exports = router
