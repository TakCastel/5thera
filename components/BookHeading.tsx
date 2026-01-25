export function BookHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mt-6 text-lg sm:text-xl font-semibold text-ui-text">
      {children}
    </h3>
  )
}

