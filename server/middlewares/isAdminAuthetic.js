const jwt = require("jsonwebtoken");
const User = require("../models/user-model")

const roomMiddleware = async (req, res, next) => {
    try {
        const token = req.header("Authorization")?.replace("Bearer ", "");
        if (!token) {
            return res.status(401).json({ message: "No token, authorization denied" });
        }

        const decoded = jwt.verify(token, process.env.SECRETE_KEY);
        req.id = decoded.userId;
        req.user = decoded;

        //  find user in db
        const user = await User.findById(decoded.userId);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        //  check admin is true or not
        if (!user.isAdmin) {
            return res
                .status(403)
                .json({ message: "Access denied: only admin can create room" });
        }
        next();
    } catch (error) {
        console.log("Room  Middleware Error:", error);
        return res.status(401).json({ message: "Token is not valid" });
    }
};

module.exports = roomMiddleware;
