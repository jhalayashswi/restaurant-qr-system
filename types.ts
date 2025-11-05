
export enum UserRole {
  ADMIN = 'admin',
  STAFF = 'staff',
  CUSTOMER = 'customer',
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  token: string;
}

export interface Table {
  id: string;
  name: string;
  qr_code_url: string;
}

export interface Category {
  id: string;
  name:string;
}

export interface MenuItem {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  price: number;
  available: boolean;
  imageUrl: string;
}

export enum OrderStatus {
  PLACED = 'placed',
  ACCEPTED = 'accepted',
  PREPARING = 'preparing',
  READY = 'ready',
  SERVED = 'served',
  CLOSED = 'closed',
  CANCELLED = 'cancelled',
}

export interface CartItem extends MenuItem {
    quantity: number;
}

export interface OrderItem {
    id: string;
    menuItemId: string;
    quantity: number;
    price: number;
    name: string;
    imageUrl: string;
}

export interface Order {
  id: string;
  tableId: string;
  tableName: string;
  customerId?: string;
  status: OrderStatus;
  total: number;
  items: OrderItem[];
  createdAt: string;
  updatedAt: string;
}

export interface SalesReport {
    period: string;
    totalSales: number;
    orderCount: number;
}

export interface PopularItem {
    name: string;
    count: number;
}
