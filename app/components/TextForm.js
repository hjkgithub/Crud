
"use client";

export default function TextForm({ text, setText, onSave }) {
  return (
    <div>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write something..."
        rows={4}
      />

      <button onClick={onSave}>Save</button>
    </div>
  );
}

