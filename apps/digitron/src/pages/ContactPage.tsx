import { ContactSection } from "@tienda/ui"
import type { RepairRequest } from "@tienda/ui"

const handleRepairRequest = (data: RepairRequest) => {
  // En producción: enviar a Firebase, email, WhatsApp API, etc.
  console.log("Solicitud de reparación:", data)
}

export const ContactPage = () => (
  <div className="min-h-screen bg-slate-950">
    {/* Hero de sección */}
    <div className="border-b border-slate-800 bg-slate-900 py-16">
      <div className="mx-auto w-full max-w-screen-xl px-4 sm:px-6 lg:px-8">
        <span className="text-[10px] font-mono uppercase tracking-widest text-blue-400">
          Contacto
        </span>
        <h1 className="mt-3 font-sans text-4xl font-light text-slate-100 sm:text-5xl">
          Hablemos
        </h1>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-400">
          Envianos los detalles del equipo y te respondemos a la brevedad. El
          diagnóstico es sin costo.
        </p>
      </div>
    </div>

    <ContactSection
      onSubmit={handleRepairRequest}
      contactInfo={{
        phone: "8888-8888",
        whatsapp: "8888-8888",
        email: "info@digitroncr.com",
        address: "Alajuela, Costa Rica",
        hours: "Lun–Vie 8am–6pm · Sáb 8am–2pm",
      }}
      className="[&_h2]:text-slate-100 [&_p]:text-slate-400 [&_label]:text-slate-500 [&_input]:text-slate-100 [&_input]:border-slate-700 [&_input:focus]:border-blue-400 [&_textarea]:text-slate-100 [&_textarea]:border-slate-700 [&_textarea:focus]:border-blue-400 [&_input::placeholder]:text-slate-600 [&_textarea::placeholder]:text-slate-600 [&_.text-stone-400]:text-slate-500 [&_.text-stone-700]:text-slate-300 [&_.border-stone-200]:border-slate-800 [&_.bg-stone-50]:bg-slate-900 [&_.border-stone-100]:border-slate-700 [&_button[type='submit']]:bg-blue-600 [&_button[type='submit']:hover]:bg-blue-500"
    />
  </div>
)
