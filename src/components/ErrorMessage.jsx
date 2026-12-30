// Shows a validation or loading error; renders nothing when there is no message
export default function ErrorMessage({ id, children }) {
  if (!children) return null
  return <p id={id} className="error" role="alert">{children}</p>
}
