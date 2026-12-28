import { useTodos } from "@/hooks/useTodos";
import PageTitle from "@/components/typography/page-title";
import { TodoForm } from "@/components/form";
import { TodoList } from "@/components/list";
import "./App.css";

function App() {
  const { setTodo, todos, saveTodo } = useTodos();


  return (
    <>
      <PageTitle>Todo app</PageTitle>
      <TodoForm onChange={(e) => setTodo(prev => ({ ...prev, name: e.target.value }))} action={saveTodo} />
      <section>
        <TodoList todos={todos} />
      </section>
    </>
  );
}

export default App;
