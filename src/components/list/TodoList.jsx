import { TodoItem } from "@/components/todo-item";
// export default function TodoList({ mainTodoList, subTodoList }) {


//   if (Array.isArray(mainTodoList)) {
//     console.log("mainTodoList");
    
//     return (
//       <>
//         {mainTodoList.length > 0 && (
//           <ul>
//             {mainTodoList.map((todo) => (
//               <>
//                 <li key={todo}>
//                   <TodoItem {...{ todo }} />
//                 </li>
//               </>
//             ))}
//           </ul>
//         )}
//       </>
//     );
//   } else if (Array.isArray(subTodoList)) {
//     console.log("subTodoList");

//     return (
//       <>
//         {subTodoList.length > 0 && (
//           <ul>
//             {subTodoList.map((todo) => (
//               <>
//                 <li key={todo}>
//                   <TodoItem {...{ todo }} />
//                 </li>
//               </>
//             ))}
//           </ul>
//         )}
//       </>
//     );
//   }
// }


export default function TodoList({ todos }){
  if(todos === undefined){
    console.error("TodoList.jsx: todos prop missing");
    return null;
  }

  if(!Array.isArray(todos)){
    console.error("TodoList.jsx: todos is not an array");
    return null;
  }

  if(todos.length === 0){
    console.log("TodoList.jsx: todos has 0 items");
    return null;
  }


  // console.log(todos);
  

  return (
    <ul>
      {todos.map(todo => <li key={todo.name}><TodoItem todo={todo}/></li>)}
    </ul>
  )
}