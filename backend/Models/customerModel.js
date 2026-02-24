
const mongoose = require('mongoose')

const userSchema =  mongoose.Schema({
    fullname : String,
    email: String,
    password: String
})

const customer = mongoose.model("customer", userSchema)

module.exports = customer