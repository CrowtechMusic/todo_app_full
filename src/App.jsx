import { TodoProvider } from "./context/TodoContext";
import TodoForm from "./components/TodoForm";
import TodoFilters from "./components/TodoFilters";
import TodoList from "./components/TodoList";

export default function App() {
  return (
    <TodoProvider>
      <div className="min-h-screen p-10 bg-gray-900 text-white flex flex-col items-center gap-6">
        <h1 className="text-3xl font-bold">Todo List Avançada</h1>
        <TodoForm />
        <TodoFilters />
        <TodoList />
      </div>
    </TodoProvider>
  );
}
