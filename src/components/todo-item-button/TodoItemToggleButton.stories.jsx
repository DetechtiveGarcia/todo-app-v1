import { useState } from "react";
import { TodoItemToggleButton } from ".";

const mockProps = { toggle: false, onClick: () => {} };

export default {
  title: "Components/Todo Item Toggle Button",
  component: TodoItemToggleButton,
  parameters: { layout: "centered" },
};

export const Default = {
  render: () => {
    const [toggle, setToggle] = useState(false);

    function handleToggle() {
      setToggle((prev) => !prev);
    }

    return <TodoItemToggleButton toggle={toggle} onClick={handleToggle} />;
  },
};

export const OnClickNotAFunction = {
  args: {
    toggle: mockProps.toggle,
    onClick: { ...mockProps, onClick: {} }.onClick,
  },
};

export const OnClickMissing = {
  args: {
    toggle: mockProps.toggle,
    onClick: undefined,
  },
};

export const ToggleNotABoolean = {
  args: {
    toggle: { ...mockProps, toggle: "" }.toggle,
    onClick: mockProps.onClick,
  },
};

export const ToggleMissing = {
  args: {
    toggle: undefined,
    onClick: mockProps.onClick,
  },
};
