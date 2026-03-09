import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { BrowserRouter } from "react-router-dom"
import { applyStoreTheme } from "@tienda/core"
import { storeConfig } from "./store.config"
import App from "./App"
import "./index.css"

applyStoreTheme(storeConfig.theme)

const queryClient = new QueryClient()

const root = document.getElementById("root")!
createRoot(root).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>
)
