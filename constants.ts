
import { OrderStatus } from './types';

export const ORDER_STATUS_DETAILS: Record<OrderStatus, { text: string; color: string; progress: number }> = {
  [OrderStatus.PLACED]: { text: 'Placed', color: 'bg-blue-500', progress: 10 },
  [OrderStatus.ACCEPTED]: { text: 'Accepted', color: 'bg-indigo-500', progress: 30 },
  [OrderStatus.PREPARING]: { text: 'Preparing', color: 'bg-yellow-500', progress: 60 },
  [OrderStatus.READY]: { text: 'Ready for Pickup', color: 'bg-green-500', progress: 90 },
  [OrderStatus.SERVED]: { text: 'Served', color: 'bg-emerald-500', progress: 100 },
  [OrderStatus.CLOSED]: { text: 'Closed', color: 'bg-gray-500', progress: 100 },
  [OrderStatus.CANCELLED]: { text: 'Cancelled', color: 'bg-red-500', progress: 0 },
};

export const ORDER_STATUS_FLOW: OrderStatus[] = [
    OrderStatus.PLACED,
    OrderStatus.ACCEPTED,
    OrderStatus.PREPARING,
    OrderStatus.READY,
    OrderStatus.SERVED
];

export const MOCK_RESTAURANT_NAME = "The Golden Spoon";
