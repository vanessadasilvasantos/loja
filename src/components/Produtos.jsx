import React from "react";
import { useNavigate } from "react-router-dom";

export default function Produtos({ title, description, image, valor, AdicionarCarrinho }) {
    const navigate = useNavigate();

    return (
        <div className="flex flex-col items-center gap-2">
            <h1>{title}</h1>
            <img src={image} alt={title} />
            <p>{description}</p>
            <p>R${valor}</p>
            <button onClick={AdicionarCarrinho} className="bg-blue-500 text-white px-4 py-2 rounded cursor-pointer hover:bg-blue-600">Adicionar ao carrinho</button>
            <button onClick={() => navigate('/carrinho')} className="cursor-pointer hover:text-blue-500"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor"><path d="M223.5-103.5Q200-127 200-160t23.5-56.5Q247-240 280-240t56.5 23.5Q360-193 360-160t-23.5 56.5Q313-80 280-80t-56.5-23.5Zm400 0Q600-127 600-160t23.5-56.5Q647-240 680-240t56.5 23.5Q760-193 760-160t-23.5 56.5Q713-80 680-80t-56.5-23.5ZM246-720l96 200h280l110-200H246Zm-38-80h590q23 0 35 20.5t1 41.5L692-482q-11 20-29.5 31T622-440H324l-44 80h480v80H280q-45 0-68-39.5t-2-78.5l54-98-144-304H40v-80h130l38 80Zm134 280h280-280Z"/></svg></button>
        </div>
    )
}