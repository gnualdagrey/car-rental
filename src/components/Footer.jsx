import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <h2 className="logo">Turbo<span className="logo-accent">Rent</span></h2>
                        <p className="footer-desc">
                            Premium car rental service for those who appreciate quality and performance.
                        </p>
                    </div>

                    <div className="footer-links">
                        <h3>Company</h3>
                        <ul>
                            <li><a href="/about">About Us</a></li>
                            <li><a href="/contact">Contact Us</a></li>
                            <li><a href="/blog">Blog</a></li>
                        </ul>
                    </div>

                    <div className="footer-links">
                        <h3>Support</h3>
                        <ul>
                            <li><a href="/help">Help Center</a></li>
                            <li><a href="/terms">Terms of Service</a></li>
                            <li><a href="/privacy">Privacy Policy</a></li>
                        </ul>
                    </div>

                    <div className="footer-newsletter">
                        <h3>Subscribe</h3>
                        <p>Get the latest updates and offers.</p>
                        <div className="newsletter-form">
                            <input type="email" placeholder="Your email" />
                            <button className="btn btn-primary">Go</button>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; 2026 TurboRent. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
