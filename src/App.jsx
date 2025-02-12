import React from "react";
import styles from "./app.module.css";

const App = () => {
    const handleClick = (text) => {
        alert(text);
    }
    
    return (
        <>
            <button onClick={() => handleClick("Parâmetro da função")}>Clique aqui</button>
            <p>Texto</p>
        </>
    );
}

export default App;