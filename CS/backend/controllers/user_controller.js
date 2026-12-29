const User = require("../models/User")
const jwt = require("jsonwebtoken")

exports.register = async (req, res) => {
    try {
        const { name, email, password } = req.body
        const user = new User({ name, email, password })
        await user.save()
        res.status(201).json({ message: "User registered successfully" })
    } catch (err) {
        res.status(400).json({ error: err.message })
    }
}

exports.login = async (req, res) => {
    try {
        const user = await User.findOne({ email: req.body.email })
        if (!user || !(await user.comparePassword(req.body.password))) {
            throw new Error("Invalid email or password!")
        }
        const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET_KEY, {
            expiresIn: "1d"
        })
        res.json({ message: "Login successful", token })
    } catch (err) {
        res.status(400).json({ error: err.message })
    }
}

exports.me = async (req, res) => {
    res.json(req.user)
}