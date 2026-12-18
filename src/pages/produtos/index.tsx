import { useState } from "react";
import { buscarProdutos } from "../../services/api";
import type { TProdutos } from "../../types/TProdutos";
import { ListaProduto } from "./ListaProdutos"

export function BuscarProdutosJSX() {

    const [produtos, setProdutos] = useState<TProdutos[]>([]);

    const [carregando, setCarregando] = useState(false);


    async function handleProdutos() {
       
        setCarregando(true);

        try {

            const resultado = await buscarProdutos()

            setProdutos(resultado);

            alert("Produtos buscados com sucesso")

            console.log(produtos)
            
        } catch (e) {

            console.log("Erro ao buscar ", e)

        } finally {
            setCarregando(false)
        }
        
        
    }

    return (
        <div>
            <button onClick={handleProdutos}>
                {carregando ? 'Buscando...' : 'Buscar'}
            </button>
            {produtos.map((p) => {
                return <ListaProduto id={p.id} title={p.title} price={p.price} />
            })}
        </div>
    )

}