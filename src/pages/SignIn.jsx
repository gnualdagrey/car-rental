import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GoogleLogin } from '@react-oauth/google';
import { useAuth } from '../context/AuthContext';
import './SignIn.css';

const SignIn = () => {
    const navigate = useNavigate();
    const { login, handleGoogleLoginSuccess } = useAuth();
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate standard sign in
        const mockUser = {
            firstName: 'Geoffrey',
            lastName: 'Grey',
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
        <div className="signin-page container">
            <div className="signin-container">
                <h1 className="section-title">Welcome Back</h1>
                <p className="section-subtitle">Sign in to your TurboRent account</p>

                <form className="signin-form" onSubmit={handleSubmit}>
                    <div className="google-login-wrapper">
                        <GoogleLogin
                            onSuccess={onGoogleSuccess}
                            onError={() => console.log('Login Failed')}
                            useOneTap
                        />
                    </div>

                    <div className="divider">
                        <span>OR</span>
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

                    <div className="form-actions">
                        <div className="remember-me">
                            <input type="checkbox" id="remember" />
                            <label htmlFor="remember">Remember me</label>
                        </div>
                        <a href="#" className="forgot-password">Forgot Password?</a>
                    </div>

                    <button type="submit" className="btn btn-primary btn-full">Sign In</button>

                    <p className="auth-footer">
                        Don't have an account? <Link to="/signup">Sign Up</Link>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default SignIn;
