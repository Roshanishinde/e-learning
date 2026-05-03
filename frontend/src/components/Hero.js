import React from 'react';
import './Hero.css';
import { useNavigate } from 'react-router-dom';

import img1 from '../Assets/Css/Images/banner1.jpeg';
import img2 from '../Assets/Css/Images/banner2.jpeg';
import img3 from '../Assets/Css/Images/banner3.jpeg';
import img4 from '../Assets/Css/Images/banner4.jpeg';

function Hero({ handleLoginClick, isLoggedIn }) {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    if (isLoggedIn) {
      navigate('/goal-selection');
    } else {
      handleLoginClick();
    }
  };

  return (
    <div className="hero-section">
      <div
        id="heroCarousel"
        className="carousel slide carousel-fade"
        data-bs-ride="carousel"
        data-bs-interval="3000" // Auto-slide every 3 seconds
      >
        {/* Dots (Indicators) */}
        <div className="carousel-indicators">
          {[0, 1, 2, 3].map((num) => (
            <button
              key={num}
              type="button"
              data-bs-target="#heroCarousel"
              data-bs-slide-to={num}
              className={num === 0 ? 'active' : ''}
              aria-current={num === 0 ? 'true' : undefined}
              aria-label={`Slide ${num + 1}`}
            ></button>
          ))}
        </div>

        {/* Slides */}
        <div className="carousel-inner">
          {[img1, img2, img3, img4].map((img, index) => (
            <div
              key={index}
              className={`carousel-item ${index === 0 ? 'active' : ''}`}
            >
              <img src={img} className="d-block w-100" alt={`Slide ${index + 1}`} />
              <div className="carousel-caption d-none d-md-block">
                <h1>
                  {index === 0
                    ? "One Stop Desk For All Diploma Needs"
                    : index === 1
                    ? 'Learn Anytime, Anywhere'
                    : 'From Notes To Knowledge All In One Desk'}
                </h1>
                <p>
                  {index === 0
                    ? 'Quality Education for Everyone'
                    : index === 1
                    ? 'Flexible and Accessible'
                    : 'One Desk, All Diploma Solutions'}
                </p>
                <button
                  className="btn btn-primary btn-lg"
                  onClick={handleGetStarted}
                >
                  Get Started
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Hero;