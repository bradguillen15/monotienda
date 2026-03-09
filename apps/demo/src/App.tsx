import { Routes, Route } from "react-router-dom"
import { useCart } from "@tienda/core"
import { useState } from "react"
import {
  Layout,
  CartDrawer,
} from "@tienda/ui"
import { storeConfig } from "./store.config"
import { HomePage } from "@/pages/HomePage"
import { CatalogPage } from "@/pages/CatalogPage"

const navLinks = [
  { to: "/", label: "Inicio" },
  { to: "/tienda", label: "Tienda" },
  { to: "/ofertas", label: "Ofertas" },
]

export default function App() {
  const cart = useCart()
  const [cartOpen, setCartOpen] = useState(false)

  return (
    <>
      <Layout
        storeName={storeConfig.name}
        navLinks={navLinks}
        cartCount={cart.count}
        onCartClick={() => setCartOpen(true)}
        announcement={storeConfig.announcement ?? undefined}
        showAnnouncement={
          storeConfig.layout.showAnnouncements && Boolean(storeConfig.announcement)
        }
      >
        <Routes>
          <Route path="/" element={<HomePage cart={cart} />} />
          <Route path="/tienda" element={<CatalogPage cart={cart} />} />
          <Route
            path="/ofertas"
            element={<CatalogPage cart={cart} initialFilter="onSale" />}
          />
        </Routes>
      </Layout>

      {cartOpen && (
        <CartDrawer
          items={cart.items}
          total={cart.total}
          onClose={() => setCartOpen(false)}
          onUpdateQty={cart.updateQty}
          onRemove={cart.removeItem}
          paymentMessage={
            <>
              📱 Pago vía <strong>SINPE Móvil</strong> al{" "}
              <strong>{storeConfig.payments.sinpeNumber}</strong>
            </>
          }
        />
      )}
    </>
  )
}
