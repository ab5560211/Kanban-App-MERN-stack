const express = require('express')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const User = require('../models/model')


const router = express.Router();


router.post('/signup', async (req, res) => {
    const { name, email, password } = req.body
    const user = await User.findOne({ email })

    if (user) { return res.status(400).json({ message: 'User already exists' }) }
    
    const hashPassword = await bcrypt.hash(password, 10)
    const newUser = await User.create({
        name,
        email,
        password: hashPassword
    })
    const token = jwt.sign(
        { id: newUser._id, email: newUser.email },
        'NothingSerious'
    );
    res.json({
        message: "Account Created",

        user: {
            id: newUser._id,
            name: newUser.name,
            email: newUser.email,
            token:token
        }
    })
})

router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body
        const user = await User.findOne({ email })
        if (!user) { return res.status(400).json({ message: 'User not Found' }) }

        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
            return res.status(400).json({ message: "Wrong password" })
        }

        const token = jwt.sign({ email: user.email, id: user._id }, 'NothingSerious')

        res.json({
            message: "Login Successful",

            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                token
            }
        })
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
})

router.post('/logout', async (req, res) => {
    res.clearCookie('token');

    return res.json({
        message: "Logged out successfully"
    });
})





router.post('/forgotPassword', async (req, res) => {
    const { name, email, password } = req.body
    const user = await User.findOne({ name,email })
    if (!user) { return res.status(400).json({ message: 'User not found' }) }
    const hashPassword = await bcrypt.hash(password, 10)
    user.password = hashPassword;
   await  user.save()
    res.json({
        message: "Password Reset Successfully",

    })
})




module.exports = router