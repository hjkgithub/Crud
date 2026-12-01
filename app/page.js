
"use client";

import { useState, useEffect } from "react";
import TextForm from "./components/TextForm";
import SavedList from "./components/SavedList";

export default function Home() {
  const [text, setText] = useState("");
  const [items, setItems] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const data = localStorage.getItem("crud_items");

    if (data) setItems(JSON.parse(data));

    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) {
      localStorage.setItem(
        "crud_items",
        JSON.stringify(items)
      );
    }
  }, [items, loaded]);

  function saveText() {
    if (!text.trim()) return;

    setItems([...items, text.trim()]);
    setText("");
  }

  function deleteText(index) {
    setItems(items.filter((_, i) => i !== index));
  }

  
return (
  <main>
    <h1>My CRUD App ✨</h1>
    <p className="subtitle">
      Your simple space to write and save your thoughts.
    </p>

    <TextForm
      text={text}
      setText={setText}
      onSave={saveText}
    />

    <SavedList
      items={items}
      onDelete={deleteText}
    />
  </main>
);
  
}
