import { Link } from 'react-router-dom';
import './CarCard.css';

const CarCard = ({ car }) => {
    return (
        <div className="car-card">
            <div className="car-image-wrapper">
                <img src={car.image} alt={car.name} className="car-image" />
                <span className="car-type-badge">{car.type}</span>
            </div>
            <div className="car-details">
                <div className="car-header">
                    <h3 className="car-name">{car.name}</h3>
                    <p className="car-price">
                        ₱{car.price.toLocaleString()}<span className="price-period">/day</span>
                    </p>
                </div>

                <div className="car-specs">
                    <div className="spec-item">
                        <i className="spec-icon">⚙️</i> {car.transmission}
                    </div>
                    <div className="spec-item">
                        <i className="spec-icon">💺</i> {car.seats} Seats
                    </div>
                    <div className="spec-item">
                        <i className="spec-icon">⛽</i> {car.fuel}
                    </div>
                </div>

                <div className="card-actions">
                    <Link to={`/vehicles/${car.id}`} className="btn btn-secondary btn-half">Details</Link>
                    <Link to={`/booking/${car.id}`} className="btn btn-primary btn-half">Rent</Link>
                </div>
            </div>
        </div>

    );
};

export default CarCard;
