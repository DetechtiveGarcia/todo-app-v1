export function guard(toggle) {
  if (toggle === undefined) {
    console.error("ToggleViews.jsx: toggle prop missing");
    return false;
  }

  if (typeof toggle !== "boolean") {
    console.error("ToggleViews.jsx: toggle prop is not a boolean");
    return false;
  }
  
  return true;
}
