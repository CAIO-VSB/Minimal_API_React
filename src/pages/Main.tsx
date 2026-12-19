import { CardAddTodo } from "@/components/card-add-todo"
import { CardListTodo } from "@/components/card-list-todo"
import { CardListTodoComplete } from "@/components/card-list-todoComplete"
import { CardListTodoID } from "@/components/card-list-todoID"
import { CardEditTodo } from "@/components/card-edit-todo"
import { CardPutTodo } from "@/components/card-put-todo"
import { CardDeleteTodoID } from "@/components/card-delete-todoList"

export function CardDemo() {
  return (
    <div className="grid grid-cols-3 gap-3">
      <CardAddTodo />
      <CardListTodo />
      <CardListTodoComplete />
      <CardListTodoID />
      <CardEditTodo />
      <CardPutTodo />
      <CardDeleteTodoID />
    </div>
  )
}
