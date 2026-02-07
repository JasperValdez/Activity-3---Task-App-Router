import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function EditTask() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [details, setDetails] = useState("");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tasks")) || [];
    const task = saved.find((t) => t.id === Number(id));

    if (task) {
      setTitle(task.title);
      setDate(task.date);
      setDetails(task.details);
    }
  }, [id]);

  function handleUpdate(e) {
    e.preventDefault();

    const saved = JSON.parse(localStorage.getItem("tasks")) || [];

    const updated = saved.map((task) =>
      task.id === Number(id)
        ? { ...task, title, date, details }
        : task
    );

    localStorage.setItem("tasks", JSON.stringify(updated));
    navigate("/all-task");
  }

  return (
    <div className="flex justify-center mt-16">
      <form
        onSubmit={handleUpdate}
        className="bg-white shadow-xl rounded-2xl p-8 w-[430px]"
      >
        <h2 className="text-xl font-bold text-center text-[#3f459c] mb-6">
          Edit Task
        </h2>

        <div className="space-y-4">
          <input
            className="w-full p-3 rounded-xl border"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            type="date"
            className="w-full p-3 rounded-xl border"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <textarea
            className="w-full p-3 rounded-xl border h-28 resize-none"
            value={details}
            onChange={(e) => setDetails(e.target.value)}
          />
        </div>

        <button className="w-full bg-[#3f459c] text-white py-3 mt-6 rounded-xl font-semibold hover:bg-[#2f347a] transition">
          Update Task
        </button>
      </form>
    </div>
  );
}
