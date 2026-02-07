import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import TaskDetail from "./components/TaskDetail";
import EditTask from "./components/EditTask";

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fdf6ec] to-[#f7efe2]">
      <Navbar />

      <Routes>
        <Route path="/" element={<TaskForm />} />
        <Route path="/all-task" element={<TaskList />} />
        <Route path="/all-task/detail/:id" element={<TaskDetail />} />
        <Route path="/edit/:id" element={<EditTask />} />
      </Routes>
    </div>
  );
}
