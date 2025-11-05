
import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { MOCK_RESTAURANT_NAME } from '../../constants';

const AdminLayout: React.FC = () => {
  const { user, logout } = useAuth();
  
  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center px-4 py-2 rounded-lg transition-colors duration-200 ${
      isActive ? 'bg-primary text-white' : 'text-gray-600 hover:bg-amber-100'
    }`;

  return (
    <div className="flex h-screen bg-gray-100">
      <aside className="w-64 bg-white shadow-md flex flex-col">
        <div className="p-4 border-b">
          <h1 className="text-2xl font-bold text-primary">{MOCK_RESTAURANT_NAME}</h1>
          <p className="text-sm text-textSecondary">Admin Panel</p>
        </div>
        <nav className="flex-grow p-4 space-y-2">
          <NavLink to="/admin/dashboard" className={navLinkClass}>Dashboard</NavLink>
          <NavLink to="/admin/menu" className={navLinkClass}>Menu</NavLink>
          <NavLink to="/admin/tables" className={navLinkClass}>Tables</NavLink>
          <NavLink to="/admin/staff" className={navLinkClass}>Staff</NavLink>
          <NavLink to="/admin/reports" className={navLinkClass}>Reports</NavLink>
        </nav>
        <div className="p-4 border-t">
            <p className="text-sm font-medium">{user?.name}</p>
            <p className="text-xs text-textSecondary">{user?.email}</p>
            <button onClick={logout} className="w-full mt-2 text-left text-sm text-red-600 hover:font-semibold">
                Logout
            </button>
        </div>
      </aside>
      <main className="flex-1 p-8 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
