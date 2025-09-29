const express =  require("express");
const authController = require("../controllers/auth-controller");
const upload = require("../utils/multer");
const authMiddleware = require("../middlewares/isAuthentication");

const router = express.Router();

router.route("/register").post(upload.single("profilephoto"), authController.register);
router.route("/login").post(authController.login);
router.route("/profile/update").put(authMiddleware,upload.single("profilephoto"),authController.updateProfile);

module.exports = router;