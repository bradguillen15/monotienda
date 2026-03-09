import { Routes, Route } from "react-router-dom"
import { Layout } from "@tienda/ui"
import { storeConfig } from "./store.config"
import { HomePage } from "@/pages/HomePage"
import { ServicesPage } from "@/pages/ServicesPage"
import { ContactPage } from "@/pages/ContactPage"

const navLinks = [
  { to: "/", label: "Inicio" },
  { to: "/servicios", label: "Servicios" },
  { to: "/contacto", label: "Contacto" },
]

export default function App() {
  return (
    <Layout
      storeName={storeConfig.name}
      navLinks={navLinks}
      cartCount={0}
      onCartClick={() => {}}
      announcement={storeConfig.announcement ?? undefined}
      showAnnouncement={
        storeConfig.layout.showAnnouncements && Boolean(storeConfig.announcement)
      }
    >
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/servicios" element={<ServicesPage />} />
        <Route path="/contacto" element={<ContactPage />} />
      </Routes>
    </Layout>
  )
}
