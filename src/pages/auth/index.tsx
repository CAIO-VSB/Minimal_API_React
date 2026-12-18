import { useState } from "react";
import { logar } from "../../services/auth";
import type { TProdutos } from "../../types/TProdutos";

export function Login() {

    const [produtos, setProdutos] = useState<TProdutos[]>([]);

    const [carregando, setCarregando] = useState(false);

    const [nome, setNome] = useState('');

    const [ senha, setSenha] = useState('');

    const handleName = (event) => setNome(event.target.value)

    const handleSenha = (event) => setSenha(event.target.value)


    async function handleLogin() {
       
        setCarregando(true);

        try {

            const resultado = await logar(nome, senha, 30)

            console.log("consegui mandar os valores? ", nome, senha)

            console.log("Resultado do envio", resultado)
            
        } catch (e) {

            console.log("Erro ao buscar ", e)

        } finally {
            
            setCarregando(false)
        }
        
        
    }

    return (
        <div style={{display: "flex", flexDirection: "column", gap: "5px"}}>
            <label htmlFor="name">Nome</label>
            <input onChange={handleName} value={nome} placeholder="Digite seu nome" name="name" type="text" aria-label="teste"></input>
            <label htmlFor="senha">Senha</label>
            <input onChange={handleSenha} value={senha} name="senha" placeholder="Digite sua senha" type="text" ></input>
            <button onClick={handleLogin}>
                {carregando ? 'Autenticando' : 'Logar'}
            </button>
        </div>
    )

}