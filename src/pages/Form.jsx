import { useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import Card from '../components/Card.jsx'
import Field from '../components/Field.jsx'
import Button from '../components/Button.jsx'
import BackButton from '../components/BackButton.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'
import { ACCOUNT_TYPES, COMMENTS_MAX, SUBJECTS, defaultValues, formSchema } from '../schemas/formSchema.js'

// Labels for the summary shown after submitting
const SUMMARY = [
  ['accountType', 'Account type'],
  ['fullName', 'Full name'],
  ['password', 'Password'],
  ['subject', 'Subject'],
  ['comments', 'Comments'],
]

// Page 4 - Registration form: radio, checkbox, password, text, select and textarea,
// managed by React Hook Form and validated with the Zod schema in src/schemas/formSchema.js
export default function Form({ onBack, onActivity }) {
  const [submitted, setSubmitted] = useState(null)

  const form = useForm({ resolver: zodResolver(formSchema), defaultValues, mode: 'onTouched' })
  const { register, reset, formState: { errors, isSubmitting } } = form

  const commentsLength = useWatch({ control: form.control, name: 'comments' }).length

  const onSubmit = async (data) => {
    // Simulates sending the data to a server
    await new Promise((resolve) => setTimeout(resolve, 500))
    setSubmitted({ ...data, password: '•'.repeat(data.password.length) }) // never show the real password
    onActivity(`Form: ${data.fullName} (${data.accountType})`)
    reset()
  }

  return (
    <Card title="Registration form" wide>
      {submitted ? (
        <div className="stack">
          <p className="form-success">✔ Form submitted</p>
          <dl className="form-summary">
            {SUMMARY.map(([key, label]) => (
              <div key={key} className="form-summary-row">
                <dt>{label}</dt>
                <dd>{submitted[key]}</dd>
              </div>
            ))}
          </dl>
          <Button onClick={() => setSubmitted(null)}>Fill in again</Button>
        </div>
      ) : (
        <form className="form-grid" onSubmit={form.handleSubmit(onSubmit)} noValidate>
          {/* Layout follows the class sketch: options | password, name, select | textarea, buttons */}
          <div className="stack area-options">
            <fieldset className="form-options">
              <legend>Account type</legend>
              {ACCOUNT_TYPES.map((type) => (
                <label key={type} className="form-check">
                  <input type="radio" value={type} {...register('accountType')} />
                  {type}
                </label>
              ))}
            </fieldset>
            <ErrorMessage>{errors.accountType?.message}</ErrorMessage>

            <label className="form-check">
              <input type="checkbox" {...register('acceptTerms')} />
              I accept the terms and conditions
            </label>
            <ErrorMessage>{errors.acceptTerms?.message}</ErrorMessage>
          </div>

          <Field
            name="password" label="Password" form={form} className="area-password"
            type="password" placeholder="••••••••" autoComplete="new-password"
          />

          <Field name="fullName" label="Full name" form={form} className="area-name" placeholder="John Doe" autoComplete="name" />

          <Field name="subject" label="Subject" form={form} className="area-subject" as="select">
            <option value="" disabled>Select a subject</option>
            {SUBJECTS.map((subject) => <option key={subject}>{subject}</option>)}
          </Field>

          <Field
            name="comments" label="Comments" form={form} className="area-comments"
            as="textarea" rows={4} placeholder="Write something…"
            hint={<small className="counter">{commentsLength}/{COMMENTS_MAX}</small>}
          />

          <div className="form-actions">
            <Button variant="light" onClick={() => reset()}>Clear</Button>
            <Button type="submit" disabled={isSubmitting}>{isSubmitting ? 'Sending…' : 'Submit'}</Button>
          </div>
        </form>
      )}

      <BackButton onClick={onBack} />
    </Card>
  )
}
