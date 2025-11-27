import TodoItem from "./TodoItem";
import { useTodos } from "../context/TodoContext";

export default function TodoList() {
  const { filteredTodos } = useTodos();

  return (
    <div className="flex flex-col gap-3 mt-5">
      {filteredTodos.map((t) => (
        <TodoItem key={t.id} todo={t} />
      ))}
    </div>
  );
}
