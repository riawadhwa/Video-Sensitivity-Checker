const express = require("express");
const router = express.Router();
const upload = require("../../utils/multer");
const auth = require("../../middleware/auth.middleware");
const role = require("../../middleware/role.middleware");
const controller = require("./video.controller");

router.post(
  "/upload",
  auth,
  role(["admin", "editor"]),
  upload.single("video"),
  controller.uploadVideo
);

router.get("/", auth, controller.listVideos);

module.exports = router;
