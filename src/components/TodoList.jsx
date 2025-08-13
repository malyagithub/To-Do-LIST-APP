import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import TaskItem from "./TaskItem";
import "./TodoList.css";

export default function TodoList({
  todos = [],
  addNewTask,   // handles adding in parent
  onDelete,     // handles delete in parent
  onUppercase,  // handles uppercase in parent
  onDone        // handles mark done in parent
}) {
  const [newTodo, setNewTodo] = useState("");

  const handleAdd = () => {
    if (!newTodo.trim()) return; // prevents empty tasks
    addNewTask(newTodo); // call parent function
    setNewTodo("");
  };

  return (
    <div className="todo-list-container">
      <h1 className="todo-title">📝 To Do List</h1>

      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="input-area"
      >
        <input
          placeholder="Add a task..."
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          className="todo-input"
        />
        <button onClick={handleAdd} className="add-btn">
          ✏
        </button>
      </motion.div>

      <ul className="task-list">
        <AnimatePresence>
          {todos.map((todo) => (
            <TaskItem
              key={todo.id}
              todo={todo}
              onDelete={() => onDelete(todo.id)}       // just calling props
              onUppercase={() => onUppercase(todo.id)} // just calling props
              onDone={() => onDone(todo.id)}           // just calling props
            />
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}



