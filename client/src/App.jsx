
import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "http://localhost:5000/api/todos";

function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error("Failed to fetch tasks");
      setTodos(await response.json());
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const addTodo = async (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          description,
          priority,
          dueDate: dueDate || null,
        }),
      });

      if (!response.ok) throw new Error("Unable to add task");

      setTitle("");
      setDescription("");
      setPriority("Medium");
      setDueDate("");
      fetchTodos();
    } catch (err) {
      setError(err.message);
    }
  };

  const deleteTodo = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error("Unable to delete task");
      fetchTodos();
    } catch (err) {
      setError(err.message);
    }
  };

  const toggleComplete = async (todo) => {
    try {
      const response = await fetch(`${API_URL}/${todo._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: !todo.completed }),
      });

      if (!response.ok) throw new Error("Unable to update task");
      fetchTodos();
    } catch (err) {
      setError(err.message);
    }
  };

  const editTodo = async (todo) => {
    const updatedTitle = prompt("Update task title:", todo.title);
    if (!updatedTitle || !updatedTitle.trim()) return;

    try {
      const response = await fetch(`${API_URL}/${todo._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: updatedTitle.trim() }),
      });

      if (!response.ok) throw new Error("Unable to edit task");
      fetchTodos();
    } catch (err) {
      setError(err.message);
    }
  };

  const completedCount = todos.filter(
    (todo) => todo.completed
  ).length;

  const pendingCount = todos.length - completedCount;

  const filteredTodos = todos.filter((todo) => {
    const matchesSearch =
      todo.title.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" ||
      (filter === "Pending" && !todo.completed) ||
      (filter === "Completed" && todo.completed);

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="app">
      <header className="topbar">
        <h2>TaskFlow</h2>
        <span>My Workspace</span>
      </header>

      <main className="dashboard">
        <section className="welcome">
          <div>
            <h1>My Dashboard</h1>
            <p>Organize your work and achieve your goals.</p>
          </div>
        </section>

        <section className="stats">
          <div className="stat-card">
            <span>Total Tasks</span>
            <h2>{todos.length}</h2>
          </div>

          <div className="stat-card">
            <span>Pending Tasks</span>
            <h2>{pendingCount}</h2>
          </div>

          <div className="stat-card">
            <span>Completed Tasks</span>
            <h2>{completedCount}</h2>
          </div>
        </section>

        <section className="main-grid">
          <div className="panel add-panel">
            <h2>Create New Task</h2>
            <p>Add your next task to the list.</p>

            <form onSubmit={addTodo}>
              <label>Task Title</label>
              <input
                type="text"
                placeholder="Enter task title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />

              <label>Description</label>
              <textarea
                placeholder="Enter task description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />

              <label>Priority</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>

              <label>Due Date</label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />

              <button className="add-btn" type="submit">
                + Add Task
              </button>
            </form>
          </div>

          <div className="panel tasks-panel">
            <div className="tasks-heading">
              <div>
                <h2>My Tasks</h2>
                <p>Manage your daily activities.</p>
              </div>
              <span>{filteredTodos.length} Tasks</span>
            </div>

            <input
              className="search-input"
              type="text"
              placeholder="Search tasks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <div className="filters">
              {["All", "Pending", "Completed"].map((item) => (
                <button
                  key={item}
                  className={filter === item ? "active-filter" : ""}
                  onClick={() => setFilter(item)}
                >
                  {item}
                </button>
              ))}
            </div>

            {error && <p className="error">{error}</p>}

            {loading ? (
              <p>Loading tasks...</p>
            ) : filteredTodos.length === 0 ? (
              <p className="empty">No tasks found.</p>
            ) : (
              <div className="todo-list">
                {filteredTodos.map((todo) => (
                  <div className="todo-item" key={todo._id}>
                    <div className="task-info">
                      <input
                        type="checkbox"
                        checked={!!todo.completed}
                        onChange={() => toggleComplete(todo)}
                      />

                      <div>
                        <h3 className={todo.completed ? "done" : ""}>
                          {todo.title}
                        </h3>

                        {todo.description && (
                          <p>{todo.description}</p>
                        )}

                        <div className="task-meta">
                          <span className={`priority ${todo.priority?.toLowerCase()}`}>
                            {todo.priority || "Medium"}
                          </span>

                          {todo.dueDate && (
                            <span>
                              Due: {new Date(todo.dueDate).toLocaleDateString()}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="task-actions">
                      <button
                        className="edit-btn"
                        onClick={() => editTodo(todo)}
                      >
                        Edit
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() => deleteTodo(todo._id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;

