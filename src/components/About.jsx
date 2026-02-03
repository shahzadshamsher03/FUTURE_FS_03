import React from 'react';
import { Award, Users, Heart, Clock } from 'lucide-react';

function About() {
  const features = [
    { icon: Award, title: 'Board Certified', desc: 'Licensed professionals' },
    { icon: Users, title: 'Expert Team', desc: 'Skilled medical staff' },
    { icon: Heart, title: 'Patient Care', desc: 'Compassionate service' },
    { icon: Clock, title: 'Available 24/7', desc: 'Emergency support' }
  ];

  return (
    <section id="about" className="about">
      <div className="container">
        <div className="about-content">
          <div className="about-image">
            <img 
              src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=500&h=600&fit=crop" 
              alt="Dr. Sarah Johnson"
            />
            <div className="experience-badge">
              <span className="exp-number">15+</span>
              <span className="exp-text">Years of Excellence</span>
            </div>
          </div>
          <div className="about-text">
            <span className="section-tag">About Us</span>
            <h2>Meet Dr. Sarah Johnson</h2>
            <p className="doctor-title">MD, FACP - Internal Medicine Specialist</p>
            <p>
              Dr. Sarah Johnson is a board-certified internal medicine physician with over 
              15 years of experience in patient care. She graduated with honors from 
              Johns Hopkins School of Medicine and completed her residency at Mayo Clinic.
            </p>
            <p>
              Her approach combines cutting-edge medical knowledge with compassionate 
              patient care. Dr. Johnson believes in treating the whole person, not just 
              symptoms, and takes time to understand each patient's unique health needs.
            </p>
            <div className="about-features">
              {features.map((feature, index) => (
                <div key={index} className="about-feature">
                  <feature.icon size={24} />
                  <div>
                    <h4>{feature.title}</h4>
                    <p>{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
