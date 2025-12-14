import React, { useState, useEffect } from 'react';
import { X, Trash2 } from 'lucide-react';

const TaskModal = ({ isOpen, onClose, onSave, task, onDelete }) => {
  const [formData, setFormData] = useState({
    title: '', description: '', priority: 'Medium', dueDate: '', status: 'To-Do'
  });

  useEffect(() => {
    if (task) {
      setFormData({
        ...task,
        dueDate: task.dueDate.split('T')[0]
      });
    } else {
      setFormData({ title: '', description: '', priority: 'Medium', dueDate: '', status: 'To-Do' });
    }
  }, [task, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...formData,
      id: task ? task.id : Date.now(),
      createdAt: task ? task.createdAt : new Date().toISOString(),
      dueDate: new Date(formData.dueDate).toISOString()
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-md shadow-xl overflow-hidden">
        <div className="p-4 border-b flex justify-between items-center bg-gray-50">
          <h2 className="text-xl font-semibold text-gray-800">{task ? 'Edit Task' : 'New Task'}</h2>
          <button onClick={onClose}><X className="text-gray-500 hover:text-red-500" size={20} /></button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Title</label>
            <input 
              required 
              type="text" 
              className="mt-1 w-full border rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none"
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Description</label>
            <textarea 
              className="mt-1 w-full border rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none"
              rows="3"
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Priority</label>
              <select 
                className="mt-1 w-full border rounded-md p-2"
                value={formData.priority}
                onChange={(e) => setFormData({...formData, priority: e.target.value})}
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Due Date</label>
              <input 
                required
                type="date" 
                className="mt-1 w-full border rounded-md p-2"
                value={formData.dueDate}
                onChange={(e) => setFormData({...formData, dueDate: e.target.value})}
              />
            </div>
          </div>

          {task && (
             <div>
              <label className="block text-sm font-medium text-gray-700">Status</label>
              <select 
                className="mt-1 w-full border rounded-md p-2"
                value={formData.status}
                onChange={(e) => setFormData({...formData, status: e.target.value})}
              >
                <option>To-Do</option>
                <option>In-Progress</option>
                <option>Completed</option>
              </select>
            </div>
          )}

          <div className="flex justify-end gap-2 pt-4 border-t mt-4">
            {task && (
              <button 
                type="button" 
                onClick={() => { if(window.confirm("Delete this task?")) onDelete(task.id); }}
                className="mr-auto text-red-600 hover:text-red-800 flex items-center gap-1 text-sm font-medium"
              >
                <Trash2 size={16} /> Delete
              </button>
            )}
            <button type="button" onClick={onClose} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Save Task</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskModal;