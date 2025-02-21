import React, { useState } from "react";

const App = () => {
    const [lista, setLista] = useState([1]);

    const adicionar = () => {
setLista(l => [...l, l.length + 1]);
    }
    
    return (
        <>
            <button onClick={adicionar}>Adicionar</button>

            <ul>
                {lista.map((l, i) => (<li key={i}>{l}</li>))}
            </ul>
        </>
    );
}

export default App;