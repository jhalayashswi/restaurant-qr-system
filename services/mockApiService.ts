
import { User, UserRole, Table, Category, MenuItem, Order, OrderStatus, OrderItem, CartItem, SalesReport, PopularItem } from '../types';

// --- MOCK DATA STORE ---

// Helper to get data from localStorage or use initial mock data
const initializeData = <T>(key: string, initialData: T[]): T[] => {
  try {
    const storedData = localStorage.getItem(key);
    if (storedData) {
      return JSON.parse(storedData);
    }
  } catch (e) {
    console.error(`Failed to parse ${key} from localStorage`, e);
  }
  return initialData;
};

// Helper to save data to localStorage
const saveData = <T>(key: string, data: T[]) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    console.error(`Failed to save ${key} to localStorage`, e);
  }
};


let MOCK_USERS: User[] = initializeData<User>('mock_users', [
  { id: 'u1', name: 'Admin User', email: 'admin@test.com', role: UserRole.ADMIN, token: 'admin-token' },
  { id: 'u2', name: 'Staff User', email: 'staff@test.com', role: UserRole.STAFF, token: 'staff-token' },
  { id: 'u3', name: 'Customer User', email: 'customer@test.com', role: UserRole.CUSTOMER, token: 'customer-token' },
  { id: 'u4', name: 'John Doe', email: 'john@test.com', role: UserRole.CUSTOMER, token: 'customer-token-2' },
]);

let MOCK_TABLES: Table[] = initializeData<Table>('mock_tables', [
  { id: 't1', name: 'Table 1', qr_code_url: '/t/t1' },
  { id: 't2', name: 'Table 2', qr_code_url: '/t/t2' },
  { id: 't3', name: 'Patio Table 3', qr_code_url: '/t/t3' },
]);

let MOCK_CATEGORIES: Category[] = initializeData<Category>('mock_categories', [
  { id: 'c1', name: 'Appetizers' },
  { id: 'c2', name: 'Main Courses' },
  { id: 'c3', name: 'Desserts' },
  { id: 'c4', name: 'Beverages' },
]);

let MOCK_MENU_ITEMS: MenuItem[] = initializeData<MenuItem>('mock_menu_items', [
  { id: 'm1', categoryId: 'c1', name: 'Bruschetta', description: 'Grilled bread with tomatoes, garlic, and olive oil.', price: 250, available: true, imageUrl: 'https://picsum.photos/id/2/400/300' },
  { id: 'm2', categoryId: 'c1', name: 'Calamari Fritti', description: 'Fried calamari with a side of marinara sauce.', price: 350, available: true, imageUrl: 'https://picsum.photos/id/10/400/300' },
  { id: 'm3', categoryId: 'c2', name: 'Spaghetti Carbonara', description: 'Pasta with eggs, cheese, pancetta, and pepper.', price: 550, available: true, imageUrl: 'https://picsum.photos/id/20/400/300' },
  { id: 'm4', categoryId: 'c2', name: 'Margherita Pizza', description: 'Classic pizza with tomatoes, mozzarella, and basil.', price: 600, available: true, imageUrl: 'https://picsum.photos/id/30/400/300' },
  { id: 'm5', categoryId: 'c2', name: 'Chicken Parmesan', description: 'Breaded chicken breast, covered in tomato sauce and mozzarella.', price: 650, available: false, imageUrl: 'https://picsum.photos/id/40/400/300' },
  { id: 'm6', categoryId: 'c3', name: 'Tiramisu', description: 'Coffee-flavoured Italian dessert.', price: 300, available: true, imageUrl: 'https://picsum.photos/id/50/400/300' },
  { id: 'm7', categoryId: 'c3', name: 'Panna Cotta', description: 'Italian dessert of sweetened cream thickened with gelatin.', price: 280, available: true, imageUrl: 'https://picsum.photos/id/60/400/300' },
  { id: 'm8', categoryId: 'c4', name: 'Mineral Water', description: 'Still or sparkling.', price: 80, available: true, imageUrl: 'https://picsum.photos/id/70/400/300' },
  { id: 'm9', categoryId: 'c4', name: 'Fresh Lime Soda', description: 'Sweet or salted.', price: 120, available: true, imageUrl: 'https://picsum.photos/id/80/400/300' },
]);

let MOCK_ORDERS: Order[] = initializeData<Order>('mock_orders', [
    {
        id: 'o1', tableId: 't1', tableName: 'Table 1', customerId: 'u3', status: OrderStatus.PLACED, total: 800,
        items: [
            { id: 'oi1', menuItemId: 'm1', quantity: 1, price: 250, name: 'Bruschetta', imageUrl: 'https://picsum.photos/id/2/400/300' },
            { id: 'oi2', menuItemId: 'm3', quantity: 1, price: 550, name: 'Spaghetti Carbonara', imageUrl: 'https://picsum.photos/id/20/400/300' }
        ],
        createdAt: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
        updatedAt: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
    },
    {
        id: 'o2', tableId: 't2', tableName: 'Table 2', customerId: 'u4', status: OrderStatus.PREPARING, total: 1000,
        items: [
             { id: 'oi3', menuItemId: 'm2', quantity: 2, price: 350, name: 'Calamari Fritti', imageUrl: 'https://picsum.photos/id/10/400/300' },
             { id: 'oi4', menuItemId: 'm6', quantity: 1, price: 300, name: 'Tiramisu', imageUrl: 'https://picsum.photos/id/50/400/300' },
        ],
        createdAt: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
        updatedAt: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
    },
]);

// --- UTILITY FUNCTIONS ---
const delay = (ms: number) => new Promise(res => setTimeout(res, ms));
const generateId = () => Math.random().toString(36).substring(2, 9);


// --- API FUNCTIONS ---

// Auth
export const apiLogin = async (email: string, pass: string): Promise<User> => {
  await delay(500);
  const user = MOCK_USERS.find(u => u.email === email);
  if (user) return user;
  throw new Error('User not found');
};

export const apiRegister = async (name: string, email: string, pass: string): Promise<User> => {
    await delay(500);
    if (MOCK_USERS.some(u => u.email === email)) {
        throw new Error("User with this email already exists.");
    }
    const newUser: User = { id: generateId(), name, email, role: UserRole.CUSTOMER, token: generateId() };
    MOCK_USERS.push(newUser);
    saveData('mock_users', MOCK_USERS);
    return newUser;
};


// Customer Facing
export const apiFetchTableAndMenu = async (tableId: string): Promise<{ table: Table; menu: { category: Category; items: MenuItem[] }[] }> => {
  await delay(500);
  const table = MOCK_TABLES.find(t => t.id === tableId);
  if (!table) throw new Error('Table not found');
  const menu = MOCK_CATEGORIES.map(category => ({
    category,
    items: MOCK_MENU_ITEMS.filter(item => item.categoryId === category.id && item.available),
  }));
  return { table, menu };
};

export const apiPlaceOrder = async (tableId: string, items: CartItem[], customerId?: string): Promise<Order> => {
    await delay(1000);
    const table = MOCK_TABLES.find(t => t.id === tableId);
    if (!table) throw new Error("Table not found");

    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const orderItems: OrderItem[] = items.map(cartItem => ({
        id: generateId(), menuItemId: cartItem.id, quantity: cartItem.quantity, price: cartItem.price, name: cartItem.name, imageUrl: cartItem.imageUrl,
    }));

    const newOrder: Order = {
        id: generateId(), tableId, tableName: table.name, customerId, status: OrderStatus.PLACED, total, items: orderItems,
        createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
    };

    MOCK_ORDERS.unshift(newOrder);
    saveData('mock_orders', MOCK_ORDERS);
    
    // Simulate order progression
    setTimeout(() => apiUpdateOrderStatus(newOrder.id, OrderStatus.ACCEPTED), 10 * 1000);
    setTimeout(() => apiUpdateOrderStatus(newOrder.id, OrderStatus.PREPARING), 30 * 1000);
    setTimeout(() => apiUpdateOrderStatus(newOrder.id, OrderStatus.READY), 60 * 1000);
    setTimeout(() => apiUpdateOrderStatus(newOrder.id, OrderStatus.SERVED), 90 * 1000);

    return newOrder;
};

export const apiFetchOrderStatus = async (orderId: string): Promise<Order> => {
  await delay(300);
  const order = MOCK_ORDERS.find(o => o.id === orderId);
  if (!order) throw new Error('Order not found');
  return { ...order };
};

export const apiFetchCustomerOrders = async (customerId: string): Promise<Order[]> => {
    await delay(600);
    return MOCK_ORDERS
        .filter(o => o.customerId === customerId)
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
};

// Staff Facing
export const apiFetchOrders = async (): Promise<Order[]> => {
    await delay(500);
    return MOCK_ORDERS.filter(o => ![OrderStatus.SERVED, OrderStatus.CLOSED, OrderStatus.CANCELLED].includes(o.status))
      .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
};

export const apiUpdateOrderStatus = async (orderId: string, newStatus: OrderStatus): Promise<Order> => {
    await delay(300);
    const orderIndex = MOCK_ORDERS.findIndex(o => o.id === orderId);
    if (orderIndex === -1) throw new Error("Order not found");
    MOCK_ORDERS[orderIndex].status = newStatus;
    MOCK_ORDERS[orderIndex].updatedAt = new Date().toISOString();
    saveData('mock_orders', MOCK_ORDERS);
    return { ...MOCK_ORDERS[orderIndex] };
};

// Admin Facing
export const apiFetchAdminDashboardData = async (): Promise<{ tables: Table[], menuItems: MenuItem[], staff: User[], categories: Category[] }> => {
    await delay(800);
    const staff = MOCK_USERS.filter(u => u.role === UserRole.STAFF || u.role === UserRole.ADMIN);
    return { tables: [...MOCK_TABLES], menuItems: [...MOCK_MENU_ITEMS], staff, categories: [...MOCK_CATEGORIES] };
};

export const apiAddMenuItem = async (item: MenuItem): Promise<MenuItem> => {
    await delay(400);
    const newItem: MenuItem = { ...item, id: generateId() };
    MOCK_MENU_ITEMS.push(newItem);
    saveData('mock_menu_items', MOCK_MENU_ITEMS);
    return newItem;
};

export const apiUpdateMenuItem = async (item: MenuItem): Promise<MenuItem> => {
    await delay(400);
    const index = MOCK_MENU_ITEMS.findIndex(i => i.id === item.id);
    if (index === -1) throw new Error("Menu item not found");
    MOCK_MENU_ITEMS[index] = { ...item };
    saveData('mock_menu_items', MOCK_MENU_ITEMS);
    return MOCK_MENU_ITEMS[index];
};

export const apiDeleteMenuItem = async (id: string): Promise<{ success: boolean }> => {
    await delay(400);
    MOCK_MENU_ITEMS = MOCK_MENU_ITEMS.filter(i => i.id !== id);
    saveData('mock_menu_items', MOCK_MENU_ITEMS);
    return { success: true };
};

export const apiAddTable = async (name: string): Promise<Table> => {
    await delay(400);
    const newId = `t-${generateId()}`;
    const newTable: Table = { id: newId, name, qr_code_url: `/t/${newId}` };
    MOCK_TABLES.push(newTable);
    saveData('mock_tables', MOCK_TABLES);
    return newTable;
};

export const apiDeleteTable = async (id: string): Promise<{ success: boolean }> => {
    await delay(400);
    MOCK_TABLES = MOCK_TABLES.filter(t => t.id !== id);
    saveData('mock_tables', MOCK_TABLES);
    return { success: true };
};

export const apiFetchSalesReports = async (): Promise<{ sales: SalesReport[], popular: PopularItem[] }> => {
    await delay(1000);
    // This data is static for the mock.
    const sales: SalesReport[] = [
        { period: 'Today', totalSales: 34500, orderCount: 25 },
        { period: 'This Week', totalSales: 215000, orderCount: 180 },
        { period: 'This Month', totalSales: 890000, orderCount: 750 },
    ];
    const popular: PopularItem[] = [
        { name: 'Margherita Pizza', count: 120 },
        { name: 'Spaghetti Carbonara', count: 95 },
        { name: 'Calamari Fritti', count: 80 },
        { name: 'Tiramisu', count: 65 },
        { name: 'Bruschetta', count: 50 },
    ];
    return { sales, popular };
};
