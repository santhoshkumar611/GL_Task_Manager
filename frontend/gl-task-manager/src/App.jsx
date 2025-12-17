import { BrowserRouter, Routes, Route } from "react-router-dom";
import TopNavbar from "./components/layout/TopNavbar";
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import { useState } from "react";
import AddTaskModal from "./components/modal/AddTaskModal";

export default function App() {
  const [openAdd, setOpenAdd] = useState(false);

  return (
    <BrowserRouter>
      <TopNavbar onAdd={() => setOpenAdd(true)} />

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/tasks" element={<Tasks />} />
      </Routes>

      {openAdd && <AddTaskModal onClose={() => setOpenAdd(false)} />}
    </BrowserRouter>
  );
}
