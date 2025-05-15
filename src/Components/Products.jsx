import React from "react";
import { useParams } from "react-router-dom";

const Products = () => {
    const {id} = useParams();

    return (
        <>
            {id ? <h1>Produto {id}</h1> : <h1>Lista de Produtos</h1>}
        </>
    );
};

export default Products;