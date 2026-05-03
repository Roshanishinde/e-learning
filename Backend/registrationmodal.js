const mongoose = require('mongoose')

const userSchema = mongoose.Schema({
    fullName: String,
    email: String,
    phone: Number,
    department: String,
}) 

module.exports = mongoose.model('registration', userSchema)


