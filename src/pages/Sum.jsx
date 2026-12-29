import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import Card from '../components/Card.jsx'
import Field from '../components/Field.jsx'
import Button from '../components/Button.jsx'
import BackButton from '../components/BackButton.jsx'
import { sumDefaults, sumSchema } from '../schemas/sumSchema.js'
import { formatNumber } from '../utils/formatNumber.js'

const MAX_HISTORY = 3
const NUMBER_INPUT = { type: 'number', step: 'any', inputMode: 'decimal', placeholder: '0' }

// Page 2 - Sum: adds two numbers and keeps the last few results
export default function Sum({ onBack, onActivity }) {
  const [result, setResult] = useState(null) // { a, b, total }
  const [history, setHistory] = useState([])

  const form = useForm({ resolver: zodResolver(sumSchema), defaultValues: sumDefaults })

  // Zod already turned num1 and num2 into numbers
  const add = ({ num1, num2 }) => {
    const entry = { a: formatNumber(num1), b: formatNumber(num2), total: formatNumber(num1 + num2) }
    setResult(entry)
    setHistory((previous) => [entry, ...previous].slice(0, MAX_HISTORY))
    onActivity(`Sum: ${entry.a} + ${entry.b} = ${entry.total}`)
  }

  const clear = () => {
    form.reset()
    setResult(null)
    // Wait for the reset to be drawn, then put the cursor back in the first input
    setTimeout(() => form.setFocus('num1'))
  }

  return (
    <Card title="Sum">
      <form className="stack" onSubmit={form.handleSubmit(add, () => setResult(null))} noValidate>
        <div className="sum-inputs">
          <Field name="num1" label="Number 1" form={form} {...NUMBER_INPUT} />
          <span className="plus-sign" aria-hidden="true">+</span>
          <Field name="num2" label="Number 2" form={form} {...NUMBER_INPUT} />
        </div>

        <div className="sum-result" aria-live="polite">
          <small>{result ? `${result.a} + ${result.b} =` : 'Result'}</small>
          <output>{result ? result.total : '0'}</output>
        </div>

        <div className="row">
          <Button variant="light" onClick={clear}>Clear</Button>
          <Button type="submit">Add</Button>
        </div>
      </form>

      {history.length > 0 && (
        <div className="sum-history">
          <h2 className="section-title">Recent sums</h2>
          <ul>
            {history.map((entry, index) => (
              <li key={index}>
                <span>{entry.a} + {entry.b}</span>
                <strong>{entry.total}</strong>
              </li>
            ))}
          </ul>
        </div>
      )}

      <BackButton onClick={onBack} />
    </Card>
  )
}
