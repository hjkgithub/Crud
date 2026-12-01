
"use client";

import { useState } from "react";

export default function Home() {
  const [text, setText] = useState("");
  const [items, setItems] = useState([]);

  function saveText() {
    if (!text.trim()) return;

    setItems([...items, text.trim()]);
    setText("");
  }

  return (
    <main style={{ padding: "30px", maxWidth: "600px", margin: "auto" }}>
      <h1>My CRUD App</h1>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter something..."
        style={{ padding: "12px", width: "100%", boxSizing: "border-box" }}
      />

      <button onClick={saveText} style={{ padding: "12px", marginTop: "10px" }}>
        Save
      </button>

      <h3>Saved Data</h3>

      {items.map((item, index) => (
        <p key={index}>{item}</p>
      ))}
    </main>
  );
}
