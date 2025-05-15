import React from "react";
import { useParams, useSearchParams } from "react-router-dom";

const Products = () => {
    const {id} = useParams();
    const [searchParams] = useSearchParams();

    return (
        <>
            {id ? <h1>Produto {id}</h1> : <h1>Lista de Produtos</h1>}
            {searchParams.get("page") && (<h2>Página {searchParams.get("page")}</h2>)}
            {searchParams.get("categoria")}
        </>
    );
};

export default Products;