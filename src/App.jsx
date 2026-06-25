import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import SignInCard from './components/SignInCard';
import SignUpCard from './components/SignUpCard';
import logo1 from './assets/logo1.svg';
import clinicImage from './assets/clinic_scale.png';

export default function App() {
  const [view, setView] = useState('signin'); // 'signin' or 'signup'

  if (view === 'signup') {
    return (
      <div className="signup-page-container">
        {/* Left Column - Background Image with logo1 overlay */}
        <div className="signup-left-col">
          <div className="signup-logo-overlay">
            <img 
              src={logo1} 
              alt="Gnizzel Logo" 
              className="signup-logo-img" 
              onClick={() => setView('signin')} 
            />
          </div>
          <img 
            src={clinicImage} 
            alt="Clinic Scale background" 
            className="signup-bg-image" 
          />
        </div>
        
        {/* Right Column - Sign Up Form */}
        <div className="signup-right-col">
          <SignUpCard setView={setView} />
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      {/* Decorative Vector Wave Backgrounds for Sign In page */}
      <div className="bg-decorations">
        <svg className="wave-top-right" viewBox="0 0 800 700" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M120 0C320 200 450 150 580 320C710 490 680 580 800 680V0H120Z" fill="url(#paint0_linear)"/>
          <defs>
            <linearGradient id="paint0_linear" x1="460" y1="0" x2="680" y2="580" gradientUnits="userSpaceOnUse">
              <stop stopColor="#21d0be" stopOpacity="0.45" />
              <stop offset="1" stopColor="#a5f3e9" stopOpacity="0.15" />
            </linearGradient>
          </defs>
        </svg>

        <svg className="wave-bottom-left" viewBox="0 0 500 600" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M0 600V120C120 180 180 100 280 250C380 400 350 480 500 600H0Z" fill="url(#paint1_linear)"/>
          <defs>
            <linearGradient id="paint1_linear" x1="0" y1="360" x2="380" y2="600" gradientUnits="userSpaceOnUse">
              <stop stopColor="#21d0be" stopOpacity="0.25" />
              <stop offset="1" stopColor="#e6faf7" stopOpacity="0.8" />
            </linearGradient>
          </defs>
        </svg>

        <svg className="wave-middle-bottom" viewBox="0 0 600 300" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M600 300V0C500 80 420 50 300 150C180 250 120 220 0 300H600Z" fill="url(#paint2_linear)"/>
          <defs>
            <linearGradient id="paint2_linear" x1="400" y1="150" x2="600" y2="300" gradientUnits="userSpaceOnUse">
              <stop stopColor="#21d0be" stopOpacity="0.15" />
              <stop offset="1" stopColor="#a5f3e9" stopOpacity="0.05" />
            </linearGradient>
          </defs>
        </svg>

        <div className="circle-decor-1"></div>
        <div className="circle-decor-2"></div>
        <div className="plus-decor-1">+</div>
        <div className="plus-decor-2">+</div>
        <div className="plus-decor-3">+</div>
      </div>

      <Header setView={setView} />
      
      <main className="main-content">
        <Hero />
        <SignInCard />
      </main>
    </div>
  );
}