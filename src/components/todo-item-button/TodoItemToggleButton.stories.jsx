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

export const onClickNotAFunction = {
  args: {
    toggle: mockProps.toggle,
    onClick: { ...mockProps, onClick: {} }.onClick,
  },
};

export const onClickMissing = {
  args: {
    toggle: mockProps.toggle,
    onClick: undefined,
  },
};

export const toggleNotABoolean = {
  args: {
    toggle: { ...mockProps, toggle: "" }.toggle,
    onClick: mockProps.onClick,
  },
};

export const toggleMissing = {
  args: {
    toggle: undefined,
    onClick: mockProps.onClick,
  },
};
