import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>Zomato Clone</h3>
          <p>Discover the best food & drinks in your city</p>
        </div>
        
        <div className="footer-section">
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/menu">Menu</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
        </div>
        
        <div className="footer-section">
          <h4>Follow Us</h4>
          <div className="social-links">
            <a href="#facebook">Facebook</a>
            <a href="#twitter">Twitter</a>
            <a href="#instagram">Instagram</a>
          </div>
        </div>
        
        <div className="footer-section">
          <h4>Contact Info</h4>
          <p>📧 info@zomatoclone.com</p>
          <p>📞 +1 234 567 8900</p>
          <p>📍 123 Food Street, City</p>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; 2025 Zomato Clone. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;