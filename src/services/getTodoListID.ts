export type todoList = {
    id: number,
    name: string,
    isComplete: boolean
}

export async function getTodoId(id: number):Promise<todoList> {

    const response = await fetch(`/todoitems/${id}`, {
        method: "GET",
    })

    const dados = await response.json()

    if (!response.ok) {
        throw new Error(dados.message  || `Erro HTTP: ${response.status}` )
    }

    return dados
 
}

