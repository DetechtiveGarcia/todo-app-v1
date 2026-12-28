import { guard } from "./guard";

export default function TodoItemToggleButton({ toggle, onClick }) {
  if (!guard(toggle, onClick)) return null;

  let isOpen = toggle

  return <button onClick={onClick}>{!isOpen ? "Add" : "Close"}</button>;
}


