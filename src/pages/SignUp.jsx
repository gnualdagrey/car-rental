import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GoogleLogin } from '@react-oauth/google';
import { useAuth } from '../context/AuthContext';
import './SignUp.css';

const SignUp = () => {
    const navigate = useNavigate();
    const { login, handleGoogleLoginSuccess } = useAuth();
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        confirmPassword: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate sign up logic
        const mockUser = {
            firstName: formData.firstName,
            lastName: formData.lastName,
            email: formData.email,
            picture: null
        };
        login(mockUser);
        navigate('/account');
    };

    const onGoogleSuccess = (credentialResponse) => {
        handleGoogleLoginSuccess(credentialResponse);
        navigate('/account');
    };

    return (
        <div className="signup-page container">
            <div className="signup-container">
                <h1 className="section-title">Create an Account</h1>
                <p className="section-subtitle">Join TurboRent and start driving today</p>

                <form className="signup-form" onSubmit={handleSubmit}>
                    <div className="google-login-wrapper">
                        <GoogleLogin
                            onSuccess={onGoogleSuccess}
                            onError={() => console.log('Login Failed')}
                        />
                    </div>

                    <div className="divider">
                        <span>OR</span>
                    </div>
                    <div className="form-row">
                        <div className="form-group">
                            <label>First Name</label>
                            <input
                                type="text"
                                name="firstName"
                                value={formData.firstName}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Last Name</label>
                            <input
                                type="text"
                                name="lastName"
                                value={formData.lastName}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Email Address</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Confirm Password</label>
                        <input
                            type="password"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <button type="submit" className="btn btn-primary btn-full">Sign Up</button>

                    <p className="auth-footer">
                        Already have an account? <Link to="/login">Sign In</Link>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default SignUp;
