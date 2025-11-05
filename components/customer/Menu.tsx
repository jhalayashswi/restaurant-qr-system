
import React from 'react';
import { Category, MenuItem } from '../../types';
import MenuItemCard from './MenuItemCard';

interface MenuProps {
  menu: { category: Category; items: MenuItem[] }[];
}

const Menu: React.FC<MenuProps> = ({ menu }) => {
  return (
    <div className="space-y-8">
      {menu.map(({ category, items }) => (
        <div key={category.id} id={`category-${category.id}`}>
          <h2 className="text-2xl font-bold text-textPrimary mb-4 sticky top-0 bg-background py-2 z-10">{category.name}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map(item => (
              <MenuItemCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Menu;
