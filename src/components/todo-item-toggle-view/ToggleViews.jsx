import { TodoForm } from "@/components/form";
import { guard } from "./support/guard";

export default function ToggleViews({ toggle, setTodo, saveTodo }) {
  if (!guard(toggle)) return null;

  return <>{toggle && <TodoForm onChange={setTodo} action={saveTodo} />}</>;
}
