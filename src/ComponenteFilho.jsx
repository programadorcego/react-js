import React from "react";

const ComponenteFilho = ({text, children}) => {
    return (
        <p>{`${text} ${children}`}</p>
    );
}

export default ComponenteFilho