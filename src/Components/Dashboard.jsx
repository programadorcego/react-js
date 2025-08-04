import React from "react";
import { Navigate } from "react-router-dom";
import { useContext } from "react";
import { UserContext } from "./UserContext";

const Dashboard = () => {
    let logado = true;
    const { username, email } = useContext(UserContext);

    return (
        <>
            {logado ? (<h1>Área Restrita</h1>) : <Navigate to="/login" />}
            <p>{username}</p>
            <p>E-mail: {email}</p>
        </>
    );
};

export default Dashboard;