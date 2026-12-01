
"use client";

export default function SavedList({ items, onDelete }) {
  return (
    <div>
      <h3>📁 Saved Data ({items.length})</h3>

      {items.map((item, index) => (
        <div className="saved-card" key={index}>
          <p>{item}</p>

          <button
            className="delete-btn"
            onClick={() => onDelete(index)}
          >
            Delete
          </button>
        </div>
      ))}

      {items.length === 0 && (
        <p className="subtitle">No saved data yet.</p>
      )}
    </div>
  );
}
