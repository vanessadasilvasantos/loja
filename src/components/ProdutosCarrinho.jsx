import React from "react";

export default function ProdutosCarrinho({ title, description, image, valor, quantidade }) {

    return (
        <div>
            <h1>{title}</h1>
            <img src={image} alt={title} />
            <p>{description}</p>
            <p>R${valor}</p>
            <p>Quantidade: {quantidade}</p>
        </div>
    )
}