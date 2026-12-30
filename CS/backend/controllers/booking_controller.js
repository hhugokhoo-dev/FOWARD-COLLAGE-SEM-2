const Booking = require("../models/Booking")
const Event = require("../models/Event")

const populateBooking = (query) =>
    query
        .populate({ path: "event", populate: { path: "venue" } })
        .populate("user", "name email")

exports.allBookings = async (req, res) => {
    try {
        const requestQuery = {}
        if (req.user.role !== "admin") requestQuery.user = req.user._id

        const bookings = await populateBooking(Booking.find(requestQuery))
        res.json(bookings)
    } catch (err) {
        res.status(400).json({ error: err.message })
    }
}

exports.getBookingById = async (req, res) => {
    try {
        const booking = await populateBooking(Booking.findById(req.params.id))
        if (!booking) return res.status(404).json({ error: "Booking not found" })

        const ownerId = booking.user._id
        if (req.user.role !== "admin" && !ownerId.equals(req.user._id)) {
            return res.status(403).json({ error: "This is not your booking" })
        }
        res.json(booking)
    } catch (err) {
        res.status(400).json({ error: err.message })
    }
}

exports.createBooking = async (req, res) => {
    try {
        const event = await Event.findById(req.body.event)
        if (!event) return res.status(404).json({ error: "Event not found" })

        const newBooking = new Booking({
            event: req.body.event,
            user: req.user._id,
            tickets: req.body.tickets
        })
        await newBooking.save()
        res.status(201).json(newBooking)
    } catch (err) {
        res.status(400).json({ error: err.message })
    }
}

exports.updateBooking = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id)
        if (!booking) return res.status(404).json({ error: "Booking not found" })

        if (!booking.user.equals(req.user._id)) {
            return res.status(403).json({ error: "This is not your booking" })
        }

        if (req.body.tickets !== undefined) booking.tickets = req.body.tickets
        await booking.save()
        res.json(booking)
    } catch (err) {
        res.status(400).json({ error: err.message })
    }
}

exports.deleteBooking = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id)
        if (!booking) return res.status(404).json({ error: "Booking not found" })

        if (req.user.role !== "admin" && !booking.user.equals(req.user._id)) {
            return res.status(403).json({ error: "This is not your booking" })
        }

        await booking.deleteOne()
        res.json({ message: "Booking deleted", deletedBooking: booking })
    } catch (err) {
        res.status(400).json({ error: err.message })
    }
}