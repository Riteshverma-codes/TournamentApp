const express = require("express");
const upload = require("../utils/multer");
const roomMiddleware = require("../middlewares/isAdminAuthetic");
const { createroom, getAllRoom } = require("../controllers/room-controller");

const router = express.Router();

router.route("/createroom").post(roomMiddleware, upload.single("bannerPhoto"), createroom);
router.route("/getallroom").get(roomMiddleware, getAllRoom);

module.exports = router;