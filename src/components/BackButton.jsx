import Button from './Button.jsx'

// Same "back to menu" button on every page
export default function BackButton({ onClick }) {
  return <Button variant="light" onClick={onClick}>← Back to menu</Button>
}
