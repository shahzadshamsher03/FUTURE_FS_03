import React from 'react';
import { Calendar, Phone } from 'lucide-react';

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-bg"></div>
      <div className="container hero-content">
        <div className="hero-text">
          <h1>Compassionate Care, Expert Service</h1>
          <p>
            Welcome to MediCare Clinic, where your health is our priority. 
            We provide comprehensive medical care with a personal touch, 
            serving our community with dedication and expertise.
          </p>
          <div className="hero-buttons">
            <a href="#contact" className="btn btn-primary">
              <Calendar size={20} />
              Book Appointment
            </a>
            <a href="tel:+1234567890" className="btn btn-secondary">
              <Phone size={20} />
              Call Now
            </a>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">15+</span>
              <span className="stat-label">Years Experience</span>
            </div>
            <div className="stat">
              <span className="stat-number">10k+</span>
              <span className="stat-label">Happy Patients</span>
            </div>
            <div className="stat">
              <span className="stat-number">24/7</span>
              <span className="stat-label">Emergency Care</span>
            </div>
          </div>
        </div>
        <div className="hero-image">
          <div className="hero-image-container">
            <img 
              src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=600&h=700&fit=crop" 
              alt="Medical professional"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
