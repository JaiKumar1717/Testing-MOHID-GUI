import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  FolderOpen,
  Settings,
  Play,
  BarChart3,
  Database,
  Layers,
  Droplets,
  Wind,
  Fish
} from 'lucide-react';

const Sidebar = () => {
  const navItems = [
    { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/projects', icon: FolderOpen, label: 'Projects' },
    { to: '/simulations', icon: Play, label: 'Simulations' },
    { to: '/results', icon: BarChart3, label: 'Results' },
    { to: '/data', icon: Database, label: 'Data Manager' }
  ];

  const mohidModules = [
    { icon: Layers, label: 'Hydrodynamics', color: 'text-blue-500' },
    { icon: Droplets, label: 'Water Quality', color: 'text-cyan-500' },
    { icon: Wind, label: 'Sediment Transport', color: 'text-amber-500' },
    { icon: Fish, label: 'Ecological Model', color: 'text-green-500' }
  ];

  return (
    <aside className="fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 bg-white shadow-lg border-r border-gray-200">
      <div className="flex flex-col h-full">
        {/* Navigation */}
        <div className="p-4 space-y-2">
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
            Navigation
          </h3>
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center space-x-3 p-3 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-ocean-50 text-ocean-700 border-l-4 border-ocean-500'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`
              }
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{label}</span>
            </NavLink>
          ))}
        </div>

        {/* MOHID Modules */}
        <div className="p-4 border-t border-gray-200">
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
            MOHID Modules
          </h3>
          <div className="space-y-2">
            {mohidModules.map(({ icon: Icon, label, color }) => (
              <div
                key={label}
                className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 cursor-pointer"
              >
                <Icon className={`w-4 h-4 ${color}`} />
                <span className="text-sm text-gray-600">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="mt-auto p-4 border-t border-gray-200">
          <div className="bg-gradient-to-br from-ocean-50 to-ocean-100 p-3 rounded-lg">
            <h4 className="text-sm font-semibold text-ocean-800 mb-2">System Status</h4>
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-ocean-600">Active Projects</span>
                <span className="font-medium text-ocean-800">3</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-ocean-600">Running Sims</span>
                <span className="font-medium text-ocean-800">1</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;