import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Facebook, Twitter, Instagram, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-col">
          <Link to="/" className="logo" style={{ marginBottom: '0' }}>
            <Shield className="logo-icon" size={28} />
            <span className="logo-text">SafeguardOnline</span>
          </Link>
          <p>
            Empowering citizens with a secure and transparent platform for crime reporting and investigation tracking.
          </p>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/report">Report Crime</Link></li>
            <li><Link to="/track">Track Complaint</Link></li>
            <li><Link to="/dashboard">Citizen Dashboard</Link></li>
            <li><Link to="/portal">Police Portal</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Emergency Contacts</h4>
          <div className="emergency-item">
            <span style={{ color: '#ef4444', fontWeight: 'bold' }}>Police:</span>
            <span style={{ fontSize: '1.2rem', fontWeight: '800' }}>100</span>
          </div>
          <div className="emergency-item">
            <span style={{ color: '#ef4444', fontWeight: 'bold' }}>Emergency:</span>
            <span style={{ fontSize: '1.2rem', fontWeight: '800' }}>112</span>
          </div>
        </div>

        <div className="footer-col">
          <h4>Social Media</h4>
          <div className="social-links">
            <a href="#" className="social-icon" aria-label="Facebook"><Facebook size={20} /></a>
            <a href="#" className="social-icon" aria-label="Twitter"><Twitter size={20} /></a>
            <a href="#" className="social-icon" aria-label="Instagram"><Instagram size={20} /></a>
          </div>
        </div>
      </div>
      <div className="footer-bottom text-center">
        <p>&copy; 2026 SafeguardOnline - Public Safety Management System. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
