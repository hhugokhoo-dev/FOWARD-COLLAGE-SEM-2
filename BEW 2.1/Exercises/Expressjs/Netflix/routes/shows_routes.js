const express = require('express')
const showController = require ("../controllers/showsController")

const router = express.Router()

router.use(express.json())

router.post("/", showController.addNewShow)

router.put("/:id", showController.updateShow)

router.delete('/:id', showController.deleteShow)



module.exports = router