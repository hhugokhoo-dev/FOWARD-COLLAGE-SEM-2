const express = require("express")
const auth = require("../middlewares/auth")
const booking_controller = require("../controllers/booking_controller")

const router = express.Router()

router.get("/", auth, booking_controller.allBookings)
router.get("/:id", auth, booking_controller.getBookingById)
router.post("/", auth, booking_controller.createBooking)
router.put("/:id", auth, booking_controller.updateBooking)
router.delete("/:id", auth, booking_controller.deleteBooking)

module.exports = router