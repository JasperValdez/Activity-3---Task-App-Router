import { useEffect, useState } from "react";
import TaskCard from "./TaskCard";

export default function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(saved);
  }, []);

  function deleteTask(id) {
    const updated = tasks.filter((task) => task.id !== id);
    setTasks(updated);
    localStorage.setItem("tasks", JSON.stringify(updated));
  }


  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col items-center mt-12 px-4 md:px-0">
      {/* Title */}
      <h2 className="text-3xl font-extrabold text-[#3f459c] mb-6 drop-shadow-md">
        My Tasks
      </h2>

      {/* Search Bar */}
      <div className="w-full md:w-[430px] mb-6">
        <input
          type="text"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-3 rounded-xl border border-gray-200 outline-none shadow-sm focus:ring-2 focus:ring-[#ffbf55] transition duration-200 bg-white/70 backdrop-blur-lg"
        />
      </div>

      {/* Task Container */}
      <div className="w-full md:w-[430px] bg-white/70 backdrop-blur-lg border border-white shadow-xl rounded-2xl p-6 space-y-4">
        {filteredTasks.length === 0 ? (
          <p className="text-center text-gray-600 italic">
            No tasks found.
          </p>
        ) : (
          filteredTasks.map((task) => (
            <TaskCard key={task.id} task={task} deleteTask={deleteTask} />
          ))
        )}
      </div>
    </div>
  );
}
