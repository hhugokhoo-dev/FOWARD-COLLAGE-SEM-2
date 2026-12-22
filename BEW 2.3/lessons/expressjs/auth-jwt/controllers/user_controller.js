const User = require("../models/user")
const jwt = require("jsonwebtoken")

exports.register = async (req, res) => {
    try {
        const user = new User(req.body)
        await user.save()

        res.status(201).json({ message: "User successfully registered" })
    } catch (err) {
        res.status(400).json({ error: err.message })
    }
}

exports.login = async (req, res) => {
    try {
        const user = await User.findOne({ username: req.body.username })

        if (!user || !user.comparePassword(req.body.password)) {
            throw new Error("Invalid username or password!")
        }

        const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' })
        res.json({ message: "Login successful", token })
    } catch (err) {
        res.status(400).json({ error: err.message })
    }
}

exports.me = async (req, res) => {
    try {
        const user = await User.findById(req.user) // notice thant  can use req.user here
        // It come from auth middleware -> beacause set req.user = user.

        if (!user) {
            throw new Error("User not found")
        }
        res.json(user)
    } catch (err) {
        res.status(400).json({ error: err.message })
    }
}