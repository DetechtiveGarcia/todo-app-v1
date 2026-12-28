import { useState } from "react";
import TodoList from "@/components/list";
import TodoForm from "@/components/form";
import { useTodos } from "@/hooks/useTodos";

/* 
      28-12/2026
Komponenten fungerar så istället för att ändra på koden för så att den passar namnet så ändrar jag på namnet så att den passar koden då det är enklare!

----------------------------------------------------------------------
Komponent beskrivning.

Denna komponent ta ansvar för:

- Visar en Todo

- Hanterar toggle av hasSubTodos state:et

- Kollar om todoList har indexes

- Visar todo-lista med en todo-form om todo-listan har indexes annars visar den bara en todo-form

- Kopplar hanteringen av Todos från useTodos till TodoForm


----------------------------------------------------------------------

Jag frågade perplexity vad skillnaden mellan Composition och Container är och denna komponent faller i bägge katergorierna. Så jag ska se om jag kan göra det ännu tydligare. 

Hmm, ska börjar med att gruppera saker. Vad är ett jobb? 

- Jag skulle nog säga att hasSubTodos togglen är ett jobb. 

*/

export default function TodoItem({ todo }) {
  const { setTodo, todoList, saveTodo } = useTodos();
  const [hasSubTodos, setHasSubTodos] = useState(false);

  return (
    <>
      {todo}
      <button
        onClick={() => {
          setHasSubTodos((prev) => !prev);
        }}
      >
        add sub-todos
      </button>
      {hasSubTodos &&
        (todoList.length > 0 ? (
          <>
            <TodoList subTodoList={todoList} />
            <TodoForm {...{ setTodo, saveTodo }} />
          </>
        ) : (
          <TodoForm {...{ setTodo, saveTodo }} />
        ))}
    </>
  );
}
