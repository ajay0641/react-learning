import { useState } from "react";

function Todo() {
    const [todoInput, setTodoInput] = useState("");
    const [todoList, setTodoList] = useState([]);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (todoInput.trim() === "") return;

        const newTodo = {
            id: Date.now(),
            text: todoInput.trim()
        };

        setTodoList((prev) => [...prev, newTodo]);
        setTodoInput("");
    };

    const handleChange = (e) => {
        setTodoInput(e.target.value);
    };

    return (
        <div className="todo-app">
            <h1>Todo App</h1>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Add a new todo"
                    value={todoInput}
                    onChange={handleChange}
                />
                <button type="submit">Add</button>
            </form>

            <ul>
                {todoList.map((todo) => (
                    <li key={todo.id}>{todo.text}</li>
                ))}
            </ul>
        </div>
    );
}

export default Todo;
