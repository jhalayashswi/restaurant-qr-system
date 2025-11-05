
import React, { useState, useEffect, useCallback } from 'react';
import { Order, OrderStatus } from '../types';
import { apiFetchOrders, apiUpdateOrderStatus } from '../services/mockApiService';
import Spinner from '../components/shared/Spinner';
import OrderCard from '../components/staff/OrderCard';
import { useAuth } from '../hooks/useAuth';
import { MOCK_RESTAURANT_NAME } from '../constants';

const StaffDashboardPage: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { user, logout } = useAuth();
  
  const fetchOrders = useCallback(async () => {
    try {
      const fetchedOrders = await apiFetchOrders();
      setOrders(fetchedOrders);
    } catch (error) {
      console.error("Failed to fetch orders", error);
    }
  }, []);

  useEffect(() => {
    setIsLoading(true);
    fetchOrders().finally(() => setIsLoading(false));

    const intervalId = setInterval(fetchOrders, 10000); // Refresh every 10 seconds
    return () => clearInterval(intervalId);
  }, [fetchOrders]);

  const handleUpdateStatus = async (orderId: string, newStatus: OrderStatus) => {
    try {
        await apiUpdateOrderStatus(orderId, newStatus);
        fetchOrders(); // Re-fetch to update the UI
    } catch (error) {
        console.error("Failed to update order status", error);
        alert("Failed to update order status. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-md">
          <div className="container mx-auto px-4 py-4 flex justify-between items-center">
            <div>
                <h1 className="text-2xl font-bold text-primary">{MOCK_RESTAURANT_NAME}</h1>
                <p className="text-textSecondary">Staff Dashboard</p>
            </div>
            <div>
                <span className="mr-4 font-medium">{user?.name}</span>
                <button onClick={logout} className="text-sm text-red-600 hover:font-semibold">
                    Logout
                </button>
            </div>
        </div>
      </header>
      <main className="container mx-auto p-4">
        {isLoading ? (
          <div className="flex justify-center mt-20"><Spinner /></div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {orders.length > 0 ? (
                orders.map(order => (
                    <OrderCard key={order.id} order={order} onUpdateStatus={handleUpdateStatus} />
                ))
            ) : (
                <p className="col-span-full text-center text-textSecondary mt-10">No active orders.</p>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default StaffDashboardPage;
