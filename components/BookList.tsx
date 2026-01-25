export function BookList<T>({
  items,
  renderItem
}: {
  items: T[]
  renderItem?: (item: T, index: number) => React.ReactNode
}) {
  return (
    <ul className="mt-4 list-disc pl-6 space-y-2 mb-4 text-ui-text/85">
      {items.map((item, index) => (
        <li key={index}>{renderItem ? renderItem(item, index) : String(item)}</li>
      ))}
    </ul>
  )
}

