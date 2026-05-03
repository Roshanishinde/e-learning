const mongoose = require("mongoose");

const fileSchema = new mongoose.Schema({
  branch: { type: String, required: true },
  semester: { type: String, required: true },
  subject: { type: String, required: true },
  category: { type: String, enum: ["notes", "video", "pyq"], required: true }, // user selection
  fileType: { type: String, enum: ["pdf", "video"], required: true }, // mime type
  filename: { type: String, required: true },
  filePath: { type: String, required: true }, // relative path to serve statically
  uploadedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("File", fileSchema);
