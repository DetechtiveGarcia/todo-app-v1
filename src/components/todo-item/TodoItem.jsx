import { useState } from "react";
import TodoList from "@/components/list";
import TodoForm from "@/components/form";
import { useTodos } from "@/hooks/useTodos";

export default function TodoItem({ todo }) {
  const { setTodo, todoList, saveTodo } = useTodos();
  const [hasSubTodos, setHasSubTodos] = useState(false);


  return (
    <>
      {todo}
      <button onClick={() => {setHasSubTodos(prev => !prev)}}>add sub-todos</button>
      {hasSubTodos && (todoList.length > 0 ?  
      <>
        <TodoList subTodoList={todoList} />
        <TodoForm {...{ setTodo, saveTodo }} />
      </> : <TodoForm {...{ setTodo, saveTodo }} />)}
    </>
  );
}
