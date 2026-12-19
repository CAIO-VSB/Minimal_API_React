import { Button } from "@/components/ui/button"
import { 
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { deleteTodo } from "@/services/deleteTodoList"
import { useState } from "react"
import type { todoList } from "@/services/getTodoListID"
import { toast, Toast } from "@/components/ui/toast"

export function CardDeleteTodoID() {

  const [items, setItems] = useState<todoList>()
  const [loading, setLoading] = useState(false)
  const [id, setId] = useState<number>()

  const handleId = (event: any) => setId(event.target.value)

  console.log(id)

  async function handleGetTodoId() {
    
    setLoading(true)

    try {

        if (!id) {
        toast.add({
            title: "ID inválido ou vazio. Tente novamente",
            timeout: 4000,
            type: "error"
        })

        return
        }

        await deleteTodo(id)

        toast.add({
            title: "TodoList Deletada com sucesso",
            timeout: 4000,
            type: "success"
        })

    } catch (e) {

        toast.add({
          title: "erro ao buscar todo, verificque o id e tente novamente",
          timeout: 4000,
          type: "error"
        })

      console.log(e)

    } finally {
        setLoading(false)
    }
  }


  return (
    <Card className="w-full max-w-sm flex justify-center items-center">
      <Button onClick={handleGetTodoId} className={"w-75"}>
        {loading ? 'Deletando todoList' : 'Deletar todoListC# por id'}
      </Button>
       <Input onChange={handleId} className="w-75" id="input-demo-api-key" type="number" placeholder="digite o id" />
    </Card>
  )
}
