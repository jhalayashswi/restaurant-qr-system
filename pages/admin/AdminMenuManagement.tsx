import React, { useState, useEffect } from 'react';
import { MenuItem, Category } from '../../types';
import { apiFetchAdminDashboardData, apiAddMenuItem, apiUpdateMenuItem, apiDeleteMenuItem } from '../../services/mockApiService';
import Button from '../../components/shared/Button';
import Modal from '../../components/shared/Modal';
import Spinner from '../../components/shared/Spinner';

const MenuItemForm: React.FC<{
  item: Partial<MenuItem> | null;
  categories: Category[];
  onSave: (item: any) => void;
  onCancel: () => void;
}> = ({ item, categories, onSave, onCancel }) => {
  const [formData, setFormData] = useState(item || { name: '', description: '', price: 0, categoryId: '', available: true, imageUrl: '' });
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
        const { checked } = e.target as HTMLInputElement;
        setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
        setFormData(prev => ({ ...prev, [name]: type === 'number' ? parseFloat(value) : value }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Name" className="w-full p-2 border rounded" required/>
      <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Description" className="w-full p-2 border rounded" required/>
      <input type="number" name="price" value={formData.price} onChange={handleChange} placeholder="Price" className="w-full p-2 border rounded" step="0.01" required/>
      <select name="categoryId" value={formData.categoryId} onChange={handleChange} className="w-full p-2 border rounded" required>
        <option value="">Select Category</option>
        {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
      </select>
      <input type="text" name="imageUrl" value={formData.imageUrl} onChange={handleChange} placeholder="Image URL (e.g., https://picsum.photos/...)" className="w-full p-2 border rounded" required/>
      <label className="flex items-center space-x-2">
        <input type="checkbox" name="available" checked={!!formData.available} onChange={handleChange} />
        <span>Available</span>
      </label>
      <div className="flex justify-end space-x-2">
        <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>
        <Button type="submit">Save</Button>
      </div>
    </form>
  );
};


const AdminMenuManagement: React.FC = () => {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);

  const fetchData = async () => {
    setIsLoading(true);
    const data = await apiFetchAdminDashboardData();
    setMenuItems(data.menuItems);
    setCategories(data.categories);
    setIsLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSave = async (item: MenuItem) => {
    if (item.id) {
      await apiUpdateMenuItem(item);
    } else {
      await apiAddMenuItem(item);
    }
    fetchData();
    setIsModalOpen(false);
    setEditingItem(null);
  };

  const handleDelete = async (id: string) => {
    if(window.confirm('Are you sure you want to delete this item?')) {
        await apiDeleteMenuItem(id);
        fetchData();
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Menu Management</h1>
        <Button onClick={() => { setEditingItem(null); setIsModalOpen(true); }}>Add New Item</Button>
      </div>

      {isLoading ? <Spinner/> : (
        <div className="bg-white p-6 rounded-lg shadow-md">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b">
                <th className="p-2">Name</th>
                <th className="p-2">Category</th>
                <th className="p-2">Price</th>
                <th className="p-2">Available</th>
                <th className="p-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {menuItems.map(item => (
                <tr key={item.id} className="border-b hover:bg-gray-50">
                  <td className="p-2 font-medium">{item.name}</td>
                  <td className="p-2 text-textSecondary">{categories.find(c=>c.id === item.categoryId)?.name}</td>
                  <td className="p-2 text-textSecondary">₹{item.price.toFixed(2)}</td>
                  <td className="p-2">
                    <span className={`px-2 py-1 text-xs rounded-full ${item.available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                        {item.available ? 'Yes' : 'No'}
                    </span>
                  </td>
                  <td className="p-2 space-x-2">
                    <Button size="sm" variant="ghost" onClick={() => { setEditingItem(item); setIsModalOpen(true); }}>Edit</Button>
                    <Button size="sm" variant="danger" onClick={() => handleDelete(item.id)}>Delete</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingItem ? "Edit Menu Item" : "Add Menu Item"}>
        <MenuItemForm 
          item={editingItem} 
          categories={categories} 
          onSave={handleSave} 
          onCancel={() => { setIsModalOpen(false); setEditingItem(null); }}
        />
      </Modal>
    </div>
  );
};

export default AdminMenuManagement;