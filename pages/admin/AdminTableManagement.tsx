
import React, { useState, useEffect } from 'react';
import { Table } from '../../types';
import { apiFetchAdminDashboardData, apiAddTable, apiDeleteTable } from '../../services/mockApiService';
import Button from '../../components/shared/Button';
import Spinner from '../../components/shared/Spinner';
import QRCode from '../../components/admin/QRCode';

const AdminTableManagement: React.FC = () => {
  const [tables, setTables] = useState<Table[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [newTableName, setNewTableName] = useState('');

  const fetchData = async () => {
    setIsLoading(true);
    const data = await apiFetchAdminDashboardData();
    setTables(data.tables);
    setIsLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAddTable = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTableName.trim()) return;
    await apiAddTable(newTableName);
    setNewTableName('');
    fetchData();
  };
  
  const handleDelete = async (id: string) => {
    if(window.confirm('Are you sure you want to delete this table?')) {
        await apiDeleteTable(id);
        fetchData();
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Table Management</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-bold mb-4">Existing Tables</h2>
            {isLoading ? <Spinner /> : (
              <div className="space-y-4">
                {tables.map(table => (
                  <div key={table.id} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 border">
                    <div className="flex items-center space-x-4">
                      <QRCode url={table.qr_code_url}/>
                      <div>
                        <p className="font-semibold">{table.name}</p>
                        <p className="text-xs text-textSecondary">ID: {table.id}</p>
                      </div>
                    </div>
                    <Button size="sm" variant="danger" onClick={() => handleDelete(table.id)}>Delete</Button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        <div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-bold mb-4">Add New Table</h2>
            <form onSubmit={handleAddTable} className="space-y-4">
              <input
                type="text"
                value={newTableName}
                onChange={(e) => setNewTableName(e.target.value)}
                placeholder="e.g., Patio Table 5"
                className="w-full p-2 border rounded"
                required
              />
              <Button type="submit" className="w-full">Add Table</Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminTableManagement;
