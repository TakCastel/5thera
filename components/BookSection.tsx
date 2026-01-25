export function BookSection({
  title,
  children
}: {
  title?: string
  children: React.ReactNode
}) {
  return (
    <section className="mb-10">
      {title ? (
        <h2 className="book-section-title">{title}</h2>
      ) : null}
      <div className="content">{children}</div>
    </section>
  )
}

