import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Order } from '../types';
import { apiFetchOrderStatus } from '../services/mockApiService';
import Spinner from '../components/shared/Spinner';
import OrderStatusTracker from '../components/customer/OrderStatusTracker';
import { ORDER_STATUS_DETAILS } from '../constants';
import CustomerHeader from '../components/customer/CustomerHeader';

const CustomerOrderTrackingPage: React.FC = () => {
    const { orderId } = useParams<{ orderId: string }>();
    const [order, setOrder] = useState<Order | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!orderId) return;

        const fetchStatus = async () => {
            try {
                const data = await apiFetchOrderStatus(orderId);
                setOrder(data);
            } catch (err) {
                setError("Could not find your order.");
                // Stop polling on error
                return true;
            }
            return false; // Continue polling
        };
        
        const initialFetch = async () => {
             setIsLoading(true);
             await fetchStatus();
             setIsLoading(false);
        };

        initialFetch();

        const intervalId = setInterval(async () => {
            if(order && order.status === 'served') {
                clearInterval(intervalId);
                return;
            }
            const shouldStop = await fetchStatus();
            if (shouldStop) {
                clearInterval(intervalId);
            }
        }, 5000); // Poll every 5 seconds

        return () => clearInterval(intervalId);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [orderId]);

    if (isLoading) {
        return <div className="flex justify-center items-center h-screen"><Spinner /></div>;
    }

    if (error) {
        return (
            <>
                <CustomerHeader/>
                <div className="text-center mt-20 text-red-500">{error}</div>
            </>
        );
    }
    
    if (!order) return null;

    const currentStatusInfo = ORDER_STATUS_DETAILS[order.status];

    return (
        <>
            <CustomerHeader />
            <div className="container mx-auto max-w-2xl p-4 text-center">
                <header className="my-8">
                    <h1 className="text-3xl font-bold">Thank you for your order!</h1>
                    <p className="text-lg text-textSecondary mt-2">Order #{order.id.substring(0, 6)} at {order.tableName}</p>
                </header>
                <main className="bg-white p-8 rounded-lg shadow-md">
                    <h2 className="text-2xl font-semibold mb-2">Order Status</h2>
                    <p className={`text-xl font-bold ${currentStatusInfo.color.replace('bg-', 'text-')}`}>{currentStatusInfo.text}</p>
                    
                    <OrderStatusTracker order={order} />
                    
                    <div className="mt-8 border-t pt-6">
                        <h3 className="text-xl font-semibold mb-4 text-left">Order Summary</h3>
                        <div className="space-y-2 text-left">
                            {order.items.map(item => (
                                <div key={item.id} className="flex justify-between">
                                    <span>{item.quantity}x {item.name}</span>
                                    <span>₹{(item.price * item.quantity).toFixed(2)}</span>
                                </div>
                            ))}
                        </div>
                        <div className="flex justify-between font-bold text-lg mt-4 pt-4 border-t">
                            <span>Total</span>
                            <span>₹{order.total.toFixed(2)}</span>
                        </div>
                    </div>
                </main>
            </div>
        </>
    );
};

export default CustomerOrderTrackingPage;