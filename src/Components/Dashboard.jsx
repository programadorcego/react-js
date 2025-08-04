import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "./UserContext";

const Dashboard = () => {
    let logado = true;
    const { username, email } = useAuth();

    return (
        <>
            {logado ? (<h1>Área Restrita</h1>) : <Navigate to="/login" />}
            <p>{username}</p>
            <p>E-mail: {email}</p>
        </>
    );
};

export default Dashboard;