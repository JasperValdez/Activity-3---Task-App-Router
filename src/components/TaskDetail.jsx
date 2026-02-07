import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

export default function TaskDetail() {
  const { id } = useParams();
  const [task, setTask] = useState(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tasks")) || [];
    const found = saved.find((t) => t.id === Number(id));
    setTask(found);
  }, [id]);

  if (!task) {
    return <p className="text-center mt-10">Task not found.</p>;
  }

  return (
    <div className="flex flex-col items-center mt-14">

      <h2 className="text-3xl font-bold text-[#3f459c] mb-8">
        {task.title}
      </h2>


      <div className="bg-[#ffbf55] p-8 rounded-2xl w-[700px] shadow-md">
 
        <div className="bg-white rounded-xl p-8">
          {/* Header */}
          <div className="flex justify-between items-center font-semibold">
            <p className="text-lg">Details</p>
            <p className="text-sm text-gray-500">Due: {task.date}</p>
          </div>


          <p className="mt-6 text-gray-700 leading-relaxed">
            {task.details}
          </p>
        </div>
      </div>
    </div>
  );
}
