import React from 'react';
import { Calendar, AlertCircle, Edit2, Clock } from 'lucide-react';

const TaskCard = ({ task, onEdit, isDuplicate }) => {
  const priorityColors = {
    Low: "bg-green-100 text-green-800 border-green-200",
    Medium: "bg-yellow-100 text-yellow-800 border-yellow-200",
    High: "bg-red-100 text-red-800 border-red-200"
  };

  const handleDragStart = (e) => {
    e.dataTransfer.setData("taskId", task.id);
  };

  return (
    <div 
      draggable 
      onDragStart={handleDragStart}
      onClick={() => onEdit(task)}
      className="bg-white p-3 rounded-lg shadow-sm border border-gray-200 cursor-grab active:cursor-grabbing hover:shadow-md transition-shadow group relative"
    >
      {isDuplicate && (
        <span className="absolute -top-2 -right-2 bg-purple-100 text-purple-700 text-xs px-2 py-0.5 rounded-full border border-purple-200 flex items-center gap-1 shadow-sm">
          <AlertCircle size={10} /> Duplicate
        </span>
      )}

      <div className="flex justify-between items-start mb-2">
        <span className={`text-xs px-2 py-0.5 rounded-full border ${priorityColors[task.priority] || priorityColors.Medium}`}>
          {task.priority}
        </span>
        <button className="text-gray-400 hover:text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity">
          <Edit2 size={14} />
        </button>
      </div>
      
      <h3 className="font-semibold text-gray-800 mb-1 leading-tight">{task.title}</h3>
      <p className="text-gray-500 text-sm mb-3 line-clamp-2">{task.description}</p>
      
      <div className="flex items-center text-xs text-gray-400 gap-4 mt-auto">
        <div className="flex items-center gap-1">
          <Calendar size={12} />
          {new Date(task.dueDate).toLocaleDateString()}
        </div>
        <div className="flex items-center gap-1">
          <Clock size={12} />
          {new Date(task.createdAt).toLocaleDateString()}
        </div>
      </div>
    </div>
  );
};

export default TaskCard;