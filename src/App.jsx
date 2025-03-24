import React, { useRef } from "react";

const App = () => {
    const inputRef = useRef();

    return (
        <>
            <input type="text" ref={inputRef} />
            <button onClick={() => inputRef.current.focus()}>Focar</button>
        </>
    );
}

export default App;