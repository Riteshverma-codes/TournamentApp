const User = require("../models/user-model")
const JWT = require("jsonwebtoken");
const bcrypt = require("bcryptjs")
const fs = require("fs");
const { uploadMedia, deleteMediaFromCloudinary } = require("../utils/clodinary");
// const sendEmail = require("../mails/mailer");


const register = async (req, res) => {
  try {
    const { username, password, email } = req.body;
    let profilephoto = req.file;

    if (!username || !password || !email) {
      return res.status(400).json({ message: "Please provide all details" });
    }

    const userExit = await User.findOne({ email });
    if (userExit) {
      return res.status(400).json({ message: "User already exists" });
    }

    const salt = 10;
    const hashedPassword = await bcrypt.hash(password, salt);

    let photoURL = null;
    let publicId = null;

    // upload new image 
    if (profilephoto) {
      const cloudResponse = await uploadMedia(profilephoto.path);
      photoURL = cloudResponse.secure_url;
      publicId = cloudResponse.public_id;

      // local file delete
      fs.unlinkSync(profilephoto.path);
    }

    // create user
    const user = new User({
      username,
      password: hashedPassword,
      email,
      photoURL,
      publicId,
    });

    await user.save();

    const jwtToken = JWT.sign(
      {
        userId: user._id.toString(),
        email: user.email,
        isAdmin: user.isAdmin,
      },
      process.env.SECRETE_KEY,
      { expiresIn: "30d" }
    );

    // create a password into object and delete password
    const safeUser = user.toObject();
    delete safeUser.password; 
    // await sendEmail({ email, emailType: "VERIFY", userId: user._id });

    res.status(201).json({ message: "User registered successfully", jwtToken, user:safeUser });
  } catch (error) {
    console.log("Error in register", error);
    res.status(500).json({ message: "Error in register route" });
  }
};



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

  const userWithoutPassword = await User.findOne({ email }).select("-password");

  res.status(200).json({ message: "User login successfully", jwtToken, userExit: userWithoutPassword })
};


const updateProfile = async (req, res) => {
  try {
    const userId = req.id;
    const { username } = req.body;
    const profilephoto = req.file;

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
    if (profilephoto) {
      const cloudResponse = await uploadMedia(profilephoto.path);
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
