import React from 'react';
import { NavLink } from 'react-router-dom';
import { FiHome, FiUpload, FiPlay, FiSettings, FiUsers } from 'react-icons/fi';

const Sidebar = ({ isOpen, userRole }) => {
  const baseMenuItems = [
    { path: '/dashboard', label: 'Dashboard', icon: FiHome },
    { path: '/upload', label: 'Upload Video', icon: FiUpload },
    { path: '/videos', label: 'Video Library', icon: FiPlay },
    { path: '/settings', label: 'Settings', icon: FiSettings }
  ];

  const adminMenuItems = [
    ...baseMenuItems,
    { path: '/users', label: 'Users', icon: FiUsers }
  ];

  const menuItems = userRole === 'admin' ? adminMenuItems : baseMenuItems;

  return (
    <aside className={`fixed lg:static left-0 top-0 h-screen bg-dark text-white w-64 transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'} lg:translate-x-0 z-40`}>
      <div className="p-6">
        <h2 className="text-xl font-bold text-primary mb-8">Menu</h2>
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                    isActive
                      ? 'bg-primary text-white'
                      : 'hover:bg-gray-700 text-gray-300'
                  }`
                }
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;
