export async function addTodo(name: string, isComplete: boolean) {

    console.log("Valore recebido aqui no service", name, isComplete)

    const response = await fetch("/todoitems", {
        method: "POST",
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            name, 
            isComplete
        }),
    })

    const dados = await response.json()

    if (!response.ok) {
        throw new Error(dados.message  || `Erro HTTP: ${response.status}` )
    }

    return dados
 
}

