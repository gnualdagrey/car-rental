import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './UserAccount.css';

const UserAccount = () => {
    const [activeTab, setActiveTab] = useState('bookings');
    const navigate = useNavigate();
    const { user: authUser, logout } = useAuth();

    // Redirect to login if no user is logged in
    useEffect(() => {
        if (!authUser) {
            navigate('/login');
        }
    }, [authUser, navigate]);

    const [user, setUser] = useState({
        firstName: authUser?.firstName || 'Geoffrey',
        lastName: authUser?.lastName || 'Grey',
        email: authUser?.email || 'geoffrey@example.com',
        phone: '+63 917 123 4567',
        address: 'Manila, Philippines'
    });

    const bookings = [
        {
            id: 'BK-7829',
            car: 'Toyota Fortuner',
            dates: 'Oct 12 - Oct 15, 2025',
            status: 'Completed',
            total: 13500
        },
        {
            id: 'BK-9921',
            car: 'Toyota Vios',
            dates: 'Dec 24 - Dec 26, 2025',
            status: 'Upcoming',
            total: 5000
        }
    ];

    const handleInputChange = (e) => {
        setUser({ ...user, [e.target.name]: e.target.value });
    };

    const handleSave = () => {
        alert('Profile updated successfully!');
    };

    const handleLogout = () => {
        logout(); // logout now handles redirect internally
    };

    return (
        <div className="account-page container">
            <div className="account-header">
                {authUser?.picture ? (
                    <img src={authUser.picture} alt={user.firstName} className="user-avatar-large" />
                ) : (
                    <div className="user-avatar">
                        {user.firstName[0]}{user.lastName[0]}
                    </div>
                )}
                <div className="user-info">
                    <h1>{user.firstName} {user.lastName}</h1>
                    <p>{user.email}</p>
                </div>
            </div>

            <div className="account-layout">
                <aside className="account-sidebar">
                    <button
                        className={`sidebar-link ${activeTab === 'bookings' ? 'active' : ''}`}
                        onClick={() => setActiveTab('bookings')}
                    >
                        My Bookings
                    </button>
                    <button
                        className={`sidebar-link ${activeTab === 'profile' ? 'active' : ''}`}
                        onClick={() => setActiveTab('profile')}
                    >
                        Profile Settings
                    </button>
                    <button className="sidebar-link logout" onClick={handleLogout}>Sign Out</button>
                </aside>

                <main className="account-content">
                    {activeTab === 'bookings' ? (
                        <div className="bookings-tab">
                            <h2>My Bookings</h2>
                            {bookings.length > 0 ? (
                                <div className="bookings-list">
                                    {bookings.map(booking => (
                                        <div key={booking.id} className="booking-card">
                                            <div className="booking-header">
                                                <span className="booking-id">#{booking.id}</span>
                                                <span className={`status-badge ${booking.status.toLowerCase()}`}>
                                                    {booking.status}
                                                </span>
                                            </div>
                                            <div className="booking-details">
                                                <h3>{booking.car}</h3>
                                                <p className="booking-dates">{booking.dates}</p>
                                                <p className="booking-total">Total: ₱{booking.total.toLocaleString()}</p>
                                            </div>
                                            <div className="booking-actions">
                                                <button className="btn btn-secondary btn-sm">View Details</button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p>No bookings found.</p>
                            )}
                        </div>
                    ) : (
                        <div className="profile-tab">
                            <h2>Edit Profile</h2>
                            <div className="profile-form">
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>First Name</label>
                                        <input type="text" name="firstName" value={user.firstName} onChange={handleInputChange} />
                                    </div>
                                    <div className="form-group">
                                        <label>Last Name</label>
                                        <input type="text" name="lastName" value={user.lastName} onChange={handleInputChange} />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label>Email</label>
                                    <input type="email" name="email" value={user.email} onChange={handleInputChange} />
                                </div>
                                <div className="form-group">
                                    <label>Phone</label>
                                    <input type="tel" name="phone" value={user.phone} onChange={handleInputChange} />
                                </div>
                                <div className="form-group">
                                    <label>Address</label>
                                    <input type="text" name="address" value={user.address} onChange={handleInputChange} />
                                </div>
                                <button className="btn btn-primary" onClick={handleSave}>Save Changes</button>
                            </div>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};

export default UserAccount;
