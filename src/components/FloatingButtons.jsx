import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';

function FloatingButtons() {
  return (
    <div className="floating-buttons">
      <a
        href="https://wa.me/1234567890"
        className="floating-btn whatsapp"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact on WhatsApp"
      >
        <MessageCircle size={24} />
      </a>
      <a
        href="tel:+1234567890"
        className="floating-btn call"
        aria-label="Call us"
      >
        <Phone size={24} />
      </a>
    </div>
  );
}

export default FloatingButtons;
