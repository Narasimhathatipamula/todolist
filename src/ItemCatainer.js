import React from "react";

function ItemCataniner({ todos, deleteTodo, startEdit }) {
  return (
    <ul style={{ listStyle: "none", marginTop: "2rem", padding: 0 }}>
      {todos.map((todo, index) => (
        <li
          key={index}
          style={{
            marginBottom: "10px",
            background: "#f1f1f1",
            padding: "10px 15px",
            borderRadius: "5px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span>{todo}</span>
          <div>
            <button
              onClick={() => startEdit(index)}
              style={{ marginRight: "10px", padding: "5px 10px" }}
            >
              Edit
            </button>
            <button
              onClick={() => deleteTodo(todo)}
              style={{ backgroundColor: "#f44336", color: "white", padding: "5px 10px" }}
            >
              Done
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default ItemCataniner;
