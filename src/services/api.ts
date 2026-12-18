import type { TProdutos } from "../types/TProdutos"

export async function buscarProdutos() {

    const response = await fetch("https://dummyjson.com/products?limit=10&select=title,price")

    if (!response.ok) {
        throw new Error(`Erro HTTP: ${response.status}` )
    }

    const dados = await response.json()

    console.log(dados.products)

    return dados.products
 
}

