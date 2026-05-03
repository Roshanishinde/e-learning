import React from 'react';
import { useParams } from 'react-router-dom';
import './SubjectPage.css';

import videoImg from '../Assets/Css/Images/e_learning5.jpeg';
import notesImg from '../Assets/Css/Images/e_learning6.png';
import pyqImg from '../Assets/Css/Images/e_learning7.png';

const SubjectPage = () => {
  const { goal, semNumber, subjectCode } = useParams();

 const cards = [
  {
    title: 'Watch Video Lectures',
    description: 'Learn through curated videos.',
    link: `/subject/${goal}/${semNumber}/${subjectCode}/videos`,
    image: videoImg,
  },
  {
    title: 'Previous Year Questions',
    description: 'Practice with past exam papers.',
    link: `/subject/${goal}/${semNumber}/${subjectCode}/pyqs`,
    image: pyqImg,
  },
  {
    title: 'Notes',
    description: 'Download detailed notes.',
    link: `/subject/${goal}/${semNumber}/${subjectCode}/notes`,
    image: notesImg,
  },
];


  return (
    <div className="subject-page-wrapper">
      <h2 className="subject-heading">
        {goal} - Semester {semNumber} - Subject Code: {subjectCode}
      </h2>

      <div className="card-grid">
        {cards.map((card, index) => (
          <div className="info-card" key={index}>
            <div className="card-image-wrapper">
              <img src={card.image} alt={card.title} className="card-image-full" />
            </div>
            <div className="card-content">
              <h3>{card.title}</h3>
              <p>{card.description}</p>
              <a href={card.link} className="card-link">Explore →</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SubjectPage;