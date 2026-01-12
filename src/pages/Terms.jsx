import './Terms.css';

const Terms = () => {
    return (
        <div className="terms-page container">
            <h1 className="section-title">Terms of Service</h1>
            <p className="last-updated">Last Updated: January 1, 2026</p>

            <div className="terms-content">
                <section>
                    <h2>1. Agreement to Terms</h2>
                    <p>
                        By accessing or using our services, you agree to be bound by these Terms. If you disagree with any part of the terms, then you may not access the service.
                    </p>
                </section>

                <section>
                    <h2>2. Rental Requirements</h2>
                    <p>
                        To rent a vehicle, you must be at least 21 years old (25 for certain luxury models), possess a valid driver's license, and provide a major credit card for the security deposit.
                    </p>
                </section>

                <section>
                    <h2>3. Vehicle Use</h2>
                    <p>
                        The vehicle must not be used for illegal purposes, racing, off-roading (unless specified), or subleasing. Smoking is strictly prohibited in all vehicles.
                    </p>
                </section>

                <section>
                    <h2>4. Insurance and Liability</h2>
                    <p>
                        Basic insurance is included. However, the renter is responsible for any damage to the vehicle not covered by the insurance policy, up to the deductible amount.
                    </p>
                </section>

                <section>
                    <h2>5. Cancellation Policy</h2>
                    <p>
                        Free cancellation is available up to 48 hours before the scheduled pick-up time. Cancellations made within 48 hours may incur a fee equivalent to one day's rental.
                    </p>
                </section>
            </div>
        </div>
    );
};

export default Terms;
