import React, { useState } from "react";

function TodoItem({ task }) {
    return <li>{task}</li>;
}

function TodoList() {
    const [task, setTask] = useState("");
    const [list, setList] = useState([]);

    const addTask = () => {
        if (task.trim() !== "") {
            setList([...list, task]);
            setTask("");
        }
    };

    return (
        <div>
            <input
                type="text"
                value={task}
                onChange={(e) => setTask(e.target.value)}
                placeholder="Nhập công việc"
            />
            <button onClick={addTask}>Thêm</button>
            <ul>
                {list.map((t, index) => (
                    <TodoItem key={index} task={t} />
                ))}
            </ul>
        </div>
    );
}

export default TodoList;