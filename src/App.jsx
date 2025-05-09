import React from "react";
import { Routes, Route, NavLink } from "react-router-dom";
import Home from "./Components/Home";
import About from "./Components/About";
import Contact from "./Components/Contact";

const App = () => {
    const routes = [
        {
            path: "about",
            element: <About />,
        },

        {
            path: "contact",
            element: <Contact />,
        }
    ]
        ; return (
            <>
                <nav>
                    <NavLink to="/">Home</NavLink>
                    <NavLink to="/about">Sobre</NavLink>
                    <NavLink to="/contact">Contato</NavLink>
                </nav>

                <Routes>
                    <Route index element={<Home />} />
                    {routes.map((route, i) => <Route key={i} path={route.path} element={route.element} caseSensitive={true} />)}
                    <Route path="*" element={<h1>Página não encontrada</h1>} />
                </Routes>
            </>
        );
}

export default App;