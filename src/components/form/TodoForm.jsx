//varför omrenderas App.jsx när jag slår in bokstäver i inputen?

export default function TodoForm({ onChange, action }) {
  if (onChange === undefined || typeof onChange !== "function") {
    console.error("TodoForm.jsx: onChange missing or not a function");
    return null;
  }

  if (action === undefined || typeof action !== "function") {
    console.error("TodoForm.jsx: action prop missing or not a function");
    return null;
  }

  return (
    <>
      <form action={action}>
        <label htmlFor="todo">Task: </label>
        <input
          id="todo"
          name="todo"
          type="text"
          onChange={onChange}
        />
        <button type="submit">Save</button>
      </form>
    </>
  );
}
