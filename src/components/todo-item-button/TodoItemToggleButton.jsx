export default function TodoItemToggleButton({ toggle, onClick }){

    if(toggle === undefined){
        console.error("TodoItemToggleButton.jsx: toggle prop missing")
        return;
    }

    if(typeof toggle !== 'boolean'){
        console.error("TodoItemToggleButton.jsx: toggle prop is not a boolean");
        return;
    }

    if(onClick === undefined){
        console.error("TodoItemToggleButton.jsx: onClick function missing");
        return;
    }

    if(typeof onClick !== 'function'){
        console.error("TodoItemToggleButton.jsx: onClick is not a fucntion");
        return;
    }
    return <button onClick={onClick}>Add</button>
}