
import React, { useState, useEffect } from 'react';
import { User } from '../../types';
import { apiFetchAdminDashboardData } from '../../services/mockApiService';
import Spinner from '../../components/shared/Spinner';
import Button from '../../components/shared/Button';

const AdminStaffManagement: React.FC = () => {
    const [staff, setStaff] = useState<User[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true);
            const data = await apiFetchAdminDashboardData();
            setStaff(data.staff);
            setIsLoading(false);
        };
        fetchData();
    }, []);

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Staff Management</h1>
                <Button onClick={() => alert("This feature would open a form to add a new staff member.")}>Add New Staff</Button>
            </div>
            
            {isLoading ? <Spinner /> : (
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b">
                                <th className="p-2">Name</th>
                                <th className="p-2">Email</th>
                                <th className="p-2">Role</th>
                                <th className="p-2">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {staff.map(member => (
                                <tr key={member.id} className="border-b hover:bg-gray-50">
                                    <td className="p-2 font-medium">{member.name}</td>
                                    <td className="p-2 text-textSecondary">{member.email}</td>
                                    <td className="p-2 text-textSecondary capitalize">{member.role}</td>
                                    <td className="p-2 space-x-2">
                                        <Button size="sm" variant="ghost" onClick={() => alert(`This would open an edit form for ${member.name}.`)}>Edit</Button>
                                        <Button size="sm" variant="danger" onClick={() => alert(`This would delete ${member.name}.`)}>Delete</Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default AdminStaffManagement;
