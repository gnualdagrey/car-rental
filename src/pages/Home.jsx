import Hero from '../components/Hero';
import CarCard from '../components/CarCard';
import { cars } from '../data/cars';
import { Link } from 'react-router-dom';

const Home = () => {
    const featuredCars = cars.slice(0, 3);

    return (
        <div className="home-page">
            <Hero />

            <section className="section container" style={{ marginTop: '4rem', marginBottom: '4rem' }}>
                <h2 className="section-title">Featured Vehicles</h2>
                <p className="section-subtitle">Choose from our top-rated premium fleet</p>

                <div className="grid-3">
                    {featuredCars.map(car => (
                        <CarCard key={car.id} car={car} />
                    ))}
                </div>

                <div style={{ textAlign: 'center', marginTop: '3rem' }}>
                    <Link to="/vehicles" className="btn btn-secondary">View All Vehicles</Link>
                </div>
            </section>

            <section className="promo-banner" style={{
                background: 'linear-gradient(90deg, #1a1a1a 0%, #2d2d2d 100%)',
                padding: '4rem 0',
                color: 'white',
                textAlign: 'center'
            }}>
                <div className="container">
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Summer Special Offer</h2>
                    <p style={{ fontSize: '1.2rem', marginBottom: '2rem', opacity: 0.9 }}>
                        Get 15% off on all sports cars this weekend. Use code SUMMER15.
                    </p>
                    <button className="btn btn-primary">Book Now</button>
                </div>
            </section>
        </div>
    );
};

export default Home;
