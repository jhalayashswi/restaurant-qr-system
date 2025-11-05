import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';
import { apiPlaceOrder } from '../services/mockApiService';
import Button from '../components/shared/Button';
import CustomerHeader from '../components/customer/CustomerHeader';

const PaymentPage: React.FC = () => {
    const { cartItems, cartTotal, clearCart } = useCart();
    const { user } = useAuth();
    const [isProcessing, setIsProcessing] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const table = location.state?.table;

    if (!table || cartItems.length === 0) {
        // Redirect if state is lost or cart is empty
        navigate('/t/t1');
        return null;
    }

    const handleConfirmPayment = async () => {
        setIsProcessing(true);
        try {
            const newOrder = await apiPlaceOrder(table.id, cartItems, user?.id);
            clearCart();
            navigate(`/order/${newOrder.id}`);
        } catch (error) {
            alert("Failed to place order. Please try again.");
            setIsProcessing(false);
        }
    };

    return (
        <>
            <CustomerHeader />
            <div className="container mx-auto max-w-lg p-4">
                <header className="my-6 text-center">
                    <h1 className="text-3xl font-bold">Confirm Your Order</h1>
                    <p className="text-textSecondary">at {table.name}</p>
                </header>
                <main className="bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-xl font-semibold mb-4 border-b pb-2">Order Summary</h2>
                    <div className="space-y-2 mb-4">
                        {cartItems.map(item => (
                            <div key={item.id} className="flex justify-between">
                                <span>{item.quantity}x {item.name}</span>
                                <span>₹{(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-between items-center text-xl font-bold border-t pt-4">
                        <span>Total</span>
                        <span>₹{cartTotal.toFixed(2)}</span>
                    </div>

                    <div className="mt-8">
                        <h2 className="text-xl font-semibold mb-2">Payment Method</h2>
                        <div className="border p-4 rounded-md bg-gray-50">
                            <p className="font-medium">Mock Payment Gateway</p>
                            <p className="text-sm text-textSecondary">Payment will be simulated upon confirmation.</p>
                        </div>
                    </div>
                    
                    <Button onClick={handleConfirmPayment} disabled={isProcessing} className="w-full mt-6" size="lg" variant="secondary">
                        {isProcessing ? "Processing Payment..." : `Pay ₹${cartTotal.toFixed(2)}`}
                    </Button>
                </main>
            </div>
        </>
    );
};

export default PaymentPage;