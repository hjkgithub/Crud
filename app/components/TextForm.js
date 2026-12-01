
"use client";

export default function TextForm({ text, setText, onSave }) {
  return (
    <div className="form-card">
      <h3>✍️ Write Something</h3>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Start writing here..."
        rows={4}
      />

      <button onClick={onSave}>+ Save Text</button>
    </div>
  );
}
