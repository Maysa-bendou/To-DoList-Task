import React, { useState } from "react";

export default function ViewTasks({ tasksState, setTasksState }) {
  const listNames = Object.keys(tasksState);
  const [activeList, setActiveList] = useState(listNames[0] || '');
  const activeTasks = tasksState[activeList] || [];

  const toggleStatus = (taskId, type) => {
    setTasksState(prev => ({
      ...prev,
      [activeList]: prev[activeList].map(task => {
        if (task.id !== taskId) return task;
        if (type === "approved") return { ...task, status: task.status === "approved" ? "pending" : "approved" };
        if (type === "rejected") return { ...task, status: task.status === "rejected" ? "pending" : "rejected" };
        return task;
      })
    }));
  };

  const handleDelete = (taskId) => setTasksState(prev => ({
    ...prev,
    [activeList]: prev[activeList].filter(t => t.id !== taskId)
  }));

  const toggleMenu = (taskId) => setTasksState(prev => ({
    ...prev,
    [activeList]: prev[activeList].map(task =>
      task.id === taskId ? { ...task, menuOpen: !task.menuOpen } : { ...task, menuOpen: false }
    )
  }));

  const doneCount = activeTasks.filter(t => t.status === "approved").length;
  const rejectedCount = activeTasks.filter(t => t.status === "rejected").length;

  if (listNames.length === 0) return <div className="text-gray-600">No task lists created yet.</div>;

  return (
    <div className="p-8 w-full">

      <div className="flex space-x-2 mb-6">
        {listNames.map(name => (
          <button key={name}
            className={`px-4 py-2 rounded-md font-semibold transition-colors
              ${activeList === name ? "bg-purple-600 text-black" : "bg-purple-100 text-purple-700 hover:bg-purple-200"}`}
            onClick={() => setActiveList(name)}
          >
            {name} ({tasksState[name].length})
          </button>
        ))}
      </div>

      <div className="text-sm text-gray-600 mb-6">
        ✔ Done: {doneCount} — ✖ Rejected: {rejectedCount} — Pending: {activeTasks.length - doneCount - rejectedCount}
      </div>

      {activeTasks.length === 0 && <div className="text-gray-600">No tasks in this list.</div>}

      {activeTasks.map(task => (
        <div key={task.id} className="flex items-center mb-4 w-full">

          <div className="flex flex-col items-center mr-3 space-y-2">
            <button className={`px-3 py-1 rounded-md font-bold text-black ${task.status === "approved" ? "bg-purple-600 text-purple-700" : "bg-purple-300"}`} 
              onClick={() => toggleStatus(task.id, "approved")}>✔</button>
            <button className={`px-3 py-1 rounded-md font-bold text-black ${task.status === "rejected" ? "bg-blue-600 text-blue-600" : "bg-gray-300"}`} 
              onClick={() => toggleStatus(task.id, "rejected")}>✖</button>
          </div>

          <article className={`p-4 w-full rounded-lg shadow-sm border
            ${task.status === "approved" ? "bg-purple-200 border-purple-400" : ""}
            ${task.status === "rejected" ? "bg-blue-200 border-blue-400" : ""}
            ${task.status === "pending" ? "bg-white" : ""}`}>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-bold text-gray-800">{task.title}</h3>
                <p className="text-sm text-gray-600">{task.desc}</p>
                <div className="text-xs text-gray-500 mt-1 flex gap-4">
                  <span>Priority: {task.priority}</span>
                  <span>Due: {task.due}</span>
                </div>
              </div>

              <div className="relative">
                <button className="text-gray-700 px-2 py-1 rounded hover:bg-gray-200" onClick={() => toggleMenu(task.id)}>⋮</button>
                {task.menuOpen && (
                  <div className="absolute right-0 mt-2 w-32 bg-white border rounded shadow-md z-10">
                    <button className="w-full px-3 py-2 text-left hover:bg-gray-100 text-red-600" onClick={() => handleDelete(task.id)}>Delete</button>
                  </div>
                )}
              </div>
            </div>
          </article>
        </div>
      ))}
    </div>
  );
}
