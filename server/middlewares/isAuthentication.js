const jwt = require("jsonwebtoken");

const authMiddleware = async (req, res, next) => {
  try {
    const token = req.header("Authorization")?.replace("Bearer ", "");
    if (!token) {
      return res.status(401).json({ message: "No token, authorization denied" });
    }

    const decoded = jwt.verify(token, process.env.SECRETE_KEY);
    req.id = decoded.userId;
    req.user = decoded;
    next();
  } catch (error) {
    console.log("Auth Middleware Error:", error);
    return res.status(401).json({ message: "Token is not valid" });
  }
};

module.exports = authMiddleware;
