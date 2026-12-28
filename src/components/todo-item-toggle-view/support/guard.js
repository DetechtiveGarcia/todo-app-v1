export function guard(toggle, todoList) {
  if (toggle === undefined) {
    console.error("ToggleViews.jsx: toggle prop missing");
    return false;
  }

  if (typeof toggle !== "boolean") {
    console.error("ToggleViews.jsx: toggle prop is not a boolean");
    return false;
  }

  if (todoList === undefined) {
    console.error("ToggleViews.jsx: todoList prop missing");
    return false;
  }

  if (!Array.isArray(todoList)) {
    console.error("ToggleViews.jsx: todoList prop is not an array");
    return false;
  }

  return true;
}
