import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: 'What are your clinic hours?',
      answer: 'We are open Monday through Friday from 8:00 AM to 8:00 PM, and Saturday from 9:00 AM to 5:00 PM. We also provide 24/7 emergency services.'
    },
    {
      question: 'Do I need an appointment or can I walk in?',
      answer: 'While we accept walk-ins, we recommend scheduling an appointment to minimize wait times. You can book online or call us directly.'
    },
    {
      question: 'What insurance plans do you accept?',
      answer: 'We accept most major insurance plans including Medicare, Medicaid, Blue Cross Blue Shield, Aetna, Cigna, and United Healthcare. Please contact us to verify your specific plan.'
    },
    {
      question: 'How do I get my lab results?',
      answer: 'Lab results are typically available within 24-48 hours. You can access them through our patient portal or we can call you directly with the results.'
    },
    {
      question: 'Do you offer telemedicine consultations?',
      answer: 'Yes, we offer virtual consultations for appropriate medical concerns. You can book a telemedicine appointment through our online booking system.'
    },
    {
      question: 'What should I bring to my first appointment?',
      answer: 'Please bring your photo ID, insurance card, list of current medications, and any relevant medical records. Arriving 15 minutes early helps with paperwork.'
    }
  ];

  return (
    <section id="faq" className="faq">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">FAQ</span>
          <h2>Frequently Asked Questions</h2>
          <p>Find answers to common questions about our services and policies.</p>
        </div>
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`faq-item ${openIndex === index ? 'open' : ''}`}
            >
              <button
                className="faq-question"
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
              >
                <span>{faq.question}</span>
                <ChevronDown size={24} />
              </button>
              <div className="faq-answer">
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FAQ;
