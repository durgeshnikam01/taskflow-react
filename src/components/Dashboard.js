import React, { useState, useEffect } from "react";

function Dashboard({ setIsLoggedIn }) {

  const [filter, setFilter] = useState("all");
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [editText, setEditText] = useState("");
  
  useEffect(() => {
    const savedTodos = JSON.parse(localStorage.getItem("todos"));
    
    if (savedTodos) {
      setTodos(savedTodos);
    }
  }, []);
  
  const addTodo = (e) => {
  e.preventDefault();

  if (task.trim() === "") return;

  const newTodos = [...todos, { text: task, completed: false }];

  setTodos(newTodos);

  localStorage.setItem("todos", JSON.stringify(newTodos));

  setTask("");
};


const deleteTodo = (index) => {
  const updatedTodos = todos.filter((_, i) => i !== index);

  setTodos(updatedTodos);

  localStorage.setItem("todos", JSON.stringify(updatedTodos));
};


const toggleComplete = (index) => {

  const updatedTodos = [...todos];

  updatedTodos[index].completed = !updatedTodos[index].completed;

  setTodos(updatedTodos);

  localStorage.setItem("todos", JSON.stringify(updatedTodos));
};


const startEdit = (index) => {
  setEditIndex(index);
  setEditText(todos[index].text);
};


const saveEdit = (index) => {

  const updatedTodos = [...todos];

  updatedTodos[index].text = editText;

  setTodos(updatedTodos);

  localStorage.setItem("todos", JSON.stringify(updatedTodos));

  setEditIndex(null);
};
const handleLogout = () => {
  localStorage.removeItem("isLoggedIn");
  setIsLoggedIn(false);
};
const totalTasks = todos.length;

const completedTasks = todos.filter(todo => todo.completed).length;

const pendingTasks = totalTasks - completedTasks;

<div className="mb-3">

  <p><strong>Total Tasks:</strong> {totalTasks}</p>

  <p><strong>Completed:</strong> {completedTasks}</p>

  <p><strong>Pending:</strong> {pendingTasks}</p>

</div>
const filteredTodos = todos.filter((todo) => {
  if (filter === "completed") return todo.completed;
  if (filter === "pending") return !todo.completed;
  return true;
});
return (

    <div className="container mt-5">

  <div className="card shadow-lg p-4" style={{borderRadius:"12px"}}>

    <h3 className="mb-3">📋 Your Tasks</h3>

        <form onSubmit={addTodo} className="mb-3">
          <input
            type="text"
            className="form-control mb-2"
            placeholder="Enter task"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            />

          <button className="btn btn-primary w-100">
            Add Task
          </button>
        </form>
        <div className="mb-3">

  <button
    className="btn btn-secondary me-2"
    onClick={() => setFilter("all")}
  >
    All
  </button>

  <button
    className="btn btn-success me-2"
    onClick={() => setFilter("completed")}
  >
    Completed
  </button>

  <button
    className="btn btn-warning"
    onClick={() => setFilter("pending")}
  >
    Pending
  </button>

</div>

        <ul className="list-group">

  {filteredTodos.map((todo,index)=>(
    <li
  key={index}
  className="list-group-item d-flex justify-content-between align-items-center"
>

  <div>

    <input
      type="checkbox"
      className="form-check-input me-2"
      checked={todo.completed}
      onChange={() => toggleComplete(index)}
    />

    <span
      style={{
        textDecoration: todo.completed ? "line-through" : "none"
      }}
    >
      {todo.text}
    </span>

  </div>

  <button
    className="btn btn-sm btn-danger"
    onClick={() => deleteTodo(index)}
  >
    Delete
  </button>
  

</li>
  ))}

</ul>

        <br/>

        <button className="btn btn-danger" onClick={handleLogout}>
          Logout
        </button>

      </div>
    </div>
  );
}

export default Dashboard;