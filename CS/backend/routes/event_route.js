const express = require("express")
const event_controller = require("../controllers/event_controller")

const router = express.Router()

router.get("/", event_controller.allEvents)
router.get("/:id", event_controller.getEventById)
router.post("/", event_controller.createEvent)
router.put("/:id", event_controller.updateEvent)
router.delete("/:id", event_controller.deleteEvent)

module.exports = router