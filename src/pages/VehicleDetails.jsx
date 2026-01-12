import { useParams, Link } from 'react-router-dom';
import { cars } from '../data/cars';
import './VehicleDetails.css';

const VehicleDetails = () => {
    const { id } = useParams();
    const car = cars.find(c => c.id === parseInt(id));

    if (!car) {
        return (
            <div className="container" style={{ marginTop: '4rem', textAlign: 'center' }}>
                <h2>Car not found</h2>
                <Link to="/vehicles" className="btn btn-primary">Back to Vehicles</Link>
            </div>
        );
    }

    return (
        <div className="vehicle-details-page container">
            <div className="details-header">
                <Link to="/vehicles" className="back-link">← Back to Fleet</Link>
                <h1 className="car-title">{car.name}</h1>
            </div>

            <div className="details-grid">
                <div className="details-image-container">
                    <img src={car.image} alt={car.name} className="details-image" />
                    <div className="details-badges">
                        <span className="badge type">{car.type}</span>
                        <span className="badge fuel">{car.fuel}</span>
                    </div>
                </div>

                <div className="details-info">
                    <div className="price-card">
                        <div className="price-header">
                            <span className="price-label">Daily Rate</span>
                            <span className="price-amount">₱{car.price.toLocaleString()}</span>
                        </div>
                        <p className="price-note">Includes basic insurance & tax</p>
                        <Link to={`/booking/${car.id}`} className="btn btn-primary btn-full">
                            Book This Car
                        </Link>
                    </div>

                    <div className="specs-grid">
                        <div className="spec-box">
                            <span className="spec-icon">⚙️</span>
                            <span className="spec-label">Transmission</span>
                            <span className="spec-value">{car.transmission}</span>
                        </div>
                        <div className="spec-box">
                            <span className="spec-icon">💺</span>
                            <span className="spec-label">Seats</span>
                            <span className="spec-value">{car.seats}</span>
                        </div>
                        <div className="spec-box">
                            <span className="spec-icon">⛽</span>
                            <span className="spec-label">Fuel Type</span>
                            <span className="spec-value">{car.fuel}</span>
                        </div>
                        <div className="spec-box">
                            <span className="spec-icon">🚀</span>
                            <span className="spec-label">0-60 mph</span>
                            <span className="spec-value">3.2s</span>
                        </div>
                    </div>

                    <div className="description-section">
                        <h3>Vehicle Description</h3>
                        <p>{car.description}</p>
                    </div>

                    <div className="features-section">
                        <h3>Key Features</h3>
                        <ul className="features-list-grid">
                            <li>Bluetooth Audio</li>
                            <li>Navigation System</li>
                            <li>Climate Control</li>
                            <li>Leather Interior</li>
                            <li>Parking Sensors</li>
                            <li>Apple CarPlay</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VehicleDetails;
