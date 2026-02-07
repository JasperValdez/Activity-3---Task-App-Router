import { Link } from "react-router-dom";
import { Pencil, Trash2 } from "lucide-react";

export default function TaskCard({ task, deleteTask }) {
  return (
    <div className="bg-white rounded-xl px-5 py-4 flex justify-between items-center shadow-sm">

      <Link to={`/all-task/detail/${task.id}`}>
        <h3 className="font-semibold text-[#3f459c] hover:underline">
          {task.title}
        </h3>
      </Link>

  
      <div className="flex items-center gap-4 text-sm">
        <p className="text-gray-500">Due: {task.date}</p>

        {/* Edit */}
        <Link to={`/edit/${task.id}`}>
          <Pencil
            size={18}
            className="cursor-pointer text-blue-600 hover:scale-110 transition"
          />
        </Link>

        {/* Delete */}
        <Trash2
          size={18}
          className="cursor-pointer text-red-500 hover:scale-110 transition"
          onClick={() => deleteTask(task.id)}
        />
      </div>
    </div>
  );
}
