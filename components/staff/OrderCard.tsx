import React from 'react';
import { Order, OrderStatus } from '../../types';
import { ORDER_STATUS_DETAILS, ORDER_STATUS_FLOW } from '../../constants';
import Button from '../shared/Button';

interface OrderCardProps {
  order: Order;
  onUpdateStatus: (orderId: string, newStatus: OrderStatus) => void;
}

const OrderCard: React.FC<OrderCardProps> = ({ order, onUpdateStatus }) => {
  const currentStatusIndex = ORDER_STATUS_FLOW.indexOf(order.status);
  const nextStatus = currentStatusIndex !== -1 && currentStatusIndex < ORDER_STATUS_FLOW.length - 1 ? ORDER_STATUS_FLOW[currentStatusIndex + 1] : null;

  const timeSince = (dateString: string) => {
      const seconds = Math.floor((new Date().getTime() - new Date(dateString).getTime()) / 1000);
      let interval = seconds / 31536000;
      if (interval > 1) return Math.floor(interval) + " years ago";
      interval = seconds / 2592000;
      if (interval > 1) return Math.floor(interval) + " months ago";
      interval = seconds / 86400;
      if (interval > 1) return Math.floor(interval) + " days ago";
      interval = seconds / 3600;
      if (interval > 1) return Math.floor(interval) + " hours ago";
      interval = seconds / 60;
      if (interval > 1) return Math.floor(interval) + " minutes ago";
      return Math.floor(seconds) + " seconds ago";
  }

  return (
    <div className="bg-surface rounded-lg shadow-md p-4 flex flex-col">
      <div className="flex justify-between items-start mb-2">
        <div>
          <h3 className="text-lg font-bold text-textPrimary">{order.tableName}</h3>
          <p className="text-sm text-textSecondary">Order #{order.id.substring(0, 6)}</p>
        </div>
        <span className={`px-2 py-1 text-xs font-semibold text-white rounded-full ${ORDER_STATUS_DETAILS[order.status].color}`}>
          {ORDER_STATUS_DETAILS[order.status].text}
        </span>
      </div>
      <div className="border-t border-b border-gray-200 py-3 my-3 space-y-2">
        {order.items.map(item => (
          <div key={item.id} className="flex justify-between items-center text-sm">
            <span className="text-textPrimary">{item.quantity}x {item.name}</span>
            <span className="text-textSecondary">₹{(item.price * item.quantity).toFixed(2)}</span>
          </div>
        ))}
      </div>
      <div className="flex justify-between items-center font-bold text-textPrimary text-lg mb-4">
        <span>Total</span>
        <span>₹{order.total.toFixed(2)}</span>
      </div>
      <div className="mt-auto">
        <p className="text-xs text-center text-textSecondary mb-2">Placed {timeSince(order.createdAt)}</p>
        {nextStatus && (
          <Button variant="secondary" className="w-full" onClick={() => onUpdateStatus(order.id, nextStatus)}>
            Mark as {ORDER_STATUS_DETAILS[nextStatus].text}
          </Button>
        )}
      </div>
    </div>
  );
};

export default OrderCard;