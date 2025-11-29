import { useState, useEffect } from "react";
import { FaEdit, FaTimes } from "react-icons/fa";
import "./index.css";

export default function App() {
  const [taskInput, setTaskInput] = useState("");       
  const [tasks, setTasks] = useState([]);               
  const [editingId, setEditingId] = useState(null);     
  const [editingText, setEditingText] = useState("");  
  
  const [isLoaded, setIsLoaded] = useState(false);

// Load first
useEffect(() => {
  const raw = localStorage.getItem("todo_tasks_v1");
  if (raw) setTasks(JSON.parse(raw));
  setIsLoaded(true); 
}, []);

// Save only AFTER loading is done
useEffect(() => {
  if (isLoaded) { 
    localStorage.setItem("todo_tasks_v1", JSON.stringify(tasks));
  }
}, [tasks, isLoaded]);
 
  // Add new task
  const handleAdd = () => {
    const value = taskInput.trim();
    if (!value) return alert("Please enter a task.");
    if (tasks.some((t) => t.text.toLowerCase() === value.toLowerCase()))
      return alert("Duplicate task not allowed.");
    setTasks([{ id: Date.now(), text: value }, ...tasks]);
    setTaskInput("");
  };

  // Delete

  
  const handleDelete = (id) => {
      const msg = window.confirm("Are you sure want to delete")
      if(msg){
    setTasks(tasks.filter((t) => t.id !== id));
    if (editingId === id) {
      setEditingId(null);
      setEditingText("");
    }
      }
  };


  // Start editing
  const handleStartEdit = (task) => {
    setEditingId(task.id);
    setEditingText(task.text);
  };

  // Save edited text
  const handleSaveEdit = (id) => {
    const value = editingText.trim();
    if (!value) return alert("Task cannot be empty.");
    if (
      tasks.some(
        (t) => t.text.toLowerCase() === value.toLowerCase() && t.id !== id
      )
    ) {
      return alert("Duplicate task not allowed.");
    }
    setTasks(tasks.map((t) => (t.id === id ? { ...t, text: value } : t)));
    setEditingId(null);
    setEditingText("");
  };

  // Cancel editing
  const handleCancelEdit = () => {
    setEditingId(null);
    setEditingText("");
  };

  return (
    <div className="page-bg">
      <div className="card">
        <h1 className="title">My To-Do List</h1>

        {/* Add new task */}
        <div className="add-row">
          <input
            className="main-input"
            placeholder="Add a new task..."
            value={taskInput}
            onChange={(e) => setTaskInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAdd()}
          />
          <button className="add-btn" onClick={handleAdd}>
            Add
          </button>
        </div>

        {/* Task list */}
        <div className="list-wrap">
          {tasks.length === 0 ? (
            <div className="empty">No tasks yet 🚀</div>
          ) : (
            tasks.map((t) => (
              <div key={t.id} className="task-row">
                {editingId === t.id ? (
                  <div className="edit-row">
                    <input
                      className="edit-input"
                      value={editingText}
                      onChange={(e) => setEditingText(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleSaveEdit(t.id)}
                    />
                    <button
                      className="save-btn"
                      onClick={() => handleSaveEdit(t.id)}
                    >
                      Save
                    </button>
                    <button
                      className="cancel-btn"
                      onClick={handleCancelEdit}
                    >
                      ✕
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="task-text">{t.text}</div>
                    <div className="task-actions">
                      <button
                        className="icon-btn edit"
                        onClick={() => handleStartEdit(t)}
                        title="Edit"
                      >
                        <FaEdit />
                      </button>
                      <button
                        className="icon-btn delete"
                        onClick={() => handleDelete(t.id)}
                        title="Delete"
                      >
                        <FaTimes />
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
