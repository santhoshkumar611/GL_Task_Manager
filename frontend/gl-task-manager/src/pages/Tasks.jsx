import { useState } from "react";
import TaskHeader from "../components/tasks/TaskHeader";
import TaskBoard from "../components/board/TaskBoard";
import AddTaskModal from "../components/modal/AddTaskModal";

export default function Tasks() {
  const [openAdd, setOpenAdd] = useState(false);

  return (
    <>
      <TaskHeader onAdd={() => setOpenAdd(true)} />

      <TaskBoard />

      {openAdd && <AddTaskModal onClose={() => setOpenAdd(false)} />}
    </>
  );
}
