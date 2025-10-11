const roomModel = require("../models/room-model");
const fs = require("fs");
const { uploadMedia } = require("../utils/clodinary");
const User = require("../models/user-model");


const createroom = async (req, res) => {
    try {
        const { roomname, playersize, slots, matchtime, winprice } = req.body;
        let bannerPhoto = req.file;

        if (!roomname || !playersize || !slots || !matchtime || !winprice) {
            return res.status(400).json({ message: "Please provide all details" });
        }

        let bannerURL = null;
        let publicId = null;

        // upload new image 
        if (bannerPhoto) {
            const cloudResponse = await uploadMedia(bannerPhoto.path);
            bannerURL = cloudResponse.secure_url;
            publicId = cloudResponse.public_id;

            // local file delete
            fs.unlinkSync(bannerPhoto.path);
        }

        //  create room
        const room = new roomModel({
            roomname,
            playersize,
            slots,
            matchtime,
            winprice,
            bannerURL,
            publicId,
        });

        await room.save();

        res.status(201).json({ message: "RoomCreated  successfully", room });
    } catch (error) {
        console.log("Error in Roomcreate", error);
        res.status(500).json({ message: "Error in Roomcreate route" });
    }
};

const getAllRoom = async (req, res) => {
    try {
        const roomDetails = await roomModel.find({});

        if (!roomDetails) {
            return res.status(400).json({ message: "empty room " });
        }

        res.status(200).json({ message: "Availabe room are ", roomDetails })

    } catch (error) {
        console.log("Error in GetallRoom details", error);
        res.status(500).json({ message: "Error in GetallRoom details" });
    }
}

const getAllUsers = async (req, res) => {
    try {
        const users = await User.find({});

        res.status(200).json({ message: "All User Fetch successfully", users })

    } catch (error) {
        console.log("Error in Getalluser", error);
        res.status(500).json({ message: "Error in getAllroot route" });
    }
}
const DeleteUsers = async (req, res) => {
    try {
        await User.findByIdAndDelete(req.params.id);

        res.status(200).json({ message: "User deleted successfully"})

    } catch (error) {
        console.log("Error in DeleteUsers", error);
        res.status(500).json({ message: "Error in DeleteUsers route" });
    }
}

const DeleteRoom = async (req, res) => {
    try {
        await roomModel.findByIdAndDelete(req.params.id);

        res.status(200).json({ message: "Room deleted successfully"})

    } catch (error) {
        console.log("Error in Deleted Room", error);
        res.status(500).json({ message: "Error in Delete Room route" });
    }
}

module.exports = { createroom, getAllRoom, getAllUsers, DeleteUsers,DeleteRoom }