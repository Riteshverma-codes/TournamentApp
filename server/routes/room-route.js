const express = require("express");
const upload = require("../utils/multer");
const roomMiddleware = require("../middlewares/isAdminAuthetic");
const { createroom, getAllRoom, getAllUsers, DeleteUsers, DeleteRoom } = require("../controllers/room-controller");

const router = express.Router();

router.route("/createroom").post(roomMiddleware, upload.single("bannerPhoto"), createroom);
router.route("/getallroom").get(roomMiddleware, getAllRoom);
router.route("/users").get(roomMiddleware, getAllUsers);
router.route("/users/:id").delete(roomMiddleware, DeleteUsers);
router.route("/deleteroom/:id").delete(roomMiddleware, DeleteRoom);

module.exports = router;