// src/pages/NotesPage.jsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const API = "http://localhost:8000";

export default function NotesPage() {
  const { goal: branch, semNumber: semester, subjectCode: subject } = useParams();
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`${API}/api/files/${branch}/${semester}/${subject}/notes`)
      .then((res) => setNotes(res.data))
      .catch((err) => console.error("❌ Error fetching notes:", err))
      .finally(() => setLoading(false));
  }, [branch, semester, subject]);

  if (loading) return <p>Loading notes...</p>;

  return (
    <div className="notes-page">
      <h2>{branch} - Semester {semester} - {subject} Notes</h2>
      {notes.length === 0 ? (
        <p>No notes available for this subject yet.</p>
      ) : (
        <ul className="notes-list">
          {notes.map((n) => (
            <li key={n._id}>
              <span>{n.filename}</span>{" "}
              <a href={`${API}/${n.filePath}`} target="_blank" rel="noreferrer">📥 Download</a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
