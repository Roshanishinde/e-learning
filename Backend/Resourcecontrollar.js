const Resource = require("./Resourcemodal");

// Upload a resource
exports.uploadResource = async (req, res) => {
  try {
    const { branch, semester, subject, type } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const newResource = new Resource({
      branch,
      semester,
      subject,
      type,
      fileName: req.file.originalname,
      filePath: `uploads/${req.file.filename}`
    });

    await newResource.save();
    res.status(201).json(newResource);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get resources by filter
exports.getResources = async (req, res) => {
  try {
    const { branch, semester, subject, type } = req.query;

    const filter = {};
    if (branch) filter.branch = branch;
    if (semester) filter.semester = semester;
    if (subject) filter.subject = subject;
    if (type) filter.type = type;

    const resources = await Resource.find(filter);
    res.json(resources);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
