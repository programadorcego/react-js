import React from "react";

const ComponenteFilho = ({funcao}) => {
    const handleClick = () => {
        funcao("valor passado pelo compomente filho");
    }


    return (
        <>
<button onClick={handleClick}>Clique aqui</button>
        </>
    );
}

export default ComponenteFilho