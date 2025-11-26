import React, { useState } from "react";
import InputCataniner from "./InputCatanier";
import ItemCataniner from "./ItemCatainer";
import EditTodo from "./EditTodo";

function App() {
  const [todos, setTodos] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [editText, setEditText] = useState("");

  // Add a new todo
  const addNewTodo = (todo) => {
    if (!todo.trim()) return;
    setTodos([...todos, todo]);
  };

  // Delete a todo
  const deleteTodo = (todoToDelete) => {
    setTodos(todos.filter((todo) => todo !== todoToDelete));
  };

  // Start editing a todo
  const startEdit = (index) => {
    setEditIndex(index);
    setEditText(todos[index]);
  };

  // Save edited todo
  const saveEdit = () => {
    if (!editText.trim()) return;
    const updatedTodos = [...todos];
    updatedTodos[editIndex] = editText;
    setTodos(updatedTodos);
    setEditIndex(null);
    setEditText("");
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditIndex(null);
    setEditText("");
  };

  return (
    <div className="container text-center mt-5">
      <h1 className="text-primary mb-4">React To-Do App 📝</h1>

      {/* Add New Todo */}
      <InputCataniner addNewTodo={addNewTodo} />

      {/* List Todos */}
      <ItemCataniner todos={todos} deleteTodo={deleteTodo} startEdit={startEdit} />

      {/* Edit Todo */}
      {editIndex !== null && (
        <EditTodo
          editText={editText}
          setEditText={setEditText}
          saveEdit={saveEdit}
          cancelEdit={cancelEdit}
        />
      )}
    </div>
  );
}

export default App;
