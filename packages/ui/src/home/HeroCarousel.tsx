import { useState, useEffect } from "react"

export interface HeroSlide {
  title: string
  subtitle: string
  ctaText: string
  imageUrl: string
  onCtaClick?: () => void
}

interface HeroCarouselProps {
  storeName: string
  slides: HeroSlide[]
}

export const HeroCarousel = ({ storeName, slides }: HeroCarouselProps) => {
  const [current, setCurrent] = useState(0)
  const [animating, setAnimating] = useState(false)

  useEffect(() => {
    if (slides.length <= 1) return
    const t = setInterval(() => {
      setAnimating(true)
      setTimeout(() => {
        setCurrent((c) => (c + 1) % slides.length)
        setAnimating(false)
      }, 400)
    }, 6000)
    return () => clearInterval(t)
  }, [slides.length])

  if (slides.length === 0) return null

  const slide = slides[current]!

  return (
    <div className="relative h-[85vh] min-h-[520px] max-h-[800px] overflow-hidden">
      {/* Background image */}
      <img
        src={slide.imageUrl}
        alt=""
        className={[
          "absolute inset-0 h-full w-full object-cover transition-all duration-700",
          animating ? "scale-[1.02] opacity-0" : "scale-100 opacity-100",
        ].join(" ")}
      />

      <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/30 to-transparent" />

      {/* Contenido del slide — deja espacio inferior para los dots */}
      <div className="relative flex h-full flex-col items-center justify-end px-6 pb-16 text-center md:px-8">
        <span
          className={[
            "mb-4 text-[10px] font-mono uppercase tracking-widest text-stone-300 transition-all duration-500",
            animating ? "translate-y-4 opacity-0" : "translate-y-0 opacity-100",
          ].join(" ")}
        >
          {storeName}
        </span>
        <h1
          className={[
            "font-serif text-[clamp(32px,5vw,64px)] font-light leading-tight tracking-tight text-white transition-all duration-500 delay-75",
            animating ? "translate-y-4 opacity-0" : "translate-y-0 opacity-100",
          ].join(" ")}
        >
          {slide.title}
        </h1>
        <p
          className={[
            "mt-4 max-w-md text-sm leading-relaxed text-stone-300 transition-all duration-500 delay-100",
            animating ? "translate-y-4 opacity-0" : "translate-y-0 opacity-100",
          ].join(" ")}
        >
          {slide.subtitle}
        </p>
        {slide.onCtaClick && (
          <button
            type="button"
            onClick={slide.onCtaClick}
            className={[
              "mt-8 min-h-[44px] rounded border border-stone-400 bg-transparent py-2.5 px-8 text-xs font-mono uppercase tracking-widest text-white transition-all duration-500 delay-150 hover:bg-white hover:text-stone-900 cursor-pointer",
              animating ? "translate-y-4 opacity-0" : "translate-y-0 opacity-100",
            ].join(" ")}
          >
            {slide.ctaText}
          </button>
        )}
      </div>

      {/* Dots de navegacion — separados del contenido del slide */}
      {slides.length > 1 && (
        <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setCurrent(i)}
              className={[
                "h-[2px] rounded-full transition-all duration-300 border-0 cursor-pointer",
                i === current
                  ? "w-8 bg-white"
                  : "w-4 bg-white/40 hover:bg-white/60",
              ].join(" ")}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  )
}
