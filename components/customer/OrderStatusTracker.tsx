
import React from 'react';
import { Order, OrderStatus } from '../../types';
import { ORDER_STATUS_DETAILS, ORDER_STATUS_FLOW } from '../../constants';

interface OrderStatusTrackerProps {
  order: Order;
}

const CheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
  </svg>
);

const OrderStatusTracker: React.FC<OrderStatusTrackerProps> = ({ order }) => {
  const currentStatusIndex = ORDER_STATUS_FLOW.indexOf(order.status);

  return (
    <div className="w-full my-8">
      <div className="flex items-center">
        {ORDER_STATUS_FLOW.map((status, index) => {
          const isCompleted = currentStatusIndex >= index;
          const isCurrent = currentStatusIndex === index;
          const details = ORDER_STATUS_DETAILS[status];

          return (
            <React.Fragment key={status}>
              <div className="flex flex-col items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${isCompleted ? details.color : 'bg-gray-300'}`}>
                  {isCompleted && <CheckIcon />}
                </div>
                <p className={`mt-2 text-xs text-center ${isCurrent ? 'font-bold text-primary' : 'text-textSecondary'}`}>{details.text}</p>
              </div>
              {index < ORDER_STATUS_FLOW.length - 1 && (
                <div className={`flex-1 h-1 transition-all duration-300 ${isCompleted ? details.color : 'bg-gray-300'}`} />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

export default OrderStatusTracker;
