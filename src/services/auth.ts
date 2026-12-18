export async function logar(username: string, password: string, expires: number) {

    console.log("Valore recebido aqui", username, password, expires)

    const response = await fetch("https://dummyjson.com/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            username,
            password,
            expires
        }),
        credentials: 'include'
    })

    const dados = await response.json()

    if (!response.ok) {
        throw new Error(dados.message  || `Erro HTTP: ${response.status}` )
    }

    return dados
 
}

