import { TodoList } from "@/components/list";
import { TodoForm } from "@/components/form";
import { guard } from "./support/guard";

export default function ToggleViews({ toggle, todoList, setTodo, saveTodo }) {
  if (!guard(toggle, todoList)) return null;

  return (
    <>
      {toggle &&
        (todoList.length > 0 ? (
          <>
            <TodoList todos={todoList} />
            <TodoForm onChange={() => {}} action={() => {}} />
          </>
        ) : (
          <TodoForm onChange={() => {}} action={() => {}} />
        ))}
    </>
  );
}
