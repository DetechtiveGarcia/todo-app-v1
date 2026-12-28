export default function TodoItemToggleButton({ onClick }){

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