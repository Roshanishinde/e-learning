import React from "react";
import { useNavigate } from "react-router-dom";
import "./GoalSelection.css";

const goals = [
  {
    title: "CO",
    subtitle: "Sem 1 | Sem 2 | Sem 3 | Sem 4 | Sem 5 ",
    color: "#7B61FF",
  },
  {
    title: "EJ",
    subtitle: "Sem 1 | Sem 2 | Sem 3 | Sem 4 | Sem 5 ",
    color: "#FFB700",
  },
  {
    title: "ME",
    subtitle: "Sem 1 | Sem 2 | Sem 3 | Sem 4 | Sem 5 ",
    color: "#FF61A6",
  },
  {
    title: "MCT",
    subtitle: "Sem 1 | Sem 2 | Sem 3 | Sem 4 | Sem 5 ",
    color: "#FF6B35",
  },
  {
    title: "AI",
    subtitle: "Sem 1 | Sem 2 | Sem 3 | Sem 4 | Sem 5 ",
    color: "#e71c48ff",
  },
  {
    title: "CE",
    subtitle: "Sem 1 | Sem 2 | Sem 3 | Sem 4 | Sem 5 ",
    color: "#35ff61ff",
  },
  {
    title: "IT",
    subtitle: "Sem 1 | Sem 2 | Sem 3 | Sem 4 | Sem 5 ",
    color: "#20cfa3ff",
  },
];

function GoalSelection() {
  const navigate = useNavigate();

  const handleGoalClick = (goalTitle) => {
    navigate(`/goal-selection/${goalTitle}`);
  };

  return (
    <div className="goal-selection-container">
      <h2 className="goal-title">Select the goal you want...</h2>
      <div className="goal-grid">
        {goals.map((goal, index) => (
          <div
            key={index}
            className="goal-card"
            style={{ borderLeft: `6px solid ${goal.color}` }}
            onClick={() => handleGoalClick(goal.title)}
          >
            <h4>{goal.title}</h4>
            <p className="semesters">{goal.subtitle}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default GoalSelection;