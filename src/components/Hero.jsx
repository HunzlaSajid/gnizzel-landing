import React from 'react';

export default function Hero() {
  const handleGetStarted = () => {
    alert('Thank you for getting started with Gnizzel!');
  };

  return (
    <div className="hero-content">
      <h1 className="hero-title">
        Consult a <span className="highlight-text">Dental</span> any time, anywhere by <span className="highlight-text">Joining Us</span>
      </h1>
      <p className="hero-subtitle">
        Find New Patients And Get Your Old Customers To Visit You More Often. 
        Post An Deal And Post Last Minute Appointments In An Easy Way.
      </p>
      <button className="hero-cta-btn" onClick={handleGetStarted}>
        GET STARTED
      </button>
    </div>
  );
}