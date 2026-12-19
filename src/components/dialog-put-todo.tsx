import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { toast, Toast } from "@/components/ui/toast"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useState } from "react"
import { putTodo } from "@/services/putTodoList"

export function DialogDemo() {

    const [ativo, setAtivo ] = useState(true)
    const [loading, setLoading] = useState(false)
    const [nome, setNome] = useState('')
    const [openModal, setModal] = useState(false)
    const [id, setId] = useState<number>()

    const handleName = (event: any) => setNome(event.target.value)

    const handleId = (event: any) => setId(event.target.value)

    const handleTodoList = async (event: React.FormEvent) => {

        console.log('Valores', id, nome, ativo)

        event.preventDefault()

        setLoading(true)

        try {

            if (!id) {
                alert("Id inválido")
                return
            }

            await putTodo(id, nome, ativo)

            toast.add({
                title: "Sucesso",
                timeout: 4000,
                type: "success",
                description: "TodoList editado com sucesso"
            })

            setModal(false)

            console.log("Valore sendo enviado", nome, ativo, id)

        } catch (e) {

          toast.add({
            title: "Erro ao adicionar todoList",
            timeout: 4000,
            type: "error"
          })

          setModal(false)

          console.log("Erro ao salvar todoList " + e)

        } finally {

          setLoading(false)
        }


    }

  return (
    <Dialog open={openModal} onOpenChange={setModal}>
      <form>
        <DialogTrigger render={<Button />}>
          Editar todoListC# PUT
        </DialogTrigger>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Editar todoList PUT</DialogTitle>
            <DialogDescription>
            Insira o ID e as informações que vc deseja alterar
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <Label htmlFor="name-1">ID do todo</Label>
              <Input type="number" onChange={handleId} id="name-1" required name="id" placeholder="Digite o id da todo que deseja alterar"/>
            </Field>
            <Field>
              <Label htmlFor="name-2">Name</Label>
              <Input onChange={handleName} id="name-2" required name="name" placeholder="Digite o nome da todoList"/>
            </Field>
            <Field className="flex flex-row gap-2"> 
                <Switch onCheckedChange={(checked) => setAtivo(checked)} required checked={ativo} /> Task ativa
            </Field>
          </FieldGroup>
          <DialogFooter>
            <DialogClose render={<Button variant="outline">Cancelar</Button>} />
            <Button onClick={handleTodoList} type="submit">
              {loading ? 'Enviando...' : 'Enviar'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  )
}
