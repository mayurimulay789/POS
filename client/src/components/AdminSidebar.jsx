import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  FaTachometerAlt,
  FaShoppingBag,
  FaCreditCard,
  FaTable,
  FaUtensils,
  FaCarrot,
  FaCalculator,
  FaUsers,
  FaFileAlt,
  FaBriefcase,
  FaUser,
  FaWrench,
  FaCog,
  FaUserCircle,
} from 'react-icons/fa';

export default function AdminSidebar() {
  const menu = [
    { label: 'Dashboard', Icon: FaTachometerAlt, to: '/admin-panel' },
    { label: 'Sale', Icon: FaShoppingBag, to: '/admin-panel/sale' },
    { label: 'Purchase', Icon: FaCreditCard, to: '/admin-panel/purchase' },
    { label: 'Tables', Icon: FaTable, to: '/admin-panel/tables' },
    { label: 'Foods', Icon: FaUtensils, to: '/admin-panel/foods' },
    { label: 'Ingredients', Icon: FaCarrot, to: '/admin-panel/ingredients' },
    { label: 'Accounting', Icon: FaCalculator, to: '/admin-panel/accounting' },
    { label: 'People', Icon: FaUsers, to: '/admin-panel/people' },
    { label: 'Reports', Icon: FaFileAlt, to: '/admin-panel/reports' },
    { label: 'HRM', Icon: FaBriefcase, to: '/admin-panel/hrm' },
    { label: 'Users', Icon: FaUser, to: '/admin-panel/users' },
    { label: 'Utilities', Icon: FaWrench, to: '/admin-panel/utilities' },
    { label: 'Setting', Icon: FaCog, to: '/admin-panel/setting' },
    { label: 'My Account', Icon: FaUserCircle, to: '/admin-panel/my-account' },
  ];

  return (
    <aside className="w-72 bg-white h-screen fixed left-0 top-0 pt-24 border-r shadow-sm overflow-y-auto pb-8">
      <div className="px-4">
        <div className="mb-2 text-center">
          <h2 className="text-2xl font-bold text-white bg-emerald-500 inline-block px-4 py-2 rounded">Merchant Panel</h2>
        </div>
        {/* <h3 className="text-sm text-gray-500 uppercase tracking-wider mb-4">Main Menu</h3> */}
        <ul className="space-y-2">
          {menu.map((m) => {
            const Icon = m.Icon;
            // Don't apply active styling to the Dashboard item — render it as a normal NavLink
            if (m.label === 'Dashboard') {
              return (
                <li key={m.label}>
                  <NavLink to={m.to} className="group flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-emerald-500 hover:text-white w-full text-gray-700">
                    <span className="w-8 h-8 flex items-center justify-center rounded-full bg-transparent">
                      {Icon && <Icon className="w-5 h-5" />}
                    </span>
                    <span className="flex-1 text-left">{m.label}</span>
                    <span className="text-gray-400 group-hover:text-white">+</span>
                  </NavLink>
                </li>
              );
            }

            return (
              <li key={m.label}>
                <NavLink
                  to={m.to}
                  className={({ isActive }) =>
                    isActive
                      ? 'flex items-center gap-3 px-3 py-3 rounded-lg bg-emerald-500 text-white w-full'
                      : 'group flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-emerald-500 hover:text-white w-full text-gray-700'
                  }
                >
                  <span className="w-8 h-8 flex items-center justify-center rounded-full bg-transparent">
                    {Icon && (
                      <Icon className="w-5 h-5" />
                    )}
                  </span>
                  <span className="flex-1 text-left">{m.label}</span>
                  <span className="text-gray-400 group-hover:text-white">+</span>
                </NavLink>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}
