import { useState, useEffect } from "react";

function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [loaded, setLoaded] = useState(false);

  // Load tasks from localStorage once
  useEffect(() => {
    try {
      const savedTasks = localStorage.getItem("tasks");
      if (savedTasks) {
        const parsed = JSON.parse(savedTasks);
        if (Array.isArray(parsed)) {
          setTasks(parsed);
        }
      }
    } catch (err) {
      console.error("Error reading tasks from localStorage:", err);
    } finally {
      setLoaded(true);
    }
  }, []);

  // Save tasks to localStorage whenever they change (but only after loading)
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem("tasks", JSON.stringify(tasks));
    } catch (err) {
      console.error("Error saving tasks to localStorage:", err);
    }
  }, [tasks, loaded]);

  // Add a new task
  const addTask = (title) => {
    const newTask = {
        id: Date.now(),
      title,
      completed: false,
    };
    setTasks((prev) => [...prev, newTask]);
  };

  // Toggle a task's completed status
  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  //  Delete a task by id
  const deleteTask = (id) => {
    // Keep all tasks except the one with the matching id
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  return { tasks, addTask, toggleTask, deleteTask };
}

export default useTasks;
