export async function deleteTodo(id: number) {

    console.log("Valore recebido aqui no service", id)

    const response = await fetch(`/todoitems/${id}`, {
        method: "DELETE",
    })

    return response

}

