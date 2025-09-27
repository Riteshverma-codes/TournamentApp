const User = require("../models/user-model")
const JWT = require("jsonwebtoken");
const bcrypt = require("bcryptjs")
const { uploadMedia, deleteMediaFromCloudinary } = require("../utils/clodinary");
const  sendEmail  = require("../mails/mailer");


const register = async (req, res) => {
    try {
        const { username, password, email, photoURL } = req.body;

        if (!username || !password || !email) {
            return res.status(404).json({ message: 'please provide following details' });
        };

        const userExit = await User.findOne({ email });
        if (userExit) {
            return res.status(400).json({ message: 'user already exit' });
        }

        const salt = 10;
        const hashedPassword = await bcrypt.hash(password, salt);

        const user = new User({
            username,
            password: hashedPassword,
            email,
            photoURL
        });
        await user.save()

        const jwtToken = JWT.sign(
            {
                userId: user._id.toString(),
                email: user.email,
                isAdmin: user.isAdmin
            },
            process.env.SECRETE_KEY,
            { expiresIn: "30d" }
        )

         await sendEmail({email,emailType:"VERIFY",userId:user._id});

        res.status(201).json({ message: "user register successfully", jwtToken })

    } catch (error) {
        console.log("error in register", error)
        res.status(501).json({ message: "error in register route" })
    }
}


const login = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: "please provide following details" })
    };

    const userExit = await User.findOne({ email });
    if (!userExit) {
        return res.status(400).json({ message: "User not Exit" })
    };

    const isMatch = await bcrypt.compare(password, userExit.password);
    if (!isMatch) {
        return res.status(401).json({ message: "Invalid credentials" });
    }

    const jwtToken = JWT.sign(
        {
            userId: userExit._id.toString(),
            email: userExit.email,
            isAdmin: userExit.isAdmin
        },
        process.env.SECRETE_KEY,
        { expiresIn: "30d" }
    )

    res.status(200).json({ message: "User login successfully", jwtToken })
};


const updateProfile = async (req, res) => {
    try {
        const userId = req.id;
        const { username } = req.body;
        const profilePhoto = req.file;

        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({
                message: "User not found",
                success: false
            });
        }

        // delete a old image
        if (user.publicId) {
            await deleteMediaFromCloudinary(user.publicId);
        }

        let photoURL = user.photoURL;
        let publicId = user.publicId;

        // upload a new iamge
        if (profilePhoto) {
            const cloudResponse = await uploadMedia(profilePhoto.path);
            photoURL = cloudResponse.secure_url;
            publicId = cloudResponse.public_id;
        }

        //  update a user newusername 
        const updateData = {
            username: username || user.username,
            photoURL,
            publicId
        };

        const updateUser = await User.findByIdAndUpdate(
            userId,
            updateData,
            { new: true }
        ).select("-password");

        return res.status(200).json({
            success: true,
            user: updateUser,
            message: "Profile updated successfully"
        });

    } catch (error) {
        console.log("Profile error", error);
        return res.status(500).json({
            success: false,
            message: "failed to update profile"
        });
    }
};


module.exports = { register, login, updateProfile }
