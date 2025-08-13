import { motion } from "framer-motion";

export default function TaskItem({ todo, onDelete, onUppercase, onDone }) {
  return (
    <motion.li
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 50 }}
      transition={{ duration: 0.4 }}
      className="task-item"
    >
      <span
        className={`task-text ${todo.isDone ? "done" : ""}`}
      >
        {todo.task}
      </span>

      <div className="task-buttons">
        <button onClick={onDelete} className="btn delete-btn">🗑</button>
        <button onClick={onUppercase} className="btn uppercase-btn">🔠</button>
        <button onClick={onDone} className="btn done-btn">✅</button>
      </div>
    </motion.li>
  );
}

