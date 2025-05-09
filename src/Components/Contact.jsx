import React from "react";
import { Link } from "react-router-dom";

const Contact = () => {
    return (
        <>
            <h1>Contato</h1>

            <Link to="/about">Ir para Sobre</Link>
            <a href="/about">Ir para Sobre</a>
        </>
    );
};

export default Contact;