import './HelpCenter.css';

const HelpCenter = () => {
    const topics = [
        { title: "Booking & Reservations", icon: "📅" },
        { title: "Payments & Billing", icon: "💳" },
        { title: "Insurance & Coverage", icon: "🛡️" },
        { title: "Account Management", icon: "👤" },
        { title: "Vehicle Guide", icon: "🚗" },
        { title: "Roadside Assistance", icon: "🆘" }
    ];

    return (
        <div className="help-page container">
            <div className="help-header">
                <h1 className="section-title">Help Center</h1>
                <p className="section-subtitle">How can we assist you today?</p>
                <div className="help-search">
                    <input type="text" placeholder="Search for help articles..." />
                    <button className="btn btn-primary">Search</button>
                </div>
            </div>

            <div className="help-topics">
                {topics.map((topic, index) => (
                    <div key={index} className="topic-card">
                        <div className="topic-icon">{topic.icon}</div>
                        <h3>{topic.title}</h3>
                    </div>
                ))}
            </div>

            <div className="help-contact">
                <h2>Still need help?</h2>
                <p>Our support team is available 24/7.</p>
                <button className="btn btn-secondary">Contact Support</button>
            </div>
        </div>
    );
};

export default HelpCenter;
