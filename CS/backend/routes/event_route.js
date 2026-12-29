const express = require("express")
const auth = require("../middlewares/auth")
const admin = require("../middlewares/admin")
const event_controller = require("../controllers/event_controller")

const router = express.Router()

router.get("/", event_controller.allEvents)
router.get("/:id", event_controller.getEventById)
router.post("/", auth, admin, event_controller.createEvent)
router.put("/:id", auth, admin, event_controller.updateEvent)
router.delete("/:id", auth, admin, event_controller.deleteEvent)

module.exports = router