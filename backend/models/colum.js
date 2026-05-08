const mongoose = require('mongoose')

const columSchema = new mongoose.Schema({
  name: String,
  userId:{
  type : mongoose.Schema.Types.ObjectId,
    ref:'User'
},
  createdAt: {
    type: Date,
    default: Date.now
  },
  order:{
    type:Number,
    default : 0
  }
})

module.exports = mongoose.model('Colum', columSchema)