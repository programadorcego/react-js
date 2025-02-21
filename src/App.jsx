import React, { useState } from "react";

const App = () => {
    const [contador, setContador] = useState(0);

    const handleClick = () => {
        setContador(contador + 1);
    };
    
    return (
        <>
            <button onClick={handleClick}>Clique aqui</button>
            <p>{contador}</p>
        </>
    );
}

export default App;