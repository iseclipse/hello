const mongoose = require('mongoose')

const BlogSchema = mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    age:{
        type:Number,
        required:true
    }
},{timestamps:true})

let blogs = mongoose.model('hello',BlogSchema)
module.exports = blogs