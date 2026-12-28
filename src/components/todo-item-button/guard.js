export function guard(toggle, onClick) {
  if (toggle === undefined) {
    console.error("TodoItemToggleButton.jsx: toggle prop missing");
    return false;
  }

  if (typeof toggle !== "boolean") {
    console.error("TodoItemToggleButton.jsx: toggle prop is not a boolean");
    return false;
  }

  if (onClick === undefined) {
    console.error("TodoItemToggleButton.jsx: onClick function missing");
    return false;
  }

  if (typeof onClick !== "function") {
    console.error("TodoItemToggleButton.jsx: onClick is not a function");
    return false;
  }
  return true;
}