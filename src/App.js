import React, { useState } from "react";

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  const addTodo = () => {
    if (task !== "") {
      setTodos([...todos, task]);
      setTask("");
    }
  };

  const deleteTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  return (
    <div style={styles.container}>
      
      {/* Portfolio Section */}
      <h1 style={styles.title}>Aswini Durga Bhavani</h1>
      <p style={styles.subtitle}>Fullstack Developer | Student</p>

      <h3>Skills</h3>
      <p>HTML, CSS, JavaScript, React, DBMS</p>

      <hr style={styles.hr} />

      {/* Todo Section */}
      <h2>Todo App</h2>

      <input
        type="text"
        value={task}
        placeholder="Enter task"
        onChange={(e) => setTask(e.target.value)}
        style={styles.input}
      />

      <button onClick={addTodo} style={styles.button}>
        Add
      </button>

      <ul style={styles.list}>
        {todos.map((todo, index) => (
          <li key={index} style={styles.listItem}>
            {todo}
            <button
              onClick={() => deleteTodo(index)}
              style={styles.deleteBtn}
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "40px",
    fontFamily: "Arial",
  },
  title: {
    color: "#0f0e0fff",
  },
  subtitle: {
    color: "gray",
  },
  hr: {
    width: "60%",
    margin: "20px auto",
  },
  input: {
    padding: "8px",
    width: "200px",
    marginRight: "10px",
  },
  button: {
    padding: "8px 15px",
    backgroundColor: "#0072ff",
    color: "white",
    border: "none",
    cursor: "pointer",
  },
  list: {
    listStyle: "none",
    padding: 0,
    marginTop: "20px",
  },
  listItem: {
    margin: "10px auto",
    width: "250px",
    background: "#b11414ff",
    padding: "10px",
    display: "flex",
    justifyContent: "space-between",
  },
  deleteBtn: {
    background: "red",
    color: "white",
    border: "none",
    cursor: "pointer",
  },
};

export default App;
