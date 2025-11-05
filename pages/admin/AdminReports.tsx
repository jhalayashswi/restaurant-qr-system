import React, { useState, useEffect } from 'react';
import { SalesReport, PopularItem } from '../../types';
import { apiFetchSalesReports } from '../../services/mockApiService';
import Spinner from '../../components/shared/Spinner';

const ReportCard: React.FC<{ title: string, value: string, subValue: string }> = ({ title, value, subValue }) => (
    <div className="bg-amber-50 p-6 rounded-lg shadow-sm text-center">
        <p className="text-sm text-amber-700">{title}</p>
        <p className="text-3xl font-bold text-primary">{value}</p>
        <p className="text-xs text-amber-600">{subValue}</p>
    </div>
);

const AdminReports: React.FC = () => {
    const [reports, setReports] = useState<{ sales: SalesReport[], popular: PopularItem[] } | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        apiFetchSalesReports().then(data => {
            setReports(data);
            setIsLoading(false);
        });
    }, []);

    if (isLoading || !reports) {
        return <div className="flex justify-center items-center h-full"><Spinner /></div>;
    }
    
    const maxCount = Math.max(...reports.popular.map(item => item.count), 0);

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Reports</h1>
            
            <h2 className="text-xl font-bold mb-4">Sales Summary</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {reports.sales.map(report => (
                    <ReportCard 
                        key={report.period}
                        title={report.period}
                        value={`₹${report.totalSales.toLocaleString()}`}
                        subValue={`${report.orderCount} orders`}
                    />
                ))}
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-xl font-bold mb-4">Most Popular Items</h2>
                <div className="space-y-4">
                    {reports.popular.map(item => (
                        <div key={item.name} className="flex items-center">
                            <p className="w-1/3 text-textPrimary">{item.name}</p>
                            <div className="w-2/3 bg-gray-200 rounded-full h-4">
                                <div 
                                    className="bg-secondary h-4 rounded-full flex items-center justify-end pr-2 text-white text-xs" 
                                    style={{ width: `${(item.count / maxCount) * 100}%` }}
                                >
                                    {item.count}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AdminReports;