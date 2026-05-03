// src/pages/PyqPage.jsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const API = "http://localhost:8000";

export default function PyqPage() {
  const { branch, semester, subject } = useParams();
  const [pyqs, setPyqs] = useState([]);

  useEffect(() => {
    axios
      .get(`${API}/api/files/${branch}/${semester}/${subject}/pyq`)
      .then((res) => setPyqs(res.data))
      .catch((err) => console.error("Error fetching pyqs:", err));
  }, [branch, semester, subject]);

  return (
    <div style={{ padding: 20 }}>
      <h2>📄 Previous Year Questions - {subject}</h2>
      {pyqs.length === 0 ? (
        <p>No previous year questions uploaded yet.</p>
      ) : (
        <ul>
          {pyqs.map((f) => (
            <li key={f._id}>
              <a href={`${API}/${f.filePath}`} target="_blank" rel="noreferrer">
                {f.filename}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
