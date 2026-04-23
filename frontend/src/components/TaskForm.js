import { useState } from "react";
import axios from "axios";

function TaskForm({ onTaskAdded }) {
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!title) return;

    setLoading(true);

    await axios.post("http://localhost:5000/api/tasks", {
      title,
    });

    setTitle("");
    setLoading(false);
    onTaskAdded();
  };

  return (
    <div>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter task..."
      />
      <button onClick={handleSubmit}>
        {loading ? "Analyzing..." : "Add"}
      </button>
    </div>
  );
}

export default TaskForm;