import axios from "axios";

function TaskList({ tasks, onRefresh }) {

  const deleteTask = async (id) => {
    await axios.delete(`http://localhost:5000/api/tasks/${id}`);
    onRefresh();
  };

  return (
    <div>
      {tasks.map((task) => (
        <div key={task._id} style={{ border: "1px solid #ccc", margin: 10 }}>
          <h3>{task.title}</h3>
          <pre>{task.aiAnalysis}</pre>

          <button onClick={() => deleteTask(task._id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default TaskList;