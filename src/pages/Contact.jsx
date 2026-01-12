import { useState } from 'react';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Message sent! We will get back to you shortly.');
        setFormData({ name: '', email: '', subject: '', message: '' });
    };

    return (
        <div className="contact-page container">
            <div className="contact-header">
                <h1 className="section-title">Contact Us</h1>
                <p className="section-subtitle">We'd love to hear from you</p>
            </div>

            <div className="contact-layout">
                <div className="contact-info-panel">
                    <div className="info-item">
                        <h3>📍 Visit Us</h3>
                        <p>123 Speedster Lane<br />Automotive City, AC 90210</p>
                    </div>
                    <div className="info-item">
                        <h3>📞 Call Us</h3>
                        <p>+1 (555) 123-4567<br />Mon-Fri, 9am - 6pm</p>
                    </div>
                    <div className="info-item">
                        <h3>✉️ Email Us</h3>
                        <p>support@turborent.com<br />info@turborent.com</p>
                    </div>
                </div>

                <div className="contact-form-panel">
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Your Name</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Email Address</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Subject</label>
                            <input
                                type="text"
                                name="subject"
                                value={formData.subject}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Message</label>
                            <textarea
                                name="message"
                                rows="5"
                                value={formData.message}
                                onChange={handleChange}
                                required
                            ></textarea>
                        </div>
                        <button type="submit" className="btn btn-primary">Send Message</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Contact;
