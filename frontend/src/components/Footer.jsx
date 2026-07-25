import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Mail, Phone, MapPin, Globe, MessageCircle, Share2 } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-grid">
          <div className="footer-col brand-col">
            <Link to="/" className="logo">
              <Briefcase className="logo-icon text-gold" size={28} />
              <span className="logo-text">Aura<span className="text-gold">Advisory</span></span>
            </Link>
            <p className="footer-description">
              Award-winning Chartered Accountant firm delivering premium financial, tax, and corporate advisory services to businesses worldwide.
            </p>
            <div className="social-links">
              <a href="#" className="social-link"><Globe size={20} /></a>
              <a href="#" className="social-link"><MessageCircle size={20} /></a>
              <a href="#" className="social-link"><Share2 size={20} /></a>
            </div>
          </div>
          
          <div className="footer-col">
            <h3>Quick Links</h3>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/pricing">Pricing</Link></li>
            </ul>
          </div>
          
          <div className="footer-col">
            <h3>Our Services</h3>
            <ul className="footer-links">
              <li><Link to="/services">Tax Filing & Compliance</Link></li>
              <li><Link to="/services">Corporate Audit</Link></li>
              <li><Link to="/services">Financial Advisory</Link></li>
              <li><Link to="/services">Company Registration</Link></li>
            </ul>
          </div>
          
          <div className="footer-col">
            <h3>Contact Us</h3>
            <ul className="contact-info">
              <li><MapPin size={18} className="text-gold" /> 123 Financial District, Suite 400, NY 10004</li>
              <li><Phone size={18} className="text-gold" /> +1 (555) 123-4567</li>
              <li><Mail size={18} className="text-gold" /> contact@auraadvisory.com</li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Aura Advisory. All rights reserved.</p>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
      
      {/* Decorative elements */}
      <div className="footer-glow glow-1"></div>
      <div className="footer-glow glow-2"></div>
    </footer>
  );
};

export default Footer;
