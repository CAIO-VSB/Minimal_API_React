import { CardAddTodo } from "@/components/card-add-todo"
import { CardListTodo } from "@/components/card-list-todo"

export function CardDemo() {
  return (
    <div className="flex gap-5">
      <CardAddTodo />
      <CardListTodo />
    </div>
  )
}
