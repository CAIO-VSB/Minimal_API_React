import { createRoot } from 'react-dom/client'
import { StrictMode } from "react"
import './index.css'
import App from './App.tsx'
import { BrowserRouter, Route, Routes, createBrowserRouter, RouterProvider } from "react-router";
import { CardDemo} from "@/pages/Main.tsx"
import { EmptyAvatar } from "@/pages/Geral.tsx"

const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      {
        path: "geral",
        Component: EmptyAvatar
      },
      {
        path: "resumo",
        Component: CardDemo
      }
    ]
  }
])

createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>
)
