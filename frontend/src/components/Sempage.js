import React from 'react';
import { useParams, Link } from 'react-router-dom';

const mockSubjects = {
  1: ["Maths", "Physics", "English"],
  2: ["Programming", "Electronics", "Logic"],
  3: ["DBMS", "OOP", "OS"],
};

function Sempage() {
  const { branch, semNumber } = useParams();
  const subjects = mockSubjects[semNumber] || [];
 
  return (
    <div style={{ padding: '20px' }}>
      <h2>{branch} - Semester {semNumber}</h2>
      <ul>
        {subjects.map((subj, i) => (
          <li key={i}>
            <Link to={`/course/${branch}/sem/${semNumber}/${subj}`}>{subj}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Sempage;
