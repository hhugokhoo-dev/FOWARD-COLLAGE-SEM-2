const express = require("express")
const auth = require("../middlewares/auth")
const admin = require("../middlewares/admin")
const venue_controller = require("../controllers/venue_controller")

const router = express.Router()

router.get("/", venue_controller.allVenues)
router.get("/:id", venue_controller.getVenueById)
router.post("/", auth, admin, venue_controller.createVenue)
router.put("/:id", auth, admin, venue_controller.updateVenue)
router.delete("/:id", auth, admin, venue_controller.deleteVenue)

module.exports = router