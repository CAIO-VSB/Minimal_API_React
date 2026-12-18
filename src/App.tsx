import { BuscarProdutosJSX } from "./pages/produtos/index"
import { Login } from "./pages/auth/index"
import { Layout } from "./layout/Layout"
import { CardDemo } from "@/pages/Main"
import { Outlet } from "react-router"
import { Toaster } from "@/components/ui/toast"

function App() {

  return (
    <div >
      <Layout>
        <Outlet />
        <Toaster />
      </Layout>
    </div>
  )
}

export default App
