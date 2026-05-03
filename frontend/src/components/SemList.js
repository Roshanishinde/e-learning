import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./SemList.css";

const SemList = () => {
  const { goal } = useParams(); // e.g., CO, ME, etc.
  const navigate = useNavigate();

  const handleSemesterClick = (semNumber) => {
    // ✅ Navigate to a URL that includes both goal and semester
    navigate(`/goal-selection/${goal}/semester/${semNumber}`);
  };

  return (
    <div className="semester-wrapper">
      <h2 className="text-center mb-4">{goal} - Select Semester</h2>
      <div className="semester-grid-vertical">
        {[1, 2, 3, 4, 5].map((sem) => (
          <div
            key={sem}
            className="semester-card"
            onClick={() => handleSemesterClick(sem)}
          >
            Semester {sem}
          </div>
        ))}
      </div>
    </div>
  );
};

export default SemList;