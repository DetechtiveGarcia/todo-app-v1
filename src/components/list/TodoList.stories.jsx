import { TodoList } from "@/components/list";

const mockProps = {
  todos: [
    {
      name: "Rengör köket",
      items: [
        {
          name: "Lägg disken i diskmaskinen",
          items: [],
          hasItems() {
            return this.items.length > 0;
          },
        },
        {
          name: "Rengör airfryern",
          items: [
            {
              name: "Släng folien från lådorna",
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
      ],
      hasItems() {
        return this.items.length > 0;
      },
    },
    {
      name: "Städa badrummet",
      items: [
        {
          name: "Rengör spegeln",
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
  ],
};

function findPath(todos, name, familyTree = []) {

  for (const todo of todos) {
    console.log('Nedåt:' + todo.name)
    if (todo.name === name) {
      return [...familyTree, todo.name];
    }

    const result = findPath(todo.items, name, [...familyTree, todo.name])
    if (result) {
      console.log('Uppåt (true): ' + todo.name)
      return result
    }
    console.log('Uppåt (false): ' + todo.name)
  }
  return null;
}

console.log(findPath(mockProps.todos, "Släng folien från lådorna" ));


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
