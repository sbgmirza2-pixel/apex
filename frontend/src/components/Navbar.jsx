import React from 'react';
import { Bell, User } from 'lucide-react';

const Navbar = () => {
  return (
    <div className="h-20 bg-apexBg border-b border-gray-800 flex items-center justify-between px-8 sticky top-0 z-10 w-full">
      <h1 className="text-xl font-medium text-white">Administration</h1>
      <div className="flex items-center gap-6">
        <button className="text-gray-400 hover:text-apexOrange transition-colors">
          <Bell size={20} />
        </button>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center border border-apexRed">
            <User size={18} className="text-apexRed" />
          </div>
          <div>
            <p className="text-sm font-medium text-white"> Taimoor Ansari</p>
            <p className="text-xs text-gray-500">Administrator</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
