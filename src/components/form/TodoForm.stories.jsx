import { TodoForm } from ".";
import { useEffect, useState } from "react";

export default {
  title: "Components/Form",
  component: TodoForm,
  parameters: { layout: "centered" },
};

export const Default = {
  render: () => {
    const [todos, setTodos] = useState([])
    const [userInput, setUserInput] = useState("");

    function handleUserInput(e){
        setUserInput(e.target.value)
    }

    function handleAction(){
        setTodos(prev => [...prev, userInput])
    }

    useEffect(() => console.log(todos), [todos])

    return <TodoForm onChange={handleUserInput} action={handleAction} />;
  },
};
