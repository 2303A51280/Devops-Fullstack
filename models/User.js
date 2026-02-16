const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    }
});

// create model
const User = mongoose.model("User", userSchema);

// export model
module.exports = User;
