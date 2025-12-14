import React from 'react';
import { Filter, ArrowUpDown } from 'lucide-react';

const FilterBar = ({ filterPriority, setFilterPriority, sortBy, setSortBy }) => {
  return (
    <div className="px-6 py-4 max-w-7xl mx-auto flex flex-wrap gap-4 items-center justify-between">
      <div className="flex items-center gap-4">
        {/* Priority Filter */}
        <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-md border text-sm">
          <Filter size={16} className="text-gray-400" />
          <select 
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
            className="outline-none bg-transparent cursor-pointer"
          >
            <option value="All">All Priorities</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>
        
        {/* Sort Controls */}
        <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-md border text-sm">
          <ArrowUpDown size={16} className="text-gray-400" />
          <select 
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="outline-none bg-transparent cursor-pointer"
          >
            <option value="newest">Newest Created</option>
            <option value="oldest">Oldest Created</option>
            <option value="due">Closest Due Date</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;