import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    const res = await axios.get("http://localhost:5000/api/tasks");
    setTasks(res.data);
  };

  const addTask = async () => {
    if (!task) return;

    await axios.post("http://localhost:5000/api/tasks", {
      title: task,
    });

    setTask("");
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await axios.delete(`http://localhost:5000/api/tasks/${id}`);
    fetchTasks();
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="container">
      <h1>🤖 Smart ToDo AI</h1>

      <div className="form">
        <input
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Write your task..."
        />
        <button onClick={addTask}>Add</button>
      </div>

      <div className="tasks">
        {tasks.map((t) => (
          <div className="card" key={t._id}>
            <h3>{t.title}</h3>

            <pre>{t.aiAnalysis}</pre>

            <button className="delete" onClick={() => deleteTask(t._id)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;