const express = require("express");
const multer = require("multer");
const path = require("path");
const { uploadFiles, getFiles, deleteFile } = require("./Filecontrollar");

const router = express.Router();

// Multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    if (file.mimetype === "application/pdf") cb(null, "uploads/pdfs/");
    else if (file.mimetype.startsWith("video/")) cb(null, "uploads/videos/");
    else cb(new Error("Invalid file type"), false);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

// Upload multiple files
router.post("/upload", upload.array("files", 10), uploadFiles);

// Get files by branch/semester/subject/category
router.get("/:branch/:semester/:subject/:category", getFiles);

// Delete file by ID
router.delete("/:id", deleteFile);

module.exports = router;
