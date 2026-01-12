import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import CarCard from '../components/CarCard';
import { cars } from '../data/cars';
import './Vehicles.css';

const Vehicles = () => {
    const [searchParams] = useSearchParams();
    const [filterType, setFilterType] = useState('All');
    const [priceRange, setPriceRange] = useState(15000);
    const [isSearching, setIsSearching] = useState(false);

    useEffect(() => {
        if (searchParams.get('search')) {
            setIsSearching(true);
            // Simulate search delay
            setTimeout(() => setIsSearching(false), 800);
        }
    }, [searchParams]);

    const filteredCars = cars.filter(car => {
        const typeMatch = filterType === 'All' || car.type === filterType;
        const priceMatch = car.price <= priceRange;
        return typeMatch && priceMatch;
    });

    const carTypes = ['All', ...new Set(cars.map(car => car.type))];

    return (
        <div className="vehicles-page container" style={{ marginTop: '2rem' }}>
            <div className="vehicles-header">
                <h1 className="section-title">Our Fleet</h1>
                <p className="section-subtitle">Find the perfect ride for your journey</p>
            </div>

            <div className="vehicles-layout">
                <aside className="filters-sidebar">
                    <div className="filter-group">
                        <h3>Vehicle Type</h3>
                        <div className="filter-options">
                            {carTypes.map(type => (
                                <button
                                    key={type}
                                    className={`filter-chip ${filterType === type ? 'active' : ''}`}
                                    onClick={() => setFilterType(type)}
                                >
                                    {type}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="filter-group">
                        <h3>Max Price: ₱{priceRange.toLocaleString()}/day</h3>
                        <input
                            type="range"
                            min="2000"
                            max="20000"
                            step="500"
                            value={priceRange}
                            onChange={(e) => setPriceRange(Number(e.target.value))}
                            className="price-slider"
                        />
                    </div>
                </aside>

                <main className="vehicles-grid">
                    {isSearching ? (
                        <div className="loading-state">
                            <div className="spinner"></div>
                            <p>Searching availability...</p>
                        </div>
                    ) : filteredCars.length > 0 ? (
                        <div className="grid-3">
                            {filteredCars.map(car => (
                                <CarCard key={car.id} car={car} />
                            ))}
                        </div>
                    ) : (
                        <div className="no-results">
                            <h3>No vehicles found</h3>
                            <p>Try adjusting your filters.</p>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};

export default Vehicles;
