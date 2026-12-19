import { Button } from "@/components/ui/button"
import { CirclePlus } from "lucide-react"
import { DialogDemo } from "@/components/dialog-edit-todo"

import {
  Card,
} from "@/components/ui/card"
import { useState } from "react"

export function CardEditTodo() {
  
  const [openDialog, setOpenDialog] = useState(false); 

  function showDialgo() {
    setOpenDialog(true)
  }

  function closeDialog() {
    setOpenDialog(false)
  }

  return (
    <Card className="w-full max-w-sm flex justify-center items-center">
      <div>
        <DialogDemo  
        />  
      </div>
    </Card>
  )
}
