const mongoose = require("mongoose");

const resourceSchema = new mongoose.Schema({
  branch: { type: String, required: true },
  semester: { type: String, required: true },
  subject: { type: String, required: true },
  type: { type: String, enum: ["notes", "videos", "pyqs"], required: true },
  fileName: { type: String, required: true },
  filePath: { type: String, required: true }, // relative path (uploads/...)
  uploadedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Resource", resourceSchema);
