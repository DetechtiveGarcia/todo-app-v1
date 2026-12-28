import { TodoForm } from ".";
import { useEffect, useState } from "react";

const mockProps = {
  todos: [
    {
      todo: "Rengöra köket",
      items: [
        {
          task: "Lägg disken i diskmakinen",
          items: [],
        },
        {
          task: "Rengör airfryern",
          items: [],
        },
      ],
      hasItems() {
        console.log(this);
      },
    },
    {
      todo: "Städa badrummet",
      items: [],
      hasItems() {
        console.log(this);
      },
    },
  ],
};

export default {
  title: "Components/Form",
  component: TodoForm,
  parameters: { layout: "centered" },
};

export const Default = {
  render: () => {
    const [todos, setTodos] = useState(mockProps.todos);
    const [todo, setTodo] = useState({
      name: "",
      items: [],
      hasItems() {
        console.log(this);
      },
    });

    function handleUserInput(e) {
      setTodo(prev => ({ ...prev, name: e.target.value }));
    }

    function handleAction() {
      setTodos((prev) => [...prev, todo]);
    }

    useEffect(() => console.log(todos), [todos]);

    return <TodoForm onChange={handleUserInput} action={handleAction} />;
  },
};
