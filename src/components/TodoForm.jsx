import { useState } from "react";
import { useTodos } from "../context/TodoContext";

export default function TodoForm() {
  const { addTodo } = useTodos();
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    addTodo(text.trim());
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3">
      <input
        className="bg-gray-800 p-2 rounded-xl"
        placeholder="Nova tarefa..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button className="bg-green-600 px-4 py-2 rounded-xl">
        Adicionar
      </button>
    </form>
  );
}
