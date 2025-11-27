import { memo } from "react";
import { useTodos } from "../context/TodoContext";

function TodoItem({ todo }) {
  const { toggleTodo, removeTodo } = useTodos();
  return (
    <div className="flex justify-between items-center bg-gray-800 w-80 p-3 rounded-xl">
      <span
        onClick={() => toggleTodo(todo.id)}
        className={\`\${todo.completed ? "line-through text-gray-400" : ""} cursor-pointer\`}
      >
        {todo.text}
      </span>
      <button onClick={() => removeTodo(todo.id)} className="bg-red-600 px-2 py-1 rounded-xl">X</button>
    </div>
  );
}

export default memo(TodoItem);
