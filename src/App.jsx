import React, { useState, useEffect } from "react";

const App = () => {
    const [count, setCount] = useState(0);
    const [double, setDouble] = useState(0);

    useEffect(() => {
        setDouble(count * 2);
    }, [count]);

    return (
        <>
            <p>Número: {count}</p>
            <p>Dobro: {double}</p>
            <button onClick={() => setCount(count + 1)}>Aumentar</button>
        </>
    );
}

export default App;