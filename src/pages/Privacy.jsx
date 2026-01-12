import './Privacy.css';

const Privacy = () => {
    return (
        <div className="privacy-page container">
            <h1 className="section-title">Privacy Policy</h1>
            <p className="last-updated">Last Updated: January 1, 2026</p>

            <div className="privacy-content">
                <section>
                    <h2>1. Information We Collect</h2>
                    <p>
                        We collect information you provide directly to us, such as when you create an account, make a reservation, or contact customer support. This may include your name, email address, phone number, payment information, and driver's license details.
                    </p>
                </section>

                <section>
                    <h2>2. How We Use Your Information</h2>
                    <p>
                        We use your information to facilitate your car rental bookings, process payments, communicate with you about your reservation, and improve our services. We may also send you promotional emails if you opt-in.
                    </p>
                </section>

                <section>
                    <h2>3. Information Sharing</h2>
                    <p>
                        We do not sell your personal information. We may share your information with third-party service providers who help us operate our business, such as payment processors and insurance partners.
                    </p>
                </section>

                <section>
                    <h2>4. Data Security</h2>
                    <p>
                        We implement appropriate security measures to protect your personal information. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.
                    </p>
                </section>

                <section>
                    <h2>5. Your Rights</h2>
                    <p>
                        You have the right to access, correct, or delete your personal information. You can manage your account settings or contact us directly to exercise these rights.
                    </p>
                </section>

                <section>
                    <h2>6. Contact Us</h2>
                    <p>
                        If you have any questions about this Privacy Policy, please contact us at privacy@turborent.com.
                    </p>
                </section>
            </div>
        </div>
    );
};

export default Privacy;
