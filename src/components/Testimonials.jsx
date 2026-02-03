import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

function Testimonials() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const testimonials = [
    {
      name: 'Jennifer Adams',
      role: 'Regular Patient',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      text: 'Dr. Johnson and her team are absolutely wonderful. They take the time to listen and explain everything thoroughly. I have been coming here for 5 years and would not go anywhere else.',
      rating: 5
    },
    {
      name: 'Michael Thompson',
      role: 'Patient since 2020',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      text: 'The clinic is modern, clean, and the staff is incredibly professional. Wait times are minimal and the care is exceptional. Highly recommend for anyone looking for quality healthcare.',
      rating: 5
    },
    {
      name: 'Sarah Williams',
      role: 'Parent of Patient',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
      text: 'My children love visiting this clinic. The pediatric care is outstanding and Dr. Johnson always makes them feel comfortable. The vaccination process was smooth and stress-free.',
      rating: 5
    },
    {
      name: 'Robert Chen',
      role: 'Business Professional',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
      text: 'As someone with a busy schedule, I appreciate the efficiency here. Online booking works great, minimal waiting, and comprehensive health checkups. Five stars all the way!',
      rating: 5
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="testimonials">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Testimonials</span>
          <h2>What Our Patients Say</h2>
          <p>Real stories from real patients about their experience at MediCare Clinic.</p>
        </div>
        <div className="testimonials-slider">
          <button className="slider-btn slider-prev" onClick={prevSlide}>
            <ChevronLeft size={24} />
          </button>
          <div className="testimonials-track">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={`testimonial-card ${index === currentSlide ? 'active' : ''}`}
                style={{
                  transform: `translateX(${(index - currentSlide) * 100}%)`,
                  opacity: index === currentSlide ? 1 : 0
                }}
              >
                <Quote className="quote-icon" size={48} />
                <p className="testimonial-text">{testimonial.text}</p>
                <div className="testimonial-rating">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={18} fill="#FFD700" color="#FFD700" />
                  ))}
                </div>
                <div className="testimonial-author">
                  <img src={testimonial.image} alt={testimonial.name} />
                  <div>
                    <h4>{testimonial.name}</h4>
                    <span>{testimonial.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button className="slider-btn slider-next" onClick={nextSlide}>
            <ChevronRight size={24} />
          </button>
        </div>
        <div className="slider-dots">
          {testimonials.map((_, index) => (
            <button
              key={index}
              className={`dot ${index === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
