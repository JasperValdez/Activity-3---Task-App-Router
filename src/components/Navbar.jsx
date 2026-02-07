import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();

  return (
    <nav className="bg-[#3f459c] text-white px-12 py-4 flex justify-between items-center shadow-md">
      <Link
        to="/"
        className="text-xl font-bold tracking-wide hover:opacity-90"
      >
        Task App
      </Link>

      <Link
        to="/all-task"
        className={`text-sm font-semibold px-4 py-2 rounded-lg transition ${
          location.pathname === "/all-task"
            ? "bg-white text-[#3f459c]"
            : "hover:bg-[#2f347a]"
        }`}
      >
        All Tasks
      </Link>
    </nav>
  );
}
