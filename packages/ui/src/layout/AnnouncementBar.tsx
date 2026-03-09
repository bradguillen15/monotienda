interface AnnouncementBarProps {
  text: string
  className?: string
}

export const AnnouncementBar = ({
  text,
  className = "",
}: AnnouncementBarProps) => (
  <div
    className={`bg-stone-900 text-stone-300 py-2.5 px-6 text-center text-[10px] font-mono uppercase tracking-widest ${className}`}
  >
    {text}
  </div>
)
