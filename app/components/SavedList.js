
"use client";

export default function SavedList({ items, onDelete }) {
  return (
    <div>
      <h3>Saved Data ({items.length})</h3>

      {items.map((item, index) => (
        <div key={index}>
          <p>{item}</p>

          <button onClick={() => onDelete(index)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

