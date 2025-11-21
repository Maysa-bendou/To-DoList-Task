import React from 'react';
import { ListTodo, SquarePlus, Bell, Settings, HelpCircle } from "lucide-react";

const items = [
  { key: 'view', label: 'View Tasks', action: 'view', icon: ListTodo },
  { key: 'create', label: 'Create Task', action: 'create', icon: SquarePlus },
  { key: 'notifications', label: 'Notifications', action: null, icon: Bell },
  { key: 'settings', label: 'Settings', action: null, icon: Settings },
  { key: 'help', label: 'Help', action: null, icon: HelpCircle },
];

export default function Sidebar({ active, setActive }) {
  return (
    <aside 
      className="
        fixed top-0 left-0 h-full w-64 
        bg-white border-r shadow-sm p-6 
        flex flex-col overflow-y-auto
      "
    >
      {/* Profile */}
      <div className="mb-6 flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-gradient-to-r from-indigo-500 to-indigo-300 flex items-center justify-center text-white font-bold text-lg">
          MM
        </div>
        <div>
          <div className="font-semibold text-gray-800">User Name</div>
          <a href="#" className="text-xs text-indigo-600 hover:underline">View profile</a>
        </div>
      </div>

      {/* Menu */}
      <nav className="flex-1">
        <ul className="space-y-4">
          {items.map(item => {
            const Icon = item.icon;
            const isActive = item.action === active;

            return (
              <li key={item.key}>
                <button
                  onClick={() => item.action && setActive(item.action)}
                  className={`w-full text-left px-3 py-2 rounded-md flex items-center gap-5
                    ${isActive ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-gray-700 hover:bg-gray-50'}
                  `}
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Logout */}
      <div className="mt-6">
        <button className="w-full text-left px-3 py-2 rounded-md text-red-600 hover:bg-red-50">
          Log out
        </button>
      </div>
    </aside>
  );
}
