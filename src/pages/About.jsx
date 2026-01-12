import './About.css';

const About = () => {
    return (
        <div className="about-page container">
            <div className="about-header">
                <h1 className="section-title">About TurboRent</h1>
                <p className="section-subtitle">Driving the future of premium car rentals</p>
            </div>

            <div className="about-content">
                <section className="about-section">
                    <div className="about-text">
                        <h2>Our Mission</h2>
                        <p>
                            At TurboRent, our mission is simple: to provide an unforgettable driving experience.
                            We believe that the journey is just as important as the destination. That's why we've
                            curated a fleet of the world's most desirable vehicles, ensuring that every mile you
                            drive is a memory in the making.
                        </p>
                    </div>
                    <div className="about-image">
                        <img src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=2070&auto=format&fit=crop" alt="Our Mission" />
                    </div>
                </section>

                <section className="about-section reverse">
                    <div className="about-text">
                        <h2>Why Choose Us?</h2>
                        <ul className="features-list">
                            <li>
                                <strong>Premium Fleet:</strong> Only the best models from top manufacturers.
                            </li>
                            <li>
                                <strong>Seamless Booking:</strong> A digital-first experience that saves you time.
                            </li>
                            <li>
                                <strong>24/7 Support:</strong> We're always here to help, wherever the road takes you.
                            </li>
                            <li>
                                <strong>Transparent Pricing:</strong> No hidden fees, ever.
                            </li>
                        </ul>
                    </div>
                    <div className="about-image">
                        <img src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=2070&auto=format&fit=crop" alt="Why Choose Us" />
                    </div>
                </section>

                <section className="contact-section">
                    <h2>Contact Us</h2>
                    <div className="contact-grid">
                        <div className="contact-card">
                            <h3>Customer Service</h3>
                            <p>support@turborent.com</p>
                            <p>+1 (555) 123-4567</p>
                        </div>
                        <div className="contact-card">
                            <h3>Headquarters</h3>
                            <p>123 Speedster Lane</p>
                            <p>Automotive City, AC 90210</p>
                        </div>
                        <div className="contact-card">
                            <h3>Hours</h3>
                            <p>Mon-Sun: 24 Hours</p>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default About;
