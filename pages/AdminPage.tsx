
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import AdminLayout from '../components/admin/AdminLayout';
import AdminDashboard from './admin/AdminDashboard';
import AdminMenuManagement from './admin/AdminMenuManagement';
import AdminTableManagement from './admin/AdminTableManagement';
import AdminStaffManagement from './admin/AdminStaffManagement';
import AdminReports from './admin/AdminReports';

const AdminPage: React.FC = () => {
  return (
    <AdminLayout>
      <Routes>
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="menu" element={<AdminMenuManagement />} />
        <Route path="tables" element={<AdminTableManagement />} />
        <Route path="staff" element={<AdminStaffManagement />} />
        <Route path="reports" element={<AdminReports />} />
        <Route path="/" element={<Navigate to="dashboard" replace />} />
      </Routes>
    </AdminLayout>
  );
};

export default AdminPage;
