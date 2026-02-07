import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function TaskForm() {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [details, setDetails] = useState("");

  const navigate = useNavigate();

  function handleAddTask(e) {
    e.preventDefault();

    if (!title || !date || !details) return;

    const newTask = {
      id: Date.now(),
      title,
      date,
      details,
    };

    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    localStorage.setItem("tasks", JSON.stringify([...savedTasks, newTask]));

    setTitle("");
    setDate("");
    setDetails("");

    navigate("/all-task");
  }

  return (
    <div className="flex justify-center mt-16">
      <form
        onSubmit={handleAddTask}
        className="bg-white/70 backdrop-blur-lg border border-white shadow-xl p-8 rounded-2xl w-[430px]"
      >
        <h2 className="text-center text-xl font-bold mb-6 text-[#3f459c]">
          Create New Task
        </h2>

        <div className="space-y-4">
          {/* Task Title */}
          <input
            placeholder="Task Title"
            className="w-full p-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-[#ffbf55]"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          {/*Calendar Picker */}
          <input
            type="date"
            className="w-full p-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-[#ffbf55]"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          {/* Details */}
          <textarea
            placeholder="Task Details..."
            className="w-full p-3 rounded-xl border border-gray-200 outline-none h-28 resize-none focus:ring-2 focus:ring-[#ffbf55]"
            value={details}
            onChange={(e) => setDetails(e.target.value)}
          />
        </div>

        <button className="w-full bg-[#3f459c] hover:bg-[#2f347a] text-white py-3 mt-6 rounded-xl font-semibold transition">
          Add Task
        </button>
      </form>
    </div>
  );
}
