import { createContext, useState, useEffect, useContext } from 'react';
import { loginUser, registerUser } from '../services/api';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storedUser = localStorage.getItem('ecommerce_user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = async (email, password) => {
        try {
            const userData = await loginUser(email, password);
            setUser(userData);
            localStorage.setItem('ecommerce_user', JSON.stringify(userData));
            toast.success('Logged in successfully');
            return true;
        } catch (error) {
            toast.error(error.message || 'Login failed');
            return false;
        }
    };

    const register = async (name, email, password) => {
        try {
            const userData = await registerUser({ name, email, password });
            setUser(userData.data);
            localStorage.setItem('ecommerce_user', JSON.stringify(userData.data));
            toast.success('Registered successfully');
            return true;
        } catch (error) {
            toast.error(error.message || 'Registration failed');
            return false;
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('ecommerce_user');
        toast.success('Logged out');
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};
