import { useState } from 'react';
import './FAQ.css';

const FAQItem = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className={`faq-item ${isOpen ? 'open' : ''}`} onClick={() => setIsOpen(!isOpen)}>
            <div className="faq-question">
                <h3>{question}</h3>
                <span className="faq-toggle">{isOpen ? '−' : '+'}</span>
            </div>
            <div className="faq-answer">
                <p>{answer}</p>
            </div>
        </div>
    );
};

const FAQ = () => {
    const faqs = [
        {
            question: "What documents do I need to rent a car?",
            answer: "You will need a valid driver's license held for at least 1 year, a valid ID or passport, and a credit card in the main driver's name for the security deposit."
        },
        {
            question: "Is insurance included in the rental price?",
            answer: "Basic insurance (Collision Damage Waiver and Theft Protection) is included in all our rentals. You can upgrade to full coverage for an additional daily fee."
        },
        {
            question: "Can I cancel my booking?",
            answer: "Yes, you can cancel your booking free of charge up to 48 hours before the pick-up time. Cancellations made within 48 hours may incur a fee."
        },
        {
            question: "Do you offer unlimited mileage?",
            answer: "Most of our rentals come with unlimited mileage. However, some high-performance sports cars may have a daily mileage limit. Please check the specific car details."
        },
        {
            question: "What is the fuel policy?",
            answer: "We operate on a 'Full to Full' policy. You will receive the car with a full tank and should return it with a full tank to avoid refueling charges."
        }
    ];

    return (
        <div className="faq-page container">
            <div className="faq-header">
                <h1 className="section-title">Frequently Asked Questions</h1>
                <p className="section-subtitle">Everything you need to know about renting with TurboRent</p>
            </div>

            <div className="faq-list">
                {faqs.map((faq, index) => (
                    <FAQItem key={index} question={faq.question} answer={faq.answer} />
                ))}
            </div>
        </div>
    );
};

export default FAQ;
