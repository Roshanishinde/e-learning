// src/components/ResourcesTree.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";

const API = "http://localhost:8000";

export default function ResourcesTree() {
  const [step, setStep] = useState(1); // 1 branch, 2 sem, 3 subject, 4 category, 5 files
  const [branch, setBranch] = useState("");
  const [semester, setSemester] = useState("");
  const [subject, setSubject] = useState("");
  const [category, setCategory] = useState(""); // notes | video | pyq
  const [files, setFiles] = useState([]);

  useEffect(() => {
    if (step === 5) {
      axios
        .get(`${API}/api/files/${branch}/${semester}/${subject}/${category}`)
        .then((res) => setFiles(res.data))
        .catch(console.error);
    }
  }, [step, branch, semester, subject, category]);

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">📚 Resources</h2>

      {step === 1 && (
        <>
          <h3 className="text-lg font-semibold mb-2">Select Branch</h3>
          <ul className="space-y-2">
            {["CO", "ECE", "ME", "CIVIL"].map((b) => (
              <li key={b}>
                <button className="text-blue-600" onClick={() => { setBranch(b); setStep(2); }}>
                  {b}
                </button>
              </li>
            ))}
          </ul>
        </>
      )}

      {step === 2 && (
        <>
          <h3 className="text-lg font-semibold mb-2">Select Semester ({branch})</h3>
          <ul className="space-y-2">
            {[1, 2, 3, 4, 5, 6].map((s) => (
              <li key={s}>
                <button className="text-blue-600" onClick={() => { setSemester(String(s)); setStep(3); }}>
                  Semester {s}
                </button>
              </li>
            ))}
          </ul>
          <button className="mt-4 text-gray-500 underline" onClick={() => setStep(1)}>⬅ Back</button>
        </>
      )}

      {step === 3 && (
        <>
          <h3 className="text-lg font-semibold mb-2">Select Subject (Sem {semester}, {branch})</h3>
          <ul className="space-y-2">
            {["Maths", "Data Structures", "DBMS"].map((subj) => (
              <li key={subj}>
                <button className="text-blue-600" onClick={() => { setSubject(subj); setStep(4); }}>
                  📖 {subj}
                </button>
              </li>
            ))}
          </ul>
          <button className="mt-4 text-gray-500 underline" onClick={() => setStep(2)}>⬅ Back</button>
        </>
      )}

      {step === 4 && (
        <>
          <h3 className="text-lg font-semibold mb-2">Select Category</h3>
          <ul className="space-y-2">
            {["notes", "pyq", "video"].map((c) => (
              <li key={c}>
                <button className="text-blue-600" onClick={() => { setCategory(c); setStep(5); }}>
                  {c.toUpperCase()}
                </button>
              </li>
            ))}
          </ul>
          <button className="mt-4 text-gray-500 underline" onClick={() => setStep(3)}>⬅ Back</button>
        </>
      )}

      {step === 5 && (
        <>
          <h3 className="text-lg font-semibold mb-2">
            Files: {subject} (Sem {semester}, {branch}) — {category.toUpperCase()}
          </h3>
          {files.length === 0 ? (
            <p>No files uploaded yet.</p>
          ) : (
            <ul className="space-y-3">
              {files.map((f) => (
                <li key={f._id}>
                  {f.fileType === "pdf" ? (
                    <a
                      href={`${API}/${f.filePath}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-600 underline"
                    >
                      📘 {f.filename}
                    </a>
                  ) : (
                    <div>
                      🎥 {f.filename}
                      <video width="500" controls className="mt-2">
                        <source src={`${API}/${f.filePath}`} type="video/mp4" />
                      </video>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          )}
          <button className="mt-4 text-gray-500 underline" onClick={() => setStep(4)}>⬅ Back</button>
        </>
      )}
    </div>
  );
}
