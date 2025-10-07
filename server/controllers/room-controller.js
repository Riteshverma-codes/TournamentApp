const roomModel = require("../models/room-model");
const fs = require("fs");
const { uploadMedia } = require("../utils/clodinary");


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
        console.log("Error in register", error);
        res.status(500).json({ message: "Error in Roomcreate route" });
    }
};

const getAllRoom = async (req, res)=>{
    try {
       const roomDetails = await roomModel.find({});

       if(!roomDetails){
          return res.status(400).json({ message: "empty room " });
       }
    
       res.status(200).json({message:"Availabe room are " , roomDetails})
        
    } catch (error) {
         console.log("Error in GetallRoom details", error);
        res.status(500).json({ message: "Error in GetallRoom details" });
    }
}

module.exports = { createroom,getAllRoom }