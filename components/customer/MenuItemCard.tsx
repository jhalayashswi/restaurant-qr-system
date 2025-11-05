import React from 'react';
import { MenuItem } from '../../types';
import { useCart } from '../../hooks/useCart';
import Button from '../shared/Button';

interface MenuItemCardProps {
  item: MenuItem;
}

const PlusIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
    </svg>
);

const MenuItemCard: React.FC<MenuItemCardProps> = ({ item }) => {
  const { addToCart } = useCart();

  return (
    <div className="bg-surface rounded-xl shadow-md overflow-hidden flex flex-col">
      <img className="h-48 w-full object-cover" src={item.imageUrl} alt={item.name} />
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-semibold text-textPrimary">{item.name}</h3>
        <p className="text-textSecondary mt-2 flex-grow">{item.description}</p>
        <div className="mt-4 flex justify-between items-center">
          <span className="text-lg font-bold text-primary">₹{item.price.toFixed(2)}</span>
          <Button onClick={() => addToCart(item)} size="sm">
            <PlusIcon />
            Add
          </Button>
        </div>
      </div>
    </div>
  );
};

export default MenuItemCard;