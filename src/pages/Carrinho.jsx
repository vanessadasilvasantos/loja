import React, { useState } from "react";
import ProdutosCarrinho from "../components/ProdutosCarrinho.jsx";
import carrinho from "../data/Carrinho.js";

export default function Carrinho() {
    const [carrinhoState, setCarrinhoState] = useState([...carrinho])

    return (
        <div>
            <h1>Carrinho</h1>
            {carrinhoState.length > 0 ? carrinhoState.map((produto) => {
                return <div><ProdutosCarrinho key={produto.id} title={produto.nome} description={produto.descricao} image={produto.imagem} valor={produto.valor} quantidade={produto.quantidade} /><button onClick={ () => { setCarrinhoState(carrinhoState.filter((item) => item.id !== produto.id))} } className="cursor-pointer text-red-500 hover:text-red-700"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor"><path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"/></svg></button></div>
            }) : <p>Carrinho vazio</p>}
            <div>
                <p>Total: R${carrinhoState.reduce((total, item) => total + item.valor * item.quantidade, 0)}</p>
            </div>
        </div>
    )
}