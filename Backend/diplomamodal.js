const mongoose = require('mongoose')

const userSchema = mongoose.Schema({
    name: String,
    email: String,
    phone: Number,
    department: String,
})

module.exports = mongoose.model('userdetail', userSchema)