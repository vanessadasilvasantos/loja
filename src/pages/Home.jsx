import React from 'react'
import Produtos from '../components/Produtos.jsx'
import produtos from '../data/Produtos.js'
import carrinho from '../data/Carrinho.js'

function Home() {
  const AdicionarCarrinho = (produto) => {
    let produtoExiste = false;
    
    carrinho.forEach((item) => {
      if ( item.id === produto.id ){
        item.quantidade += 1
        produtoExiste = true;
      }
    })
    
    const produtoAdicionado = {
      ...produto,
      quantidade: 1
    }

    if(!produtoExiste) {
      carrinho.push(produtoAdicionado);
    }
    
    console.log(carrinho)
  }

  return (
    <div className='items-center flex justify-center h-[100vh] gap-4'>
    {produtos.map((produto) => {
      return <Produtos key={produto.id} valor={produto.valor} title={produto.nome} description={produto.descricao} image={produto.imagem} AdicionarCarrinho={() => AdicionarCarrinho(produto)} />
    })}
    </div>
  )
}

export default Home
