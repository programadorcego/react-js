import React from "react";
import { Navigate } from "react-router-dom";

const Dashboard = () => {
    let logado = false;

    return (
        <>
            {logado ? (<h1>Área Restrita</h1>) : <Navigate to="/login" />}
        </>
    );
};

export default Dashboard;