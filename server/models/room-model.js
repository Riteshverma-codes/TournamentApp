const mongoose = require("mongoose");

const RoomSchema = new mongoose.Schema({
    roomname:{
        type:String,
        required:true
    },
    playersize:{
        type:String,
        required:true
    },
    slots:{
        type:String,
        required:true
    },
    bannerURL:{
        type:String,
    },
    matchtime:{
        type:String,
        required:true
    },
    winprice:{
        type:String,
        required:true
    },
    publicId:{
        type:String
    }
})

const roomModel = mongoose.model("roomModel",RoomSchema);
module.exports = roomModel