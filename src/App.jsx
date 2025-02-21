import React from "react";
import ComponenteFilho from "./ComponenteFilho";

const App = () => {
    const funcao = (valor) => {
        alert(valor);
    };

    return (
        <>
            <ComponenteFilho funcao={funcao} />
        </>
    );
}

export default App;