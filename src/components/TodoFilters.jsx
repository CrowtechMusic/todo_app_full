import { useTodos } from "../context/TodoContext";

export default function TodoFilters() {
  const { setFilter } = useTodos();

  return (
    <div className="flex gap-3">
      <button onClick={() => setFilter("all")} className="bg-blue-600 px-3 py-1 rounded-xl">Todas</button>
      <button onClick={() => setFilter("completed")} className="bg-green-600 px-3 py-1 rounded-xl">Concluídas</button>
      <button onClick={() => setFilter("pending")} className="bg-yellow-600 px-3 py-1 rounded-xl">Pendentes</button>
    </div>
  );
}
