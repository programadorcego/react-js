import React, { useState, useRef } from "react";

const App = () => {
const [tasks, setTasks] = useState([]);
const taskInput = useRef(null);

const addTask = () => {
    const newTask = taskInput.current.value.trim();
    if(newTask) setTasks([...tasks, newTask]);
    taskInput.current.value = "";
    taskInput.current.focus();
};

const removeTask = index => {
    const newTasks = [
        ...tasks.slice(0, index),
        ...tasks.slice(index + 1)
    ];
    setTasks(newTasks);
};
    return (
        <>
            <label htmlFor="task">Tarefa</label>
            <input type="text" id="task" ref={taskInput} />
            <button onClick={addTask}>Adicionar</button>

            <ul>
                {tasks.map((task, index) => (<li key={index}>{task} - <button onClick={() => removeTask(index)}>Remover</button></li>))}
            </ul>
        </>
    );
}

export default App;