import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import logo from '../assets/logo.svg';

export default function Header({ setView }) {
  const [langOpen, setLangOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState('English');
  const dropdownRef = useRef(null);

  const languages = ['English', 'Español', 'Français', 'Deutsch', '日本語'];

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setLangOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="header-bar">
      <div className="header-container">
        <div className="header-left-spacer"></div>

        {/* Center Logo */}
        <div className="logo-container">
          <a 
            href="/" 
            className="logo-link"
            onClick={(e) => {
              e.preventDefault();
              if (typeof setView === 'function') setView('signin');
            }}
          >
            <img src={logo} alt="Gnizzel Logo" className="logo-image" />
          </a>
        </div>

        {/* Right Actions */}
        <div className="header-actions">
          <div className="lang-dropdown-wrapper" ref={dropdownRef}>
            <button 
              className={`header-btn outline-btn lang-btn ${langOpen ? 'active' : ''}`}
              onClick={() => setLangOpen(!langOpen)}
              aria-haspopup="true"
              aria-expanded={langOpen}
            >
              <span>{selectedLang}</span>
              <ChevronDown className={`icon-chevron ${langOpen ? 'rotated' : ''}`} size={16} />
            </button>

            {langOpen && (
              <ul className="lang-dropdown-menu">
                {languages.map((lang) => (
                  <li key={lang}>
                    <button
                      className={`lang-option-btn ${selectedLang === lang ? 'selected' : ''}`}
                      onClick={() => {
                        setSelectedLang(lang);
                        setLangOpen(false);
                      }}
                    >
                      {lang}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <button 
            className="header-btn outline-btn signup-btn"
            onClick={() => {
              if (typeof setView === 'function') setView('signup');
            }}
          >
            Sign up
          </button>
        </div>
      </div>
    </header>
  );
}