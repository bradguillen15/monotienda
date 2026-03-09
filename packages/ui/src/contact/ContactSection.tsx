import { useState } from "react"

export interface RepairRequest {
  name: string
  phone: string
  deviceType: string
  problem: string
}

export interface ContactSectionLabels {
  title?: string
  subtitle?: string
  nameLabel?: string
  namePlaceholder?: string
  phoneLabel?: string
  phonePlaceholder?: string
  deviceLabel?: string
  devicePlaceholder?: string
  problemLabel?: string
  problemPlaceholder?: string
  submitLabel?: string
  successMessage?: string
}

export interface ContactSectionProps {
  onSubmit?: (data: RepairRequest) => void | Promise<void>
  contactInfo?: {
    phone?: string
    whatsapp?: string
    email?: string
    address?: string
    hours?: string
  }
  labels?: ContactSectionLabels
  className?: string
}

export const ContactSection = ({
  onSubmit,
  contactInfo,
  labels,
  className = "",
}: ContactSectionProps) => {
  const [form, setForm] = useState<RepairRequest>({
    name: "",
    phone: "",
    deviceType: "",
    problem: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const t = {
    title: labels?.title ?? "Solicitar Reparación",
    subtitle: labels?.subtitle ?? "Envianos los detalles del equipo y te contactamos a la brevedad.",
    nameLabel: labels?.nameLabel ?? "Nombre",
    namePlaceholder: labels?.namePlaceholder ?? "Tu nombre completo",
    phoneLabel: labels?.phoneLabel ?? "Teléfono",
    phonePlaceholder: labels?.phonePlaceholder ?? "8888-8888",
    deviceLabel: labels?.deviceLabel ?? "Tipo de equipo",
    devicePlaceholder: labels?.devicePlaceholder ?? "Ej: Laptop HP, iPhone 13, PlayStation 5...",
    problemLabel: labels?.problemLabel ?? "Descripción del problema",
    problemPlaceholder: labels?.problemPlaceholder ?? "Describí qué le pasa al equipo con el mayor detalle posible...",
    submitLabel: labels?.submitLabel ?? "Enviar solicitud",
    successMessage: labels?.successMessage ?? "¡Solicitud recibida! Te contactaremos pronto.",
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await onSubmit?.(form)
    setSubmitted(true)
  }

  const inputBase =
    "w-full border-b border-stone-300 bg-transparent py-2 text-sm text-stone-900 placeholder:text-stone-400 focus:border-stone-900 focus:outline-none transition-colors"
  const labelBase = "block text-[10px] font-mono uppercase tracking-widest text-stone-400 mb-1"

  return (
    <section className={`py-16 ${className}`}>
      <div className="mx-auto w-full max-w-screen-xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          {/* Columna izquierda — info de contacto */}
          <div>
            <h2 className="font-serif text-3xl font-light text-stone-900 sm:text-4xl">
              {t.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-stone-500">
              {t.subtitle}
            </p>

            {contactInfo && (
              <ul className="mt-10 flex flex-col gap-5">
                {contactInfo.phone && (
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 text-stone-400">
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                      </svg>
                    </span>
                    <div>
                      <span className={labelBase}>Teléfono</span>
                      <span className="text-sm text-stone-700">{contactInfo.phone}</span>
                    </div>
                  </li>
                )}
                {contactInfo.whatsapp && (
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 text-stone-400">
                      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                      </svg>
                    </span>
                    <div>
                      <span className={labelBase}>WhatsApp</span>
                      <span className="text-sm text-stone-700">{contactInfo.whatsapp}</span>
                    </div>
                  </li>
                )}
                {contactInfo.email && (
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 text-stone-400">
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                      </svg>
                    </span>
                    <div>
                      <span className={labelBase}>Correo</span>
                      <span className="text-sm text-stone-700">{contactInfo.email}</span>
                    </div>
                  </li>
                )}
                {contactInfo.address && (
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 text-stone-400">
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                      </svg>
                    </span>
                    <div>
                      <span className={labelBase}>Dirección</span>
                      <span className="text-sm text-stone-700">{contactInfo.address}</span>
                    </div>
                  </li>
                )}
                {contactInfo.hours && (
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 text-stone-400">
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </span>
                    <div>
                      <span className={labelBase}>Horario</span>
                      <span className="text-sm text-stone-700">{contactInfo.hours}</span>
                    </div>
                  </li>
                )}
              </ul>
            )}
          </div>

          {/* Columna derecha — formulario */}
          <div>
            {submitted ? (
              <div className="flex h-full min-h-[320px] items-center justify-center rounded border border-stone-200 bg-stone-50">
                <div className="text-center">
                  <span className="text-4xl">✓</span>
                  <p className="mt-4 text-sm text-stone-600">{t.successMessage}</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-7">
                <div>
                  <label className={labelBase}>{t.nameLabel}</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder={t.namePlaceholder}
                    className={inputBase}
                  />
                </div>
                <div>
                  <label className={labelBase}>{t.phoneLabel}</label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                    placeholder={t.phonePlaceholder}
                    className={inputBase}
                  />
                </div>
                <div>
                  <label className={labelBase}>{t.deviceLabel}</label>
                  <input
                    type="text"
                    required
                    value={form.deviceType}
                    onChange={(e) => setForm((f) => ({ ...f, deviceType: e.target.value }))}
                    placeholder={t.devicePlaceholder}
                    className={inputBase}
                  />
                </div>
                <div>
                  <label className={labelBase}>{t.problemLabel}</label>
                  <textarea
                    required
                    rows={4}
                    value={form.problem}
                    onChange={(e) => setForm((f) => ({ ...f, problem: e.target.value }))}
                    placeholder={t.problemPlaceholder}
                    className={`${inputBase} resize-none`}
                  />
                </div>
                <button
                  type="submit"
                  className="min-h-[44px] w-full rounded bg-stone-900 px-6 py-3 text-xs font-mono uppercase tracking-widest text-stone-50 transition-colors hover:bg-stone-800 border-0 cursor-pointer"
                >
                  {t.submitLabel}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
