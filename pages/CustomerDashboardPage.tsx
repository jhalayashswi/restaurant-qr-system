import React, { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { apiFetchCustomerOrders } from '../services/mockApiService';
import { Order } from '../types';
import Spinner from '../components/shared/Spinner';
import CustomerHeader from '../components/customer/CustomerHeader';
import { ORDER_STATUS_DETAILS } from '../constants';
import { Link } from 'react-router-dom';

const CustomerDashboardPage: React.FC = () => {
    const { user } = useAuth();
    const [orders, setOrders] = useState<Order[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (user?.id) {
            apiFetchCustomerOrders(user.id)
                .then(setOrders)
                .finally(() => setIsLoading(false));
        }
    }, [user]);

    return (
        <>
            <CustomerHeader />
            <div className="container mx-auto max-w-4xl p-4">
                <header className="my-6">
                    <h1 className="text-3xl font-bold">My Account</h1>
                    <p className="text-textSecondary">Welcome back, {user?.name}!</p>
                </header>

                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-xl font-bold mb-4">Order History</h2>
                    {isLoading ? <Spinner /> : (
                        <div className="space-y-4">
                            {orders.length > 0 ? orders.map(order => (
                                <div key={order.id} className="border p-4 rounded-lg flex flex-col sm:flex-row justify-between sm:items-center">
                                    <div>
                                        <p className="font-semibold">Order #{order.id.substring(0, 6)} at {order.tableName}</p>
                                        <p className="text-sm text-textSecondary">
                                            {new Date(order.createdAt).toLocaleDateString()} - ₹{order.total.toFixed(2)}
                                        </p>
                                    </div>
                                    <div className="flex items-center mt-2 sm:mt-0">
                                      <span className={`px-2 py-1 text-xs font-semibold text-white rounded-full mr-4 ${ORDER_STATUS_DETAILS[order.status].color}`}>
                                        {ORDER_STATUS_DETAILS[order.status].text}
                                      </span>
                                      <Link to={`/order/${order.id}`} className="text-primary font-medium hover:underline text-sm">View Details</Link>
                                    </div>
                                </div>
                            )) : (
                                <p>You haven't placed any orders yet.</p>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};

export default CustomerDashboardPage;