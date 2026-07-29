export function SectionHeader({ eyebrow, title, text }) {
  return (
    <div className="max-w-2xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 font-serif text-4xl font-bold leading-tight text-ink md:text-5xl">{title}</h2>
      {text ? <p className="mt-4 text-base leading-7 text-copy md:text-lg">{text}</p> : null}
    </div>
  )
}
