"use client"

import { BrowserRouter } from "react-router"
import AppRoutes from "./routes"
import { ToastContainer } from "react-toastify"

export default function App() {
  return (
    <BrowserRouter>
      <ToastContainer />
      <AppRoutes />
    </BrowserRouter>
  )
}

