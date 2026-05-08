const mongoose = require('mongoose')

const postSchema = new mongoose.Schema({
  name: String,
  desc:{
    type:String,
        default:''
      },
  columnId:{
  type : mongoose.Schema.Types.ObjectId,
    ref:'Colum'
},
  createdAt: {
    type: Date,
    default: Date.now
  },
  order:{
    type:Number,
    default : 0
  },
  subTodo :{
  type: [
    {
      name: String,
      
      status: {
        type: Boolean,
        default: false
      },
      date: {
        type: Date,
        default: Date.now
      }
    }
  ],
  default: []},
   comments :{
  type: [
    {
      user: String,
      
      comment: {
        type: String,
        default: ""
      },
      liked : {
        type:Boolean,
        default: false
      },
      date: {
        type: Date,
        default: Date.now
      }
    }
  ],
  default: []}
})

module.exports = mongoose.model('Post', postSchema)