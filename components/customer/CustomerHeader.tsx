
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useCart } from '../../hooks/useCart';
import Button from '../shared/Button';
import { MOCK_RESTAURANT_NAME } from '../../constants';

const CustomerHeader: React.FC = () => {
    const { user, logout } = useAuth();
    const { cartCount } = useCart();
    const location = useLocation();

    return (
        <header className="bg-white shadow-md sticky top-0 z-20">
            <nav className="container mx-auto px-4 py-3 flex justify-between items-center">
                <Link to="/" className="text-xl font-bold text-primary">{MOCK_RESTAURANT_NAME}</Link>
                <div className="flex items-center space-x-4">
                    {cartCount > 0 && (
                      <Link to="/cart" state={{ from: location }} className="relative p-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-textPrimary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        <span className="absolute top-0 right-0 bg-secondary text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                            {cartCount}
                        </span>
                      </Link>
                    )}
                    {user && user.role === 'customer' ? (
                        <>
                            <Link to="/customer/dashboard" className="text-sm font-medium text-textPrimary hover:text-primary">My Account</Link>
                            <Button onClick={logout} size="sm" variant="ghost">Logout</Button>
                        </>
                    ) : !user ? (
                        <>
                            <Link to="/login" state={{ from: location }} className="text-sm font-medium text-textPrimary hover:text-primary">Login</Link>
                            <Link to="/register"><Button size="sm">Sign Up</Button></Link>
                        </>
                    ) : null}
                </div>
            </nav>
        </header>
    );
};

export default CustomerHeader;
