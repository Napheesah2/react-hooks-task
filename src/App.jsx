// App.jsx
import React, { useContext } from "react";
import TaskForm from "./TaskForm";
import useTasks from "./UseTask";
import { ThemeContext } from "./themeContext"; // import the context
import "./App.css";

function App() {
  const { tasks, addTask, toggleTask, deleteTask } = useTasks();

  // Read theme and toggler from context
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div className="App">
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>Task Manager</h1>

        {/* Theme toggle button */}
        <button
          onClick={toggleTheme}
          aria-label="Toggle theme"
          style={{
            padding: "8px 12px",
            borderRadius: 999,
            border: "none",
            cursor: "pointer",
            // small inline style so it's visible regardless of your CSS file
            background: theme === "dark" ? "#374151" : "0c1a68",
            color: theme === "dark" ? "#fff" : "#111827",
            boxShadow: "0 6px 14px rgba(15,23,42,0.06)",
            fontWeight: 600,
          }}
        >
          {/* Show the opposite to indicate action (optional) */}
          {theme === "dark" ? "Light mode" : "Dark mode"}
        </button>
      </header>

      <TaskForm onAddTask={addTask} />

      <h2>Tasks:</h2>
      {tasks.length === 0 ? (
        <p>No tasks yet. Add one above!</p>
      ) : (
        <ul>
          {tasks.map((task) => (
            <li key={task.id}>
              <div>
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                />
                <span
                  className={task.completed ? "completed" : ""}
                  style={{
                    marginLeft: "0.5rem",
                    textDecoration: task.completed ? "line-through" : "none",
                  }}
                >
                  {task.title}
                </span>
              </div>

              <button onClick={() => deleteTask(task.id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
