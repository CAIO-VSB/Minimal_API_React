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
import { getTodo } from "@/services/getTodoList"
import { useState } from "react"
import type {todoList} from "@/services/getTodoList"

export function CardListTodo() {

  const [items, setItems] = useState<todoList []>()
  const [loading, setLoading] = useState(false)

  async function handleGetTodo() {

    try {

      const res = await getTodo()

      setItems(res)

      console.log(res)

    } catch (e) {
      console.log(e)
    } finally {

    }
  }

  return (
    <Card className="w-full max-w-sm flex justify-center items-center">
      <Button onClick={handleGetTodo} className={"w-50"}>
        {loading ? 'Buscando todoList' : 'Buscar todoListC#'}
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
