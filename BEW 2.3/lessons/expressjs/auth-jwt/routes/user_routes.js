const express = require("express")
const user_controller = require("../controllers/user_controller")
const auth = require("../middlewares/auth")

const router = express.Router()

router.use(express.json())


router.get("/me", auth, user_controller.me)
// inject 2 function into the route 
// 1) auth , 2) user_controller.me
// In this case , auth is the middleware and user_controller is the final function
// Inside auth which is the default function inside  auth.js file , you use next() -> 
// To trigger it and go the next function , which is user_controller.me 

router.post("/register", user_controller.register)
router.post("/login", user_controller.login)

module.exports = router