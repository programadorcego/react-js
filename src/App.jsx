import React, { useState, useEffect } from "react";

const App = () => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        setTimeout(() => setCount(old => old + 1), 5000);
    }, []);

    return (
        <>
            <p>{count}</p>
        </>
    );
}

export default App;