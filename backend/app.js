const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const cookieParser = require('cookie-parser')

const authRoutes = require('./routes/auth')
const Colus = require('./routes/columns')
const Posts = require('./routes/postRoutes')

const app = express()
app.use(cookieParser())

app.use(express.json())
app.use(cors({
  origin: 'http://localhost:5173', 
  credentials: true
}));

mongoose.connect('mongodb://localhost:27017/NothingSerious')

app.use('/api/auth', authRoutes)
app.use('/api/col', Colus)
app.use('/api/post', Posts)

app.get('/', (req, res) => {
  res.send('Server running')
})

app.listen(3000, () => console.log("Server started"))