import React, { useState, useEffect } from "react";
import "./app.css";

const App = () => {
    const [dark, setDark] = useState(false);

    useEffect(() => {
        if (dark) {
            document.body.classList.add('dark');
        } else {
            document.body.classList.remove('dark');
        }
    }, [dark]);

    return (
        <>
        <p>Texto</p>
        <button onClick={() => setDark(!dark)}>Alternar Tema</button>
        </>
    );
}

export default App;