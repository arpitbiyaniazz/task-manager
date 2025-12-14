import React from 'react';
import { Plus, ArrowUpDown } from 'lucide-react';

const Navbar = ({ onAddClick }) => {
  return (
    <nav className="bg-white border-b sticky top-0 z-10 px-6 py-4 flex justify-between items-center shadow-sm">
      <div className="flex items-center gap-2">
        <div className="bg-blue-600 text-white p-1.5 rounded-lg">
          <ArrowUpDown size={20} />
        </div>
        <h1 className="text-xl font-bold tracking-tight">TaskFlow</h1>
      </div>
      <button 
        onClick={onAddClick}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition-colors shadow-sm text-sm font-medium"
      >
        <Plus size={18} /> Add Task
      </button>
    </nav>
  );
};

export default Navbar;