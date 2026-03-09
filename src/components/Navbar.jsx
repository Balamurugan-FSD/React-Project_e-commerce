import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, LogOut, Shield } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useCart } from '../hooks/useCart';

export default function Navbar() {
    const { user, logout } = useAuth();
    const { cart } = useCart();
    const navigate = useNavigate();

    const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="bg-white shadow-md sticky top-0 z-50">
            <div className="container mx-auto px-4 py-3 flex justify-between items-center">
                <Link to="/" className="text-2xl font-bold text-primary flex items-center gap-2">
                    <span className="bg-primary text-white p-1 rounded">E</span>Commerce
                </Link>

                {/* Search could go here */}

                <div className="flex items-center gap-6">
                    <Link to="/" className="text-gray-600 hover:text-primary font-medium">Home</Link>

                    {user?.role === 'admin' && (
                        <Link to="/admin" className="text-gray-600 hover:text-primary font-medium flex items-center gap-1">
                            <Shield size={18} /> Admin
                        </Link>
                    )}

                    <Link to="/cart" className="relative text-gray-600 hover:text-primary p-1">
                        <ShoppingCart size={24} />
                        {cartCount > 0 && (
                            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                                {cartCount}
                            </span>
                        )}
                    </Link>

                    {user ? (
                        <div className="flex items-center gap-4">
                            <span className="text-sm font-medium text-gray-700 hidden md:block">Hi, {user.name}</span>
                            <button
                                onClick={handleLogout}
                                className="flex items-center gap-1 text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1.5 rounded-full transition-colors"
                                title="Logout"
                            >
                                <LogOut size={16} />
                            </button>
                        </div>
                    ) : (
                        <div className="flex items-center gap-3">
                            <Link to="/login" className="text-primary font-medium hover:underline">Login</Link>
                            <Link to="/register" className="bg-primary hover:bg-indigo-700 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors">
                                Sign Up
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
}
