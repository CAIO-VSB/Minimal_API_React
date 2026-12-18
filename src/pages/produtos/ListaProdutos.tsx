import type { TProdutos } from "../../types/TProdutos";

export function ListaProduto({ id, title, price }: TProdutos) {
    return (
        <ul>
            <li>{`id: ${id} - title: ${title} - price: ${price}`}</li>
        </ul>
    )
}