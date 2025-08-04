import React from "react";
import { Routes, Route, NavLink } from "react-router-dom";
import Home from "./Components/Home";
import About from "./Components/About";
import Contact from "./Components/Contact";
import Login from "./Components/Login";
import Dashboard from "./Components/Dashboard";
import Products from "./Components/Products";
import Services from "./Components/Services";
import { UserContext } from "./Components/UserContext";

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

                <UserContext.Provider value={{username: "Willian", email: "programadorcego@gmail.com"}}>
                    <Routes>
                        <Route index element={<Home />} />
                        {routes.map((route, i) => <Route key={i} path={route.path} element={route.element} caseSensitive={true} />)}
                        <Route path="login" element={<Login />} />
                        <Route path="dashboard" element={<Dashboard />} />
                        <Route path="products/:id?" element={<Products />} />
                        <Route path="services" element={<Services />}>
                            <Route path="service1" element={<h2>Serviço 1</h2>} />
                            <Route path="service2" element={<h2>Serviço 2</h2>} />
                            <Route path="service3" element={<h2>Serviço 3</h2>} />
                        </Route>
                        <Route path="*" element={<h1>Página não encontrada</h1>} />
                    </Routes>
                </UserContext.Provider>
            </>
        );
}

export default App;