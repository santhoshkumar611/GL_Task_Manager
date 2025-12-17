import {
  LayoutDashboard,
  FolderKanban,
  ListTodo,
  CalendarCheck,
  BarChart3,
  Plus,
} from "lucide-react";
import { NavLink } from "react-router-dom";

export default function TopNavbar({ onAdd }) {
  return (
    <div className="topbar">
      {/* LEFT */}
      <div className="nav-left">
        <div className="logo">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path
              d="M4 3h16l-6 9v6l-4 3v-9L4 3z"
              fill="#16a34a"
            />
          </svg>
          <span>GL Task Manager</span>
        </div>
      </div>

      {/* CENTER */}
      <div className="menu">
        <NavLink to="/" end className="menu-item">
          <LayoutDashboard size={18} />
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/projects" className="menu-item">
          <FolderKanban size={18} />
          <span>Projects</span>
        </NavLink>

        <NavLink to="/tasks" className="menu-item">
          <ListTodo size={18} />
          <span>Tasks</span>
        </NavLink>

        <NavLink to="/today" className="menu-item">
          <CalendarCheck size={18} />
          <span>Today’s Task</span>
        </NavLink>

        <NavLink to="/report" className="menu-item">
          <BarChart3 size={18} />
          <span>Report</span>
        </NavLink>
      </div>

      {/* RIGHT */}
      <div className="profile">
        <span
          style={{
            fontSize: "13px",
            color: "#374151",
            fontWeight: 500,
          }}
        >
          Hi, Santhosh
        </span>

        <button
          onClick={onAdd}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            backgroundColor: "#16a34a",
            color: "#ffffff",
            border: "none",
            padding: "6px 14px",
            borderRadius: "999px",
            fontSize: "13px",
            fontWeight: 500,
            cursor: "pointer",
            boxShadow: "0 2px 6px rgba(22,163,74,0.35)",
            transition: "all 0.15s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "#15803d";
            e.currentTarget.style.boxShadow =
              "0 4px 10px rgba(22,163,74,0.45)";
            e.currentTarget.style.transform = "translateY(-1px)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "#16a34a";
            e.currentTarget.style.boxShadow =
              "0 2px 6px rgba(22,163,74,0.35)";
            e.currentTarget.style.transform = "translateY(0)";
          }}
        >
          <Plus size={14} />
          Add Task
        </button>
      </div>
    </div>
  );
}
