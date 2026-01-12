import { createContext, useState, useContext, useEffect } from 'react';
import { googleLogout } from '@react-oauth/google';
import { jwtDecode } from 'jwt-decode';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    // Check for existing session on load
    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    const login = (userData) => {
        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
    };

    const logout = () => {
        try {
            googleLogout();
        } catch (error) {
            console.log('Google logout error:', error);
        }
        setUser(null);
        localStorage.removeItem('user');
        localStorage.clear(); // Clear all localStorage
        // Redirect to signup page after logout
        window.location.href = '/signup';
    };

    const handleGoogleLoginSuccess = (credentialResponse) => {
        const decoded = jwtDecode(credentialResponse.credential);
        const userData = {
            firstName: decoded.given_name,
            lastName: decoded.family_name,
            email: decoded.email,
            picture: decoded.picture,
            id: decoded.sub
        };
        login(userData);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, handleGoogleLoginSuccess }}>
            {children}
        </AuthContext.Provider>
    );
};
