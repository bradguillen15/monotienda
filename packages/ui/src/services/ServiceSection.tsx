export interface ServiceItem {
  id: string
  icon: string
  title: string
  description: string
  priceRange?: string
  turnaround?: string
}

export interface ServiceSectionProps {
  services: ServiceItem[]
  title?: string
  subtitle?: string
  className?: string
}

export const ServiceSection = ({
  services,
  title = "Nuestros Servicios",
  subtitle,
  className = "",
}: ServiceSectionProps) => (
  <section className={`py-16 ${className}`}>
    <div className="mx-auto w-full max-w-screen-xl px-4 sm:px-6 lg:px-8">
      <div className="mb-10">
        <h2 className="font-serif text-3xl font-light text-stone-900 sm:text-4xl">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-stone-500">
            {subtitle}
          </p>
        )}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <div
            key={service.id}
            className="group flex flex-col gap-4 border border-stone-200 bg-white p-6 transition-shadow hover:shadow-sm"
          >
            <span className="text-4xl leading-none">{service.icon}</span>
            <div className="flex-1">
              <h3 className="text-base font-medium text-stone-900">
                {service.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-500">
                {service.description}
              </p>
            </div>
            {(service.priceRange || service.turnaround) && (
              <div className="flex flex-wrap gap-4 border-t border-stone-100 pt-4">
                {service.priceRange && (
                  <div>
                    <span className="block text-[10px] font-mono uppercase tracking-widest text-stone-400">
                      Precio
                    </span>
                    <span className="text-sm font-medium text-stone-700">
                      {service.priceRange}
                    </span>
                  </div>
                )}
                {service.turnaround && (
                  <div>
                    <span className="block text-[10px] font-mono uppercase tracking-widest text-stone-400">
                      Tiempo
                    </span>
                    <span className="text-sm font-medium text-stone-700">
                      {service.turnaround}
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  </section>
)
