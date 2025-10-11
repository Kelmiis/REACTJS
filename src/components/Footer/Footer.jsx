import React from 'react';
import './Footer.css'; 

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-main-container">

        <div className="footer-company-logo">
          <img src="/public/images/logo2.png" alt="Logo OneLibro" className="company-icon" />
          <span className="company-name">OneLibro</span>
        </div>
        <div className="footer-location-group">
          <svg 
            className="footer-icon" 
            xmlns="http://www.w3.org/2000/svg" 
            viewBox="0 0 24 24" 
            fill="currentColor"
          >
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
          </svg>
          <div className="footer-text">
            <p>Copiapó, Atacama</p>
            <p>Chile</p>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;