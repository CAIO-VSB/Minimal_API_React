export async function putTodo(id: number, name: string, isComplete: boolean) {

    console.log("Valore recebido aqui no service", name, isComplete, id)

    const response = await fetch(`/todoitems/${id}`, {
        method: "PUT",
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
           name, 
           isComplete
        }),
    })

    return response

 
}

