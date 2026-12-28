import { TodoItem } from ".";
import { TodoList } from "@/components/list";
import { useState } from "react";

export default {
  title: "Components/Todo Item",
  component: TodoItem,
  parameters: { layout: "centered" },
};

const mockProps = {
  todos: [
    {
      name: "Rengöra köket",
      items: [
        {
          name: "Lägg disken i diskmakinen",
          items: [],
          hasItems() {
            return this.items.length > 0;
          },
        },
        {
          name: "Rengör airfryern",
          items: [],
          hasItems() {
            return this.items.length > 0;
          },
        },
      ],
      hasItems() {
        return this.items.length > 0;
      },
    },
    {
      name: "Städa badrummet",
      items: [],
      hasItems() {
        return this.items.length > 0;
      },
    },
  ],
};

export const Default = {
  render: () => {
    const [todos, setTodos] = useState(mockProps.todos);

    return (
      <ul>
        {todos.map((todo) => (
          <li key={todo.name}>
            <TodoItem todo={todo} />
          </li>
        ))}
      </ul>
    );
  },
};

export const WithTodoList = {
  render: () => {
    const [todos, setTodos] = useState(mockProps.todos);
    return <TodoList todos={todos} />;
  },
};
