import { useState } from "react";
import TodoList from "./TodoList";
import Controls from "./Controls";

export default function App() {
  const [todos, setTodos] = useState([]); // ⬅ Start with an empty list

  const addNewTask = (task) => {
    if (!task.trim()) return; // prevent empty tasks
    setTodos([
      ...todos,
      { id: Date.now(), task, isDone: false }
    ]);
  };

  const deleteTask = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const uppercaseTask = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, task: todo.task.toUpperCase() } : todo
      )
    );
  };

  const markDone = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, isDone: !todo.isDone } : todo
      )
    );
  };

  const deleteAll = () => setTodos([]);
  const uppercaseAll = () =>
    setTodos(todos.map((todo) => ({ ...todo, task: todo.task.toUpperCase() })));
  const markAllDone = () =>
    setTodos(todos.map((todo) => ({ ...todo, isDone: true })));

  return (
    <div>
      <TodoList
        todos={todos}
        addNewTask={addNewTask}
        onDelete={deleteTask}
        onUppercase={uppercaseTask}
        onDone={markDone}
      />
      <Controls
        onDeleteAll={deleteAll}
        onUppercaseAll={uppercaseAll}
        onDoneAll={markAllDone}
      />
    </div>
  );
}
