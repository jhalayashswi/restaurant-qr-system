
import React, { useEffect, useState } from 'react';
import { Table, MenuItem, User, Category } from '../../types';
import { apiFetchAdminDashboardData } from '../../services/mockApiService';
import Spinner from '../../components/shared/Spinner';

const StatCard: React.FC<{ title: string; value: number | string; icon: React.ReactNode }> = ({ title, value, icon }) => (
    <div className="bg-white p-6 rounded-lg shadow-md flex items-center">
        <div className="bg-amber-100 text-primary p-3 rounded-full mr-4">{icon}</div>
        <div>
            <p className="text-sm text-textSecondary">{title}</p>
            <p className="text-2xl font-bold text-textPrimary">{value}</p>
        </div>
    </div>
);

const AdminDashboard: React.FC = () => {
    const [data, setData] = useState<{tables: Table[], menuItems: MenuItem[], staff: User[], categories: Category[] } | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        apiFetchAdminDashboardData().then(fetchedData => {
            setData(fetchedData);
            setIsLoading(false);
        });
    }, []);

    if (isLoading || !data) {
        return <div className="flex justify-center items-center h-full"><Spinner /></div>;
    }

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Total Tables" value={data.tables.length} icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M12 21V3M21 12H3"/></svg>} />
                <StatCard title="Menu Items" value={data.menuItems.length} icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M4 6h16M4 12h16M4 18h16"/></svg>} />
                <StatCard title="Staff Members" value={data.staff.length} icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21a6 6 0 00-9-5.197m0 0A5.975 5.975 0 005 15.197"/></svg>} />
                <StatCard title="Item Categories" value={data.categories.length} icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"/></svg>} />
            </div>
            
            <div className="mt-8 bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-xl font-bold mb-4">Quick Look</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                        <h3 className="font-semibold mb-2">Recent Tables</h3>
                        <ul className="list-disc list-inside text-textSecondary">
                            {data.tables.slice(0, 5).map(t => <li key={t.id}>{t.name}</li>)}
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-semibold mb-2">Recent Menu Items</h3>
                        <ul className="list-disc list-inside text-textSecondary">
                            {data.menuItems.slice(0, 5).map(i => <li key={i.id}>{i.name}</li>)}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
