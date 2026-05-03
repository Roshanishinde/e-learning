const express = require("express");
const multer = require("multer");
const path = require("path");
const { uploadResource, getResources } = require("./Resourcecontrollar");

const router = express.Router();

// Multer config
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/"); // save inside uploads folder
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname)); // unique filename
  }
});

const upload = multer({ storage });

// Routes
router.post("/upload", upload.single("file"), uploadResource);
router.get("/", getResources);

module.exports = router;
