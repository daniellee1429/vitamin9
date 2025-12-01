import React, { useState } from "react";
import { useDispatch } from "react-redux";

function TaskForm() {
  const [text, setText] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    dispatch({
      type: "ADD_TASK",
      payload: { id: Date.now(), text },
    });

    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="mb-3">
      <input
        type="text"
        className="form-control mb-2"
        placeholder="Enter a task..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button className="btn btn-primary" type="submit">
        Add Task
      </button>
    </form>
  );
}

export default TaskForm;
