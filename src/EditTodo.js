import React from "react";

function EditTodo({ editText, setEditText, saveEdit, cancelEdit }) {
  return (
    <div style={{ marginTop: "2rem" }}>
      <h4>Edit Task ✏️</h4>
      <input
        type="text"
        value={editText}
        onChange={(e) => setEditText(e.target.value)}
        style={{ padding: "8px", width: "250px" }}
      />
      <button
        onClick={saveEdit}
        style={{ marginLeft: "10px", padding: "8px 15px", backgroundColor: "#4CAF50", color: "white" }}
      >
        Save
      </button>
      <button
        onClick={cancelEdit}
        style={{ marginLeft: "10px", padding: "8px 15px", backgroundColor: "#999", color: "white" }}
      >
        Cancel
      </button>
    </div>
  );
}

export default EditTodo;
