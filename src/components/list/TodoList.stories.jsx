import { TodoList } from "@/components/list";
import { useEffect, useState } from "react";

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

export default {
  title: "Components/Todo List",
  component: TodoList,
  parameters: { layout: "centered" },
};

export const Default = {
  render: () => {
    return <TodoList todos={mockProps.todos} />;
  },
};


export const todosMissing = {
  args: {
    todos: { ...mockProps, todos: undefined }.todos,
  },
};

export const NotArray = {
  args: {
    todos: { ...mockProps, todos: "" }.todos,
  },
};

export const ListWith0Items = {
  args: {
    todos: [],
  },
};
