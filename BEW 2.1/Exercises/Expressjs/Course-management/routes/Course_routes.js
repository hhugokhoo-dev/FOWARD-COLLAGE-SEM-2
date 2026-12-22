const express = require("express")

const Course_controller = require("../controller/Course_controller")

const router = express.Router()

router.use(express.json())



router.get("/", Course_controller.getCourses)

router.get("/:id",Course_controller.getCourseById )

router.post("/",Course_controller.createCourse)

router.put("/:id",Course_controller.updateCourse)

router.delete("/:id",Course_controller.deleteCourse)


module.exports = router