
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Table, Category, MenuItem } from '../types';
import { apiFetchTableAndMenu } from '../services/mockApiService';
import Menu from '../components/customer/Menu';
import Spinner from '../components/shared/Spinner';
import CustomerHeader from '../components/customer/CustomerHeader';

const CustomerMenuPage: React.FC = () => {
  const { tableId } = useParams<{ tableId: string }>();
  const [table, setTable] = useState<Table | null>(null);
  const [menu, setMenu] = useState<{ category: Category; items: MenuItem[] }[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!tableId) return;
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const data = await apiFetchTableAndMenu(tableId);
        setTable(data.table);
        setMenu(data.menu);
        setError(null);
      } catch (err) {
        setError("Could not load menu. Invalid table QR code.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [tableId]);
  
  if (isLoading) {
    return <div className="flex justify-center items-center h-screen"><Spinner /></div>;
  }
  
  if (error) {
    return <div className="text-center mt-20 text-red-500">{error}</div>;
  }

  return (
    <>
      <CustomerHeader />
      <div className="container mx-auto max-w-4xl p-4">
        <header className="text-center my-8">
          <p className="text-xl text-textSecondary mt-2">Welcome to {table?.name}</p>
        </header>
        <main>
          <Menu menu={menu} />
        </main>
      </div>
    </>
  );
};

export default CustomerMenuPage;
