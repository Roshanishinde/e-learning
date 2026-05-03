// src/components/AdminUpload.jsx
import React, { useState } from "react";
import axios from "axios";

const API = "http://localhost:8000";

export default function AdminUpload() {
  const [formData, setFormData] = useState({
    branch: "",
    semester: "",
    subject: "",
    category: "", // "notes" | "video" | "pyq"
  });
  const [files, setFiles] = useState([]);
  const [message, setMessage] = useState("");
  const [uploaded, setUploaded] = useState([]);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleFileChange = (e) => setFiles(e.target.files);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setUploaded([]);

    if (!formData.branch || !formData.semester || !formData.subject || !formData.category) {
      setMessage("⚠️ Please fill all fields.");
      return;
    }
    if (!files || files.length === 0) {
      setMessage("⚠️ Please choose at least one file.");
      return;
    }

    const data = new FormData();
    data.append("branch", formData.branch);
    data.append("semester", formData.semester);
    data.append("subject", formData.subject);
    data.append("category", formData.category);
    // IMPORTANT: "files" matches upload.array("files") in backend
    for (let i = 0; i < files.length; i++) data.append("files", files[i]);

    try {
      const res = await axios.post(`${API}/api/files/upload`, data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setMessage("✅ Upload successful!");
      setUploaded(res.data.files || []);
      setFiles([]);
    } catch (err) {
      console.error(err);
      setMessage("❌ Upload failed");
    }
  };

  return (
    <div style={{ maxWidth: 560, margin: "24px auto", padding: 20 }}>
      <h2>📤 Upload Resources</h2>
      <form onSubmit={handleSubmit} style={{ display: "grid", gap: 12 }}>
        <label>
          Branch
          <select name="branch" value={formData.branch} onChange={handleChange} required>
            <option value="">Select Branch</option>
            <option value="CO">CO</option>
            <option value="ECE">ECE</option>
            <option value="ME">ME</option>
            <option value="CIVIL">CIVIL</option>
          </select>
        </label>

        <label>
          Semester
          <select name="semester" value={formData.semester} onChange={handleChange} required>
            <option value="">Select Semester</option>
            {[1, 2, 3, 4, 5, 6].map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </label>

        <label>
          Subject
          <input
            type="text"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            placeholder="e.g., Data Structures"
            required
          />
        </label>

        <label>
          Category
          <select name="category" value={formData.category} onChange={handleChange} required>
            <option value="">Select Category</option>
            <option value="notes">Notes (PDFs)</option>
            <option value="video">Video</option>
            <option value="pyq">Previous Year Question</option>
          </select>
        </label>

        <label>
          Choose Files
          <input type="file" onChange={handleFileChange} multiple required />
        </label>

        <button type="submit" style={{ marginTop: 8 }}>Upload</button>
      </form>

      {message && <p style={{ marginTop: 12 }}>{message}</p>}

      {uploaded.length > 0 && (
        <div style={{ marginTop: 16 }}>
          <h3>📂 Uploaded:</h3>
          <ul>
            {uploaded.map((f, i) => (
              <li key={i}>
                {f.filename} —{" "}
                <a href={`${API}/${f.filePath}`} target="_blank" rel="noreferrer">
                  open
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
