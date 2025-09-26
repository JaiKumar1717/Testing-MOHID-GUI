import React from 'react';
import { Waves, Settings, User } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="bg-ocean-700 text-white shadow-lg">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Waves className="w-8 h-8 text-ocean-200" />
              <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-ocean-300 rounded-full wave"></div>
            </div>
            <div>
              <h1 className="text-xl font-bold">MOHID Water</h1>
              <p className="text-ocean-200 text-sm">Modelling System</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <button className="p-2 hover:bg-ocean-600 rounded-lg transition-colors">
              <Settings className="w-5 h-5" />
            </button>
            <button className="p-2 hover:bg-ocean-600 rounded-lg transition-colors">
              <User className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;