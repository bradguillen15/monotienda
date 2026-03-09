import { useNavigate } from "react-router-dom"
import { ServiceSection } from "@tienda/ui"
import { DIGITRON_SERVICES } from "./ServicesPage"

const PREVIEW_SERVICES = DIGITRON_SERVICES.slice(0, 3)

export const HomePage = () => {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* ── Hero ──────────────────────────────────────────────── */}
      <section className="relative flex min-h-[80vh] items-center overflow-hidden bg-slate-900">
        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(#94a3b8 1px, transparent 1px), linear-gradient(90deg, #94a3b8 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        {/* Glow */}
        <div className="absolute left-1/3 top-1/3 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/10 blur-[120px]" />

        <div className="relative mx-auto w-full max-w-screen-xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-block text-[10px] font-mono uppercase tracking-[0.2em] text-blue-400">
              Centro de Servicio Técnico · Alajuela, CR
            </span>
            <h1 className="mt-5 font-sans text-[clamp(40px,6vw,72px)] font-light leading-[1.1] tracking-tight text-white">
              Reparamos tu
              <br />
              <span className="text-blue-400">equipo electrónico</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-slate-400">
              Diagnóstico gratuito, trabajo garantizado y precios transparentes.
              Más de 10 años de experiencia en Alajuela.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => navigate("/contacto")}
                className="min-h-[48px] rounded bg-blue-600 px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-500 border-0 cursor-pointer"
              >
                Solicitar diagnóstico
              </button>
              <button
                type="button"
                onClick={() => navigate("/servicios")}
                className="min-h-[48px] rounded border border-slate-600 bg-transparent px-8 py-3 text-sm font-medium text-slate-300 transition-colors hover:border-slate-400 hover:text-white cursor-pointer"
              >
                Ver servicios
              </button>
            </div>

            {/* Stats */}
            <div className="mt-16 grid grid-cols-3 gap-8 border-t border-slate-800 pt-10 sm:max-w-sm">
              <div>
                <span className="block font-mono text-2xl font-light text-white">10+</span>
                <span className="mt-1 block text-xs text-slate-500">años de experiencia</span>
              </div>
              <div>
                <span className="block font-mono text-2xl font-light text-white">500+</span>
                <span className="mt-1 block text-xs text-slate-500">equipos reparados</span>
              </div>
              <div>
                <span className="block font-mono text-2xl font-light text-white">100%</span>
                <span className="mt-1 block text-xs text-slate-500">garantizado</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Servicios destacados ───────────────────────────────── */}
      <ServiceSection
        services={PREVIEW_SERVICES}
        title="Servicios principales"
        subtitle="Reparamos laptops, celulares, impresoras, consolas y más."
        className="bg-slate-950 [&_h2]:text-slate-100 [&_p]:text-slate-400 [&_.border-stone-200]:border-slate-800 [&_.bg-white]:bg-slate-900 [&_.text-stone-400]:text-slate-500 [&_.text-stone-700]:text-slate-300 [&_.border-stone-100]:border-slate-800 [&_h3]:text-slate-100"
      />

      {/* ── Ver todos los servicios ────────────────────────────── */}
      <div className="border-t border-slate-800 py-6">
        <div className="mx-auto flex w-full max-w-screen-xl justify-center px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => navigate("/servicios")}
            className="text-xs font-mono uppercase tracking-widest text-blue-400 transition-colors hover:text-blue-300 border-0 bg-transparent cursor-pointer"
          >
            Ver todos los servicios →
          </button>
        </div>
      </div>

      {/* ── CTA Contacto ──────────────────────────────────────── */}
      <section className="border-t border-slate-800 bg-slate-900 py-20">
        <div className="mx-auto w-full max-w-screen-xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-xl text-center">
            <span className="text-[10px] font-mono uppercase tracking-widest text-blue-400">
              Diagnóstico gratuito
            </span>
            <h2 className="mt-4 font-sans text-3xl font-light text-white sm:text-4xl">
              ¿Tu equipo tiene problemas?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Envianos los detalles y te respondemos el mismo día. Sin costo por
              la evaluación inicial.
            </p>
            <button
              type="button"
              onClick={() => navigate("/contacto")}
              className="mt-8 min-h-[48px] rounded bg-blue-600 px-10 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-500 border-0 cursor-pointer"
            >
              Contactar ahora
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
