import React, { useState } from "react";

function InputCataniner({ addNewTodo }) {
  const [todo, setTodo] = useState("");

  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: "2rem" }}>
      <input
        type="text"
        placeholder="Enter your todo"
        value={todo}
        onChange={(e) => setTodo(e.currentTarget.value)}
        style={{ padding: "8px", width: "250px" }}
      />
      <button
        onClick={() => {
          addNewTodo(todo);
          setTodo("");
        }}
        style={{ marginLeft: "10px", padding: "8px 15px" }}
      >
        Add
      </button>
    </div>
  );
}

export default InputCataniner;
