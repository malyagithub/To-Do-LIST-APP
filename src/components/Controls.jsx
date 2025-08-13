export default function Controls({ onDeleteAll, onUppercaseAll, onDoneAll }) {
  return (
    <div className="controls-container" style={{ marginTop: "1.5rem", display: "flex", gap: "1rem", justifyContent: "center" }}>
      <button
        onClick={onDeleteAll}
        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg shadow"
      >
        🗑 Delete All
      </button>
      <button
        onClick={onUppercaseAll}
        className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg shadow"
      >
        🔠 Uppercase All
      </button>
      <button
        onClick={onDoneAll}
        className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg shadow"
      >
        ✅ Mark All Done
      </button>
    </div>
  );
}
