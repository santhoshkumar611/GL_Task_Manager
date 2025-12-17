import { useState } from "react";
import TaskBoard from "../components/board/TaskBoard";
import AddTaskModal from "../components/modal/AddTaskModal";

export default function Dashboard() {
  const [openAdd, setOpenAdd] = useState(false);

  return (
    <>
      <TaskBoard />

      {openAdd && (
        <AddTaskModal onClose={() => setOpenAdd(false)} />
      )}
    </>
  );
}
