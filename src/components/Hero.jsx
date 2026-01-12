import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Hero.css';

const Hero = () => {
    const navigate = useNavigate();
    const [location, setLocation] = useState('');
    const [pickupDate, setPickupDate] = useState('');
    const [returnDate, setReturnDate] = useState('');

    const handleSearch = () => {
        // In a real app, we would validate and pass these params
        // For this demo, we'll just navigate to the vehicles page
        // and maybe show a toast or filter based on availability logic
        navigate('/vehicles?search=true');
    };

    return (
        <header className="hero">
            <div className="hero-overlay"></div>
            <div className="container hero-content">
                <h1 className="hero-title">
                    Drive Your <span className="text-primary">Dream</span> Today
                </h1>
                <p className="hero-subtitle">
                    Experience the thrill of the open road with our premium fleet of luxury and sports cars.
                </p>

                <div className="search-box">
                    <div className="search-field">
                        <label>Location</label>
                        <input
                            type="text"
                            placeholder="Where to pick up?"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                        />
                    </div>
                    <div className="search-field">
                        <label>Pick-up Date</label>
                        <input
                            type="date"
                            value={pickupDate}
                            onChange={(e) => setPickupDate(e.target.value)}
                        />
                    </div>
                    <div className="search-field">
                        <label>Return Date</label>
                        <input
                            type="date"
                            value={returnDate}
                            onChange={(e) => setReturnDate(e.target.value)}
                        />
                    </div>
                    <button className="btn btn-primary search-btn" onClick={handleSearch}>
                        Search Cars
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Hero;
