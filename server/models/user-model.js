const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },password: {
        type: String,
        required: true
    },
    photoURL:{
        type:String,
        default: "https://res.cloudinary.com/demo/image/upload/v1690000000/default-profile.png"
    },
    publicId: { type: String },
    isAdmin: {
        type: Boolean,
        default: false
    }
}, { timestamps: true })

const User = mongoose.model("user", UserSchema);
module.exports = User;