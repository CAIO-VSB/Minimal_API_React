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
import { getTodo } from "@/services/getTodoListComplete"
import { useState } from "react"
import type { todoList } from "@/services/getTodoListComplete"
import { toast, Toast } from "@/components/ui/toast"

export function CardListTodoComplete() {

  const [items, setItems] = useState<todoList []>()
  const [loading, setLoading] = useState(false)

  async function handleGetTodo() {

    try {

      const res = await getTodo()

      setItems(res)

      console.log(res)

    } catch (e) {
      toast.add({
        title: "Erro ao buscar todoList",
        timeout: 4000,
        type: "error"
      })
      console.log(e)
    } finally {

    }
  }

  return (
    <Card className="w-full max-w-sm flex justify-center items-center">
      <Button onClick={handleGetTodo} className={"w-75"}>
        {loading ? 'Buscando todoList' : 'Buscar todoListC# complete'}
      </Button>
      <div className="p-5">
        <ul>
          {items?.map((item) => {
            return <li key={item.id}>ID: {item.id} - Nome: {item.name} - Iscomplete: {item.isComplete ? 'Completada' : 'Não completada'}</li>
          })}
        </ul>
      </div>
    </Card>
  )
}
