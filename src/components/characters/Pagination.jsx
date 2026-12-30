import Button from '../Button.jsx'

// Previous / Next buttons with the current page.
// They use aria-disabled because a button with `disabled` loses the focus of the keyboard.
export default function Pagination({ page, totalPages, onChange }) {
  const isFirst = page <= 1
  const isLast = page >= totalPages

  return (
    <nav className="rm-pagination" aria-label="Character pages">
      <Button variant="light" aria-disabled={isFirst} onClick={() => isFirst || onChange(page - 1)}>Previous</Button>
      <span>{page} of {totalPages}</span>
      <Button variant="light" aria-disabled={isLast} onClick={() => isLast || onChange(page + 1)}>Next</Button>
    </nav>
  )
}
