import React from "react";
import { useNavigate } from "react-router-dom";

const About = () => {
    const navigate = useNavigate();
    
    return (
        <>
            <h1>Sobre</h1>

            <button onClick={() => navigate("/contactw")}>Ir para contato</button>
        </>
    );
};

export default About;