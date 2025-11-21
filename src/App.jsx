import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import ViewTasks from './components/ViewTasks';
import CreateTask from './components/CreateTask';

export default function App() {
  const [activePage, setActivePage] = useState('view');

  // Load from localStorage or use realistic example lists
  const [tasksState, setTasksState] = useState(() => {
    const saved = localStorage.getItem("tasksState");
    return saved ? JSON.parse(saved) : {
      "Work Tasks": [
        { id: 1, title: "Finish report", desc: "Complete the annual report", status: "pending", menuOpen: false, priority: "High", due: "2025-11-25" },
        { id: 2, title: "Team meeting", desc: "Discuss project milestones", status: "pending", menuOpen: false, priority: "Medium", due: "2025-11-22" }
      ],
      "Personal": [
        { id: 3, title: "Grocery shopping", desc: "Buy fruits and vegetables", status: "pending", menuOpen: false, priority: "Low", due: "2025-11-21" },
        { id: 4, title: "Gym session", desc: "Leg day workout", status: "pending", menuOpen: false, priority: "Medium", due: "2025-11-21" }
      ],
      "Hobbies": [
        { id: 5, title: "Read book", desc: "Finish reading 'Atomic Habits'", status: "pending", menuOpen: false, priority: "Low", due: "2025-11-30" },
        { id: 6, title: "Painting", desc: "Work on new canvas", status: "pending", menuOpen: false, priority: "Low", due: "2025-11-28" }
      ]
    };
  });

  // Save to localStorage whenever tasksState changes
  useEffect(() => {
    localStorage.setItem("tasksState", JSON.stringify(tasksState));
  }, [tasksState]);

  // Add a new list of tasks
  const addTaskList = (listData) => {
    const { category, tasks, dueDate } = listData;

    const preparedTasks = tasks.map(task => ({
      ...task,
      id: Date.now() + Math.random(),
      status: 'pending',
      menuOpen: false,
      priority: 'Normal',
      due: dueDate || 'No due date'
    }));

    setTasksState(prev => ({
      ...prev,
      [category]: preparedTasks
    }));

    setActivePage("view");
  };

  return (
    <div className="min-h-screen bg-white-50">
      <Sidebar active={activePage} setActive={setActivePage} />

      <main className="ml-64 p-8 w-full">
        <h1 className="text-2xl font-semibold mb-6 text-blue-900">
          {activePage === "view" ? "MY TASK LISTS" : "CREATE NEW LIST"}
        </h1>

        {activePage === "view" && (
          <ViewTasks tasksState={tasksState} setTasksState={setTasksState} />
        )}

        {activePage === "create" && (
          <CreateTask onCreate={addTaskList} />
        )}
      </main>
    </div>
  );
}
