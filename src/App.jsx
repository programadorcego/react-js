import React, { useState, useEffect } from "react";

const App = () => {
    const [names, setNames] = useState([]);

    useEffect(async () => {
        const fetchNames = await fetch(`http://localhost/api/`);
        const response = await fetchNames.json();
        setNames(response);
    }, []);

    return (
        <>
            {names.map(name => (<p key={name.id}>{name.name}</p>))}
        </>
    );
}

export default App;