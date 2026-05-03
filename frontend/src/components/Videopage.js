// src/pages/VideoPage.jsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const API = "http://localhost:8000";

export default function VideoPage() {
  const { branch, semester, subject } = useParams();
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    axios
      .get(`${API}/api/files/${branch}/${semester}/${subject}/video`)
      .then((res) => setVideos(res.data))
      .catch((err) => console.error("Error fetching videos:", err));
  }, [branch, semester, subject]);

  return (
    <div style={{ padding: 20 }}>
      <h2>🎥 Video Lectures - {subject}</h2>
      {videos.length === 0 ? (
        <p>No videos uploaded yet.</p>
      ) : (
        <div>
          {videos.map((v) => (
            <div key={v._id} style={{ marginBottom: 20 }}>
              <video width="640" controls>
                <source src={`${API}/${v.filePath}`} type="video/mp4" />
              </video>
              <p>{v.filename}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
