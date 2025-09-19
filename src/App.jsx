import React, { useState } from "react";
import "./App.css";

function App() {
  const [boxes, setBoxes] = useState([
    { id: 1, title: "", tasks: [] },
    { id: 2, title: "", tasks: [] },
    { id: 3, title: "", tasks: [] },
  ]);

  const addBox = () => {
    setBoxes([...boxes, { id: Date.now(), title: "", tasks: [] }]);
  };

  const updateTitle = (id, newTitle) => {
    setBoxes(
      boxes.map((box) =>
        box.id === id ? { ...box, title: newTitle } : box
      )
    );
  };

  const addTask = (id, taskText) => {
    setBoxes(
      boxes.map((box) =>
        box.id === id
          ? { ...box, tasks: [...box.tasks, { text: taskText, done: false }] }
          : box
      )
    );
  };

  const toggleTask = (boxId, taskIndex) => {
    setBoxes(
      boxes.map((box) =>
        box.id === boxId
          ? {
              ...box,
              tasks: box.tasks.map((task, i) =>
                i === taskIndex ? { ...task, done: !task.done } : task
              ),
            }
          : box
      )
    );
  };

  const deleteTask = (boxId, taskIndex) => {
    setBoxes(
      boxes.map((box) =>
        box.id === boxId
          ? {
              ...box,
              tasks: box.tasks.filter((_, i) => i !== taskIndex),
            }
          : box
      )
    );
  };

  const deleteBox = (id) => {
    setBoxes(boxes.filter((box) => box.id !== id));
  };

  return (
    <div className="app">
      <h1 className="main-title">📒 Not Defteri</h1>
      <div className="grid">
        {boxes.map((box) => (
          <div key={box.id} className="note-box">
            <input
              className="title-input"
              type="text"
              placeholder="Başlık ekle..."
              value={box.title}
              onChange={(e) => updateTitle(box.id, e.target.value)}
            />
            <ul className="task-list">
              {box.tasks.map((task, i) => (
                <li
                  key={i}
                  className={`task ${task.done ? "done" : ""}`}
                  onClick={() => toggleTask(box.id, i)}
                >
                  <input
                    type="checkbox"
                    checked={task.done}
                    onChange={() => toggleTask(box.id, i)}
                  />
                  <span>{task.text}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteTask(box.id, i);
                    }}
                  >
                    ❌
                  </button>
                </li>
              ))}
            </ul>
            <TaskInput onAdd={(text) => addTask(box.id, text)} />
            <button
              onClick={() => deleteBox(box.id)}
              style={{
                marginTop: "10px",
                background: "#ffb3c6",
                border: "none",
                padding: "4px 7px",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              Kutuyu Sil
            </button>
          </div>
        ))}
        <div className="note-box add-box" onClick={addBox}>
          <span className="plus">➕ Yeni Kutucuk</span>
        </div>
      </div>
    </div>
  );
}

function TaskInput({ onAdd }) {
  const [value, setValue] = useState("");

  const handleAdd = () => {
    if (value.trim()) {
      onAdd(value);
      setValue("");
    }
  };

  return (
    <div className="task-input">
      <input
        type="text"
        placeholder="Görev ekle..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button onClick={handleAdd}>Ekle</button>
    </div>
  );
}

export default App;
