import React, { useState } from 'react';

export default function CreateTask({ onCreate }) {
  const [category, setCategory] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [message, setMessage] = useState('');

  const [tasks, setTasks] = useState([{ title: '', desc: '' }]);

  const updateTask = (index, field, value) => {
    const newTasks = [...tasks];
    newTasks[index][field] = value;
    setTasks(newTasks);
  };

  const addTaskRow = () => setTasks([...tasks, { title: '', desc: '' }]);
  const removeTaskRow = (index) => { if (tasks.length > 1) setTasks(tasks.filter((_, idx) => idx !== index)); };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!category.trim()) { setMessage("Please enter a list title."); return; }
    const validTasks = tasks.filter(t => t.title.trim() !== "");
    if (validTasks.length === 0) { setMessage("Please add at least one task."); return; }

    onCreate({ category: category.trim(), dueDate, tasks: validTasks });

    setCategory(''); setDueDate(''); setTasks([{ title: '', desc: '' }]);
    setMessage("List created successfully!");
    setTimeout(() => setMessage(""), 2000);
  };

  return (
    <div className="w-full max-w-5xl mx-auto">
      <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-md shadow-sm border">
        <div>
          <label className="block text-sm font-medium text-gray-700">List Title</label>
          <input value={category} onChange={e => setCategory(e.target.value)}
            className="mt-1 block w-full border rounded-md px-3 py-2" placeholder="Example: Work, Study, Home..." />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Date (optional)</label>
          <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)}
            className="mt-1 block w-full border rounded-md px-3 py-2" />
        </div>

        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Add Tasks</h3>
          {tasks.map((task, index) => (
            <div key={index} className="border p-4 rounded-md mb-3 bg-gray-50">
              <div>
                <label className="block text-sm font-medium text-gray-700">Task Title *</label>
                <input value={task.title} onChange={e => updateTask(index, 'title', e.target.value)}
                  className="mt-1 block w-full border rounded-md px-3 py-2" placeholder="Task title" />
              </div>

              <div className="mt-3">
                <label className="block text-sm font-medium text-gray-700">Description (optional)</label>
                <textarea value={task.desc} onChange={e => updateTask(index, 'desc', e.target.value)}
                  className="mt-1 block w-full border rounded-md px-3 py-2" placeholder="Task description" />
              </div>

              {tasks.length > 1 && (
                <button type="button" onClick={() => removeTaskRow(index)} className="text-red-600 text-sm mt-2 hover:underline">
                  Remove this task
                </button>
              )}
            </div>
          ))}

          <button type="button" onClick={addTaskRow} className="mt-2 px-3 py-2 bg-indigo-100 text-indigo-700 rounded-md">
            + Add another task
          </button>
        </div>

        <div className="flex items-center gap-3">
          <button type="submit" className="px-4 py-2 bg-indigo-600 text-black rounded-md">Create List</button>
          {message && <div className="ml-auto text-sm text-green-600">{message}</div>}
        </div>
      </form>
    </div>
  );
}
