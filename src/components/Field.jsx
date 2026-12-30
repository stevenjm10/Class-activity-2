import ErrorMessage from './ErrorMessage.jsx'

// Label + control + error, connected to React Hook Form by its name.
// `as` chooses the control: 'input' (default), 'select' or 'textarea'.
export default function Field({ name, label, form, as: Control = 'input', hint, className = '', ...props }) {
  const error = form.formState.errors[name]
  const errorId = `${name}-error`

  return (
    <div className={`field ${className}`.trim()}>
      <label htmlFor={name}>{label}</label>
      <Control
        id={name} aria-invalid={Boolean(error)} aria-describedby={error && errorId}
        {...props} {...form.register(name)}
      />
      {hint}
      <ErrorMessage id={errorId}>{error?.message}</ErrorMessage>
    </div>
  )
}
