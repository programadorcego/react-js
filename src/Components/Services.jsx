import React from "react";
import { Routes, Route } from "react-router-dom";

const Services = () => {
    return (
        <>
            <h1>Serviços</h1>

            <Routes>
                <Route path="service1" element={<h2>Serviço 1</h2>} />
                <Route path="service2" element={<h2>Serviço 2</h2>} />
                <Route path="service3" element={<h2>Serviço 3</h2>} />
            </Routes>
        </>
    );
};

export default Services;