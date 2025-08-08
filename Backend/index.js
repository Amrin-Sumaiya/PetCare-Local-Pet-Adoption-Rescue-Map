const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const PetrescueModal = require('./modals/Petrescue.js')

const app = express();
app.use(express.json()); // Correct parsing middleware
app.use(cors());

mongoose.connect("mongodb://127.0.0.1:27017/petrescue", {

}).then(() => {
    console.log("MongoDB connected");
}).catch(err => {
    console.error("MongoDB connection error:", err);
});


app.post("/petrescue/login", (req, res) => {
    const {email, password} = req.body;

    //fixed password for admin
    if (email === "sumaiyaAmrin@gmail.com" ){
        if (password === "1234sumaiya"){
            return res.json({ status: "Success", role: "admin"})
        } else {
            return res.json({ status: "Error", message: "Incorrect admin password"})
        }
    }

    //login for the user
    PetrescueModal.findOne({ email: email})
    .then(user => {
        if(user){
            if(user.password === password ) {
                res.json({ status:"Success", message: "Login successfully", user})
            } else {
                res.json({ status:"Error", message: "the password is incorrect"})
            }
        } else {
            res.json({ status: "Error", message: "No record Existed"}) 
        }
    })
            .catch(err => {
            console.error("Error during login:", err);
            res.status(500).json({ status: "Error", message: "Internal server error", details: err });
        });
    

})

app.post('/petrescue', (req, res) => {
    PetrescueModal.create(req.body)
        .then(petrescue => res.json(petrescue))
        .catch(err => {
            console.error("Error saving petrescue:", err);
            res.status(500).json({ error: "Internal Server Error", details: err });
        });
});


app.listen(3001, () => {
    console.log("Server is running on port 3001");
});