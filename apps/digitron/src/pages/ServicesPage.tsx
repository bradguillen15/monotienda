import { ServiceSection } from "@tienda/ui"
import type { ServiceItem } from "@tienda/ui"

export const DIGITRON_SERVICES: ServiceItem[] = [
  {
    id: "laptops",
    icon: "💻",
    title: "Laptops y Computadoras",
    description:
      "Diagnóstico, limpieza interna, cambio de pantalla, teclado, batería, disco duro y reparaciones de placa madre.",
    priceRange: "₡15,000 – ₡80,000",
    turnaround: "1–5 días hábiles",
  },
  {
    id: "celulares",
    icon: "📱",
    title: "Celulares y Tabletas",
    description:
      "Reemplazo de pantallas, baterías, conectores de carga y reparaciones de software en toda marca y modelo.",
    priceRange: "₡10,000 – ₡50,000",
    turnaround: "1–3 días hábiles",
  },
  {
    id: "impresoras",
    icon: "🖨️",
    title: "Impresoras",
    description:
      "Mantenimiento preventivo y correctivo, limpieza de cabezales, recarga de tóner y reparación de mecanismos.",
    priceRange: "₡8,000 – ₡35,000",
    turnaround: "2–4 días hábiles",
  },
  {
    id: "consolas",
    icon: "🎮",
    title: "Consolas y Periféricos",
    description:
      "Reparación de PlayStation, Xbox, Nintendo Switch, joysticks, mandos y otros periféricos de entretenimiento.",
    priceRange: "₡12,000 – ₡45,000",
    turnaround: "2–5 días hábiles",
  },
  {
    id: "diagnostico",
    icon: "⚙️",
    title: "Diagnóstico Gratuito",
    description:
      "Evaluamos tu equipo sin costo. Te brindamos un presupuesto claro antes de iniciar cualquier reparación.",
    priceRange: "Gratis",
    turnaround: "Mismo día",
  },
  {
    id: "software",
    icon: "🔧",
    title: "Software y Recuperación",
    description:
      "Instalación de sistemas operativos, controladores, antivirus y recuperación de datos de discos dañados.",
    priceRange: "₡8,000 – ₡25,000",
    turnaround: "1–2 días hábiles",
  },
]

export const ServicesPage = () => (
  <div className="min-h-screen">
    {/* Hero de sección */}
    <div className="border-b border-slate-800 bg-slate-900 py-16">
      <div className="mx-auto w-full max-w-screen-xl px-4 sm:px-6 lg:px-8">
        <span className="text-[10px] font-mono uppercase tracking-widest text-blue-400">
          Centro de Servicio
        </span>
        <h1 className="mt-3 font-sans text-4xl font-light text-slate-100 sm:text-5xl">
          Servicios de Reparación
        </h1>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-400">
          Más de 10 años reparando equipos electrónicos en Alajuela. Trabajo
          garantizado y precios transparentes.
        </p>
      </div>
    </div>

    <ServiceSection
      services={DIGITRON_SERVICES}
      title="¿Qué reparamos?"
      subtitle="Trabajamos con todo tipo de equipo electrónico. Si no ves tu equipo en la lista, consultanos."
      className="bg-slate-950 text-slate-100 [&_h2]:text-slate-100 [&_h3]:text-slate-100 [&_p]:text-slate-400 [&_.border-stone-200]:border-slate-800 [&_.bg-white]:bg-slate-900 [&_.text-stone-400]:text-slate-500 [&_.text-stone-700]:text-slate-300 [&_.border-stone-100]:border-slate-800"
    />
  </div>
)
