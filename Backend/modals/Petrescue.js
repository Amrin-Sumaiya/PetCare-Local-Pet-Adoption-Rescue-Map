const mongoose = require('mongoose')

const PetrescueSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String,
})

const PetrescueModal = mongoose.model("petrescue", PetrescueSchema)
    module.exports = PetrescueModal
