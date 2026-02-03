import React from 'react';
import { 
  Stethoscope, 
  TestTube, 
  Syringe, 
  Heart, 
  Baby, 
  Brain,
  Pill,
  Activity
} from 'lucide-react';

function Services() {
  const services = [
    {
      icon: Stethoscope,
      title: 'General Consultation',
      description: 'Comprehensive health checkups and medical consultations for all ages.'
    },
    {
      icon: TestTube,
      title: 'Lab Tests & Diagnostics',
      description: 'Complete range of laboratory tests with quick and accurate results.'
    },
    {
      icon: Syringe,
      title: 'Vaccinations',
      description: 'All essential vaccinations for children, adults, and travel requirements.'
    },
    {
      icon: Heart,
      title: 'Cardiac Care',
      description: 'ECG, blood pressure monitoring, and heart health assessments.'
    },
    {
      icon: Baby,
      title: 'Pediatric Care',
      description: 'Specialized healthcare services for infants, children, and adolescents.'
    },
    {
      icon: Brain,
      title: 'Mental Wellness',
      description: 'Counseling and support for stress, anxiety, and mental health concerns.'
    },
    {
      icon: Pill,
      title: 'Pharmacy Services',
      description: 'On-site pharmacy with quality medications and expert guidance.'
    },
    {
      icon: Activity,
      title: 'Minor Procedures',
      description: 'Wound care, minor surgeries, and outpatient procedures.'
    }
  ];

  return (
    <section id="services" className="services">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Our Services</span>
          <h2>Comprehensive Healthcare Solutions</h2>
          <p>We offer a wide range of medical services to meet all your healthcare needs under one roof.</p>
        </div>
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">
                <service.icon size={32} />
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <a href="#contact" className="service-link">
                Book Service <span>&rarr;</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
