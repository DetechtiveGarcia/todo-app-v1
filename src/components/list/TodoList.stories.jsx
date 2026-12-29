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

let parentAccumulator = []


function lookDeeper(list, todoName) {

  
  for (const todo of list) {
    // console.log(Object.entries(todo));
    // for (const [key, value] of Object.entries(todo)){
    //   console.log(`${key}: ${value}`);
      
    // }
    parentAccumulator.push(todo.name)
    // console.log(todo.name);
    
    if (todo.name === todoName) {
      // console.log(todo.name);
      break;
    } else {
      lookDeeper(todo.items, todoName);
    }
    console.log(parentAccumulator);
    
  }

  // for (const property in list) {
  //   console.log(list[property]);

  //   if (list[property].name === todoName) {
  //     console.log(list[property].name);
  //     break;
  //   } else {
  //     console.log(list[property].name);
  //   }
  // }
}

lookDeeper(mockProps.todos, "Släng folien från lådorna");

function searchDeeperUntilFind(todos, myName, outputArray) {
  if (myNameExistInCurrentTodoList(todos, myName)) {
    const item = todos.find((todo) => todo.name === myName);
    addToFamilyTree(item, outputArray);
  } else {
    todos.forEach((todo) => {
      for (let index = 0; index < todo.items.length; index++) {
        const parent = todo.name;
        const element = { todo: parent, items: todo.items };

        let existOrNot;

        if (!!itemAlreadyExist(parent, outputArray)) {
          existOrNot = "hittas i listan";
        } else {
          existOrNot = "hittas INTE i listan ännu";
        }

        addToFamilyTree(element, outputArray);

        const logMessage = `Förälder *${todo.name}* ${existOrNot} under '${todo.items[index].name}'s iteration`;
        // console.log(logMessage);
      }
    });
  }

  console.log(outputArray);
  //return outputArray;
}

let familyTree = [];

// searchDeeperUntilFind(mockProps.todos, "Rengör airfryern", familyTree);

function myNameExistInCurrentTodoList(list, myName) {
  return list.some((element) => element.name === myName);
}

function useState(obj) {
  let initialState = obj;

  const isFunction = (value) => typeof value === "function";

  const reducer = (fn) => {
    let newState;
    if (isFunction(fn)) {
      newState = fn(initialState);
    } else {
      newState = fn;
    }
    Object.assign(initialState, newState);
  };
  return [initialState, reducer];
}

function addToFamilyTree(item, outputArray) {
  const [state, handler] = useState(outputArray);

  handler((prev) => [...prev, item]);

  return state;
}

//Här borde jag ha console.log:at item och obj.todo för jag råkade jämföra undefined med undefined
//undefined === undefined
function itemAlreadyExist(item, outputArray) {
  return outputArray.some((obj) => {
    return obj.todo === item;
  });
}

function log(label, value) {
  console.log(`${label}: `, value);
}

// let parentTree = []

// function flattened(list, outputArray){

//   list.forEach(element => {
//     if(element.hasItems()){
//       flattened(element.items, outputArray)
//     } else{
//       [...outputArray, element]
//     }
//   })

//   console.log(outputArray);
// }

// flattened(mockProps.todos, parentTree)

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
