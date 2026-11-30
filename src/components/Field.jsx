import ErrorMessage from './ErrorMessage.jsx'

// Label + control + error, connected to React Hook Form by its name.
// `as` chooses the control: 'input' (default), 'select' or 'textarea'.
export default function Field({ name, label, form, as: Control = 'input', hint, className = '', ...props }) {
  const error = form.formState.errors[name]

  return (
    <div className={`field ${className}`.trim()}>
      <label htmlFor={name}>{label}</label>
      <Control id={name} aria-invalid={Boolean(error)} {...props} {...form.register(name)} />
      {hint}
      <ErrorMessage>{error?.message}</ErrorMessage>
    </div>
  )
}
