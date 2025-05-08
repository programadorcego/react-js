import React from "react";
import { Routes, Route } from "react-router-dom";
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
;    return (
            <Routes>
                <Route index element={<Home />} />
                {routes.map((route, i) => <Route key={i} path={route.path} element={route.element} caseSensitive={true} />)}
                <Route path="*" element={<h1>Página não encontrada</h1>} />
            </Routes>
    );
}

export default App;