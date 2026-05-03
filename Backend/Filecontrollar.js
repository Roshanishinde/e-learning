const File = require("./Filemodal");

// Upload multiple files
exports.uploadFiles = async (req, res) => {
  try {
    const { branch, semester, subject, category } = req.body;

    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: "No files uploaded" });
    }

    const uploadedFiles = req.files.map(file => {
      const fileType = file.mimetype === "application/pdf" ? "pdf" : "video";
      return new File({
        branch,
        semester,
        subject,
        category,
        fileType,
        filename: file.originalname,
        filePath: file.path.replace(/\\/g, "/"), // Windows fix
      });
    });

    await File.insertMany(uploadedFiles);

    res.status(201).json({
      message: "Files uploaded successfully",
      files: uploadedFiles,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Fetch files by branch/semester/subject/category
exports.getFiles = async (req, res) => {
  try {
    const { branch, semester, subject, category } = req.params;

    const files = await File.find({ branch, semester, subject, category });

    res.status(200).json(files);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Delete file by ID
exports.deleteFile = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await File.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ message: "File not found" });

    res.status(200).json({ message: "File deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
