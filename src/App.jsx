import React, { useState, useEffect } from "react";
import "./app.css";
import "./app.css";

const App = () => {
    const [fontSize, setFontSize] = useState(16);

    const setRootFontSize = () => {
        document.querySelector(':root').style.fontSize = `${fontSize}px`;
    };

    useEffect(() => {
        setRootFontSize();
    }, [fontSize]);

    return (
        <>
            <button onClick={() => setFontSize(prev => (prev < 32) ? prev + 2 : prev)}>Aumentar Fonte</button>
            <button onClick={() => setFontSize(prev => (prev > 10) ? prev - 2 : prev)}>Diminuir Fonte</button>

            <h1>Título</h1>
            <p>Texto</p>
            <p>{fontSize}</p>
        </>
    );
}

export default App;