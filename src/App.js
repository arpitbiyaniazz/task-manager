import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import FilterBar from './components/FilterBar';
import TaskCard from './components/TaskCard';
import TaskModal from './components/TaskModal';
import { INITIAL_DATA } from './utils/data';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  
  // Filters & Sorting States
  const [filterPriority, setFilterPriority] = useState('All');
  const [sortBy, setSortBy] = useState('newest');

  // Load/Save Data
  useEffect(() => {
    const saved = localStorage.getItem('taskManagerData');
    if (saved) {
      setTasks(JSON.parse(saved));
    } else {
      setTasks(INITIAL_DATA);
    }
  }, []);

  useEffect(() => {
    if (tasks.length > 0) {
      localStorage.setItem('taskManagerData', JSON.stringify(tasks));
    }
  }, [tasks]);

  // CRUD Operations
  const handleSaveTask = (task) => {
    if (editingTask) {
      setTasks(tasks.map(t => t.id === task.id ? task : t));
    } else {
      setTasks([...tasks, task]);
    }
    setEditingTask(null);
  };

  const handleDeleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
    setIsModalOpen(false);
    setEditingTask(null);
  };

  const openEditModal = (task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  // Drag & Drop
  const onDrop = (e, status) => {
    e.preventDefault();
    const id = parseInt(e.dataTransfer.getData("taskId"));
    const task = tasks.find(t => t.id === id);
    if (task && task.status !== status) {
      const updatedTask = { ...task, status };
      setTasks(tasks.map(t => t.id === id ? updatedTask : t));
    }
  };

  const onDragOver = (e) => e.preventDefault();

  const isDuplicate = (task) => {
    return tasks.filter(t => t.title === task.title && t.status === task.status).length > 1;
  };

  const getProcessedTasks = (columnStatus) => {
    return tasks
      .filter(t => t.status === columnStatus)
      .filter(t => filterPriority === 'All' || t.priority === filterPriority)
      .sort((a, b) => {
        if (sortBy === 'newest') return new Date(b.createdAt) - new Date(a.createdAt);
        if (sortBy === 'oldest') return new Date(a.createdAt) - new Date(b.createdAt);
        if (sortBy === 'due') return new Date(a.dueDate) - new Date(b.dueDate);
        return 0;
      });
  };

  const columns = ["To-Do", "In-Progress", "Completed"];

  return (
    <div className="min-h-screen bg-gray-100 font-sans text-gray-800">
      <Navbar onAddClick={() => { setEditingTask(null); setIsModalOpen(true); }} />

      <FilterBar 
        filterPriority={filterPriority} 
        setFilterPriority={setFilterPriority}
        sortBy={sortBy}
        setSortBy={setSortBy}
      />

      <main className="px-6 pb-10 max-w-7xl mx-auto overflow-x-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 min-w-[300px]">
          {columns.map(status => (
            <div 
              key={status} 
              onDrop={(e) => onDrop(e, status)}
              onDragOver={onDragOver}
              className="flex flex-col h-full rounded-xl bg-gray-50/50 border border-gray-200"
            >
              <div className="p-4 flex items-center justify-between border-b border-gray-100 bg-white/50 rounded-t-xl">
                <h2 className="font-semibold text-gray-700 flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${
                    status === 'To-Do' ? 'bg-gray-400' : 
                    status === 'In-Progress' ? 'bg-blue-400' : 'bg-green-400'
                  }`} />
                  {status}
                </h2>
                <span className="bg-gray-200 text-gray-600 text-xs px-2 py-0.5 rounded-full font-medium">
                  {getProcessedTasks(status).length}
                </span>
              </div>

              <div className="p-3 flex-1 min-h-[500px] space-y-3">
                {getProcessedTasks(status).map(task => (
                  <TaskCard 
                    key={task.id} 
                    task={task} 
                    onEdit={openEditModal} 
                    isDuplicate={isDuplicate(task)} 
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>

      <TaskModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={handleSaveTask}
        task={editingTask}
        onDelete={handleDeleteTask}
      />
    </div>
  );
}
