import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { user } = useAuth();

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <nav className="navbar">
            <div className="container navbar-container">
                <Link to="/" className="logo" onClick={() => setIsMenuOpen(false)}>
                    Turbo<span className="logo-accent">Rent</span>
                </Link>

                <div className="menu-icon" onClick={toggleMenu}>
                    <div className={isMenuOpen ? "bar open" : "bar"}></div>
                    <div className={isMenuOpen ? "bar open" : "bar"}></div>
                    <div className={isMenuOpen ? "bar open" : "bar"}></div>
                </div>

                <ul className={isMenuOpen ? "nav-links active" : "nav-links"}>
                    <li><Link to="/" onClick={toggleMenu}>Home</Link></li>
                    <li><Link to="/vehicles" onClick={toggleMenu}>Vehicles</Link></li>
                    <li><Link to="/about" onClick={toggleMenu}>About</Link></li>
                    <li><Link to="/faq" onClick={toggleMenu}>FAQ</Link></li>
                    <li className="mobile-only"><Link to="/account" onClick={toggleMenu}>My Account</Link></li>
                </ul>

                <div className="nav-actions desktop-only">
                    <Link to="/account" className="btn btn-secondary">My Account</Link>
                    {user ? (
                        <Link to="/account" className="user-profile">
                            {user.picture ? (
                                <img src={user.picture} alt={user.firstName} className="user-avatar" />
                            ) : (
                                <div className="user-avatar-placeholder">
                                    {user.firstName?.[0]}{user.lastName?.[0]}
                                </div>
                            )}
                            <span className="user-name">{user.firstName}</span>
                        </Link>
                    ) : (
                        <Link to="/signup" className="btn btn-primary">Sign Up</Link>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
