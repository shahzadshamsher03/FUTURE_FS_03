import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, ArrowUp } from 'lucide-react';

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="logo">
              <div className="logo-icon">M</div>
              <span>MediCare Clinic</span>
            </div>
            <p>
              Providing compassionate healthcare services to our community 
              for over 15 years. Your health, our priority.
            </p>
            <div className="social-links">
              <a href="#" aria-label="Facebook"><Facebook size={20} /></a>
              <a href="#" aria-label="Twitter"><Twitter size={20} /></a>
              <a href="#" aria-label="Instagram"><Instagram size={20} /></a>
              <a href="#" aria-label="LinkedIn"><Linkedin size={20} /></a>
            </div>
          </div>
          <div className="footer-links">
            <h4>Quick Links</h4>
            <a href="#home">Home</a>
            <a href="#about">About Us</a>
            <a href="#services">Services</a>
            <a href="#gallery">Gallery</a>
            <a href="#contact">Contact</a>
          </div>
          <div className="footer-links">
            <h4>Services</h4>
            <a href="#services">General Consultation</a>
            <a href="#services">Lab Tests</a>
            <a href="#services">Vaccinations</a>
            <a href="#services">Cardiac Care</a>
            <a href="#services">Pediatric Care</a>
          </div>
          <div className="footer-links">
            <h4>Contact Info</h4>
            <p>123 Healthcare Avenue</p>
            <p>Medical District, City 12345</p>
            <p>+1 (234) 567-890</p>
            <p>info@medicareclinic.com</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} MediCare Clinic. All rights reserved.</p>
          <button className="scroll-top" onClick={scrollToTop} aria-label="Scroll to top">
            <ArrowUp size={20} />
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
