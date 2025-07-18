import React from "react";
import { Outlet } from "react-router-dom";

const Services = () => {
    return (
        <>
            <h1>Serviços</h1>

            <Outlet />
        </>
    );
};

export default Services;