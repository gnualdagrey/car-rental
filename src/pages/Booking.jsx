import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import { cars } from '../data/cars';
import '../components/DatePickerOverride.css';
import './Booking.css';

const Booking = () => {
    const { id } = useParams();
    const car = cars.find(c => c.id === parseInt(id));
    const [step, setStep] = useState(1);
    const [isProcessing, setIsProcessing] = useState(false);

    const [formData, setFormData] = useState({
        startDate: null,
        endDate: null,
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        cardNumber: '',
        expiryDate: '',
        cvv: ''
    });

    if (!car) {
        return (
            <div className="container" style={{ marginTop: '4rem', textAlign: 'center' }}>
                <h2>Car not found</h2>
                <Link to="/vehicles" className="btn btn-primary">Back to Vehicles</Link>
            </div>
        );
    }

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const nextStep = () => setStep(step + 1);
    const prevStep = () => setStep(step - 1);

    const handlePayment = () => {
        setIsProcessing(true);
        // Simulate payment gateway delay
        setTimeout(() => {
            setIsProcessing(false);
            nextStep();
        }, 2000);
    };

    const renderStep1 = () => (
        <div className="booking-step">
            <h3>Select Dates</h3>
            <div className="form-group">
                <label>Pick-up Date</label>
                <DatePicker
                    selected={formData.startDate}
                    onChange={(date) => setFormData({ ...formData, startDate: date })}
                    selectsStart
                    startDate={formData.startDate}
                    endDate={formData.endDate}
                    minDate={new Date()}
                    excludeDates={car.unavailableDates}
                    placeholderText="Select start date"
                    className="date-picker-input"
                />
            </div>
            <div className="form-group">
                <label>Return Date</label>
                <DatePicker
                    selected={formData.endDate}
                    onChange={(date) => setFormData({ ...formData, endDate: date })}
                    selectsEnd
                    startDate={formData.startDate}
                    endDate={formData.endDate}
                    minDate={formData.startDate || new Date()}
                    excludeDates={car.unavailableDates}
                    placeholderText="Select end date"
                    disabled={!formData.startDate}
                />
            </div>
            <div className="booking-summary-preview">
                <p>Vehicle: <strong>{car.name}</strong></p>
                <p>Price: <strong>₱{car.price.toLocaleString()}/day</strong></p>
                {formData.startDate && formData.endDate && (
                    <p className="total-preview">
                        Total Days: {Math.ceil((formData.endDate - formData.startDate) / (1000 * 60 * 60 * 24)) + 1}
                    </p>
                )}
            </div>
            <button className="btn btn-primary" onClick={nextStep} disabled={!formData.startDate || !formData.endDate}>
                Continue
            </button>
        </div>
    );

    const renderStep2 = () => (
        <div className="booking-step">
            <h3>Personal Details</h3>
            <div className="form-row">
                <div className="form-group">
                    <label>First Name</label>
                    <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} />
                </div>
                <div className="form-group">
                    <label>Last Name</label>
                    <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} />
                </div>
            </div>
            <div className="form-group">
                <label>Email</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} />
            </div>
            <div className="form-group">
                <label>Phone</label>
                <input type="tel" name="phone" value={formData.phone} onChange={handleChange} />
            </div>
            <div className="btn-group">
                <button className="btn btn-secondary" onClick={prevStep}>Back</button>
                <button className="btn btn-primary" onClick={nextStep}>Continue</button>
            </div>
        </div>
    );

    const renderStep3 = () => (
        <div className="booking-step">
            <h3>Secure Payment</h3>
            <div className="payment-badges">
                <span>🔒 SSL Encrypted</span>
                <span>💳 Visa/Mastercard</span>
            </div>
            <div className="form-group">
                <label>Card Number</label>
                <input type="text" name="cardNumber" placeholder="0000 0000 0000 0000" value={formData.cardNumber} onChange={handleChange} />
            </div>
            <div className="form-row">
                <div className="form-group">
                    <label>Expiry Date</label>
                    <input type="text" name="expiryDate" placeholder="MM/YY" value={formData.expiryDate} onChange={handleChange} />
                </div>
                <div className="form-group">
                    <label>CVV</label>
                    <input type="text" name="cvv" placeholder="123" value={formData.cvv} onChange={handleChange} />
                </div>
            </div>

            <div className="booking-total">
                <h4>
                    Total to Pay: ₱
                    {formData.startDate && formData.endDate
                        ? (car.price * (Math.ceil((formData.endDate - formData.startDate) / (1000 * 60 * 60 * 24)) + 1)).toLocaleString()
                        : 0}
                </h4>
            </div>

            <div className="btn-group">
                <button className="btn btn-secondary" onClick={prevStep} disabled={isProcessing}>Back</button>
                <button className="btn btn-primary" onClick={handlePayment} disabled={isProcessing}>
                    {isProcessing ? 'Processing...' : 'Pay & Confirm'}
                </button>
            </div>
        </div>
    );

    const renderStep4 = () => (
        <div className="booking-step success">
            <div className="success-icon">✓</div>
            <h3>Booking Confirmed!</h3>
            <p>Thank you, {formData.firstName}. Your {car.name} is reserved.</p>
            <p>Pick-up: {formData.startDate?.toLocaleDateString()}</p>
            <p>Return: {formData.endDate?.toLocaleDateString()}</p>
            <Link to="/account" className="btn btn-primary" style={{ marginTop: '2rem', display: 'inline-block' }}>View My Bookings</Link>
        </div>
    );

    return (
        <div className="booking-page container">
            <h1 className="section-title">Complete Your Booking</h1>
            <div className="booking-container">
                <div className="booking-progress">
                    <div className={`step ${step >= 1 ? 'active' : ''}`}>1</div>
                    <div className="line"></div>
                    <div className={`step ${step >= 2 ? 'active' : ''}`}>2</div>
                    <div className="line"></div>
                    <div className={`step ${step >= 3 ? 'active' : ''}`}>3</div>
                    <div className="line"></div>
                    <div className={`step ${step >= 4 ? 'active' : ''}`}>4</div>
                </div>

                <div className="booking-content">
                    {step === 1 && renderStep1()}
                    {step === 2 && renderStep2()}
                    {step === 3 && renderStep3()}
                    {step === 4 && renderStep4()}
                </div>
            </div>
        </div>
    );
};

export default Booking;
