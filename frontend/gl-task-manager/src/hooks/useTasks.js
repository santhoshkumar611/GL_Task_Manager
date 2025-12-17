import { useEffect, useState } from "react";
import { getTasks, updateTaskStatus } from "../services/taskService";

export function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTasks();
  }, []);

  async function loadTasks() {
    const data = await getTasks();
    setTasks(data);
    setLoading(false);
  }

  async function updateStatus(taskId, status) {
    await updateTaskStatus(taskId, status);

    // 🔥 instant UI update
    setTasks((prev) =>
      prev.map((t) =>
        t.id === Number(taskId) ? { ...t, status } : t
      )
    );
  }

  return {
    tasks,
    loading,
    updateStatus,
    reload: loadTasks,
  };
}
