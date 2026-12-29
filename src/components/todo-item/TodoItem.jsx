import { useState } from "react";
import { TodoItemToggleButton } from "@/components/todo-item-button";
import { TodoForm } from "@/components/form";
import { ToggleViews } from "@/components/todo-item-toggle-view";
import { useTodos } from "@/hooks/useTodos";
import { TodoList } from "@/components/list";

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
OBS!! Den har jag nu brytit upp 


-----------------------------------------------

komponent beskrivning 2: 

- Visar en todo
- Hanterar HUR toggle state:et uppdateras och deligerar barnet NÄR den ska uppdateras.  
- Hanterar vyn av vad en todo item ska ytterligare visa baserad på  

*/

export default function TodoItem({ todo }) {
  const { setTodo, todos, saveTodo } = useTodos();
  const [toggle, setToggle] = useState(false);

  const hasChildren = todo.hasItems();
  // console.log(todo.callParent());
  
  

  function handleToggle() {
    setToggle((prev) => !prev);
    console.log(todo);
  }

  function handleSaveTodo(){
    saveTodo();
    handleToggle()
  }

  return (
    <>
    <div onClick={() => handleToggle()}>
      {todo.name}
    </div>
      {/* <TodoItemToggleButton toggle={toggle} onClick={handleToggle} /> */}
      {/* <ToggleViews toggle={toggle} saveTodo={handleSaveTodo} setTodo={setTodo} />  */}
      {toggle && <TodoForm onChange={(e) => setTodo(prev => ({ ...prev, name: e.target.value }))} action={handleSaveTodo} />}
      {hasChildren && <TodoList todos={todo.items} />}
    </>
  );
}
