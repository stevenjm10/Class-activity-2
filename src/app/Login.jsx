import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import Card from '../components/Card.jsx'
import Field from '../components/Field.jsx'
import Button from '../components/Button.jsx'
import { loginDefaults, loginSchema } from '../schemas/loginSchema.js'

// Login screen: any non-empty username and password are accepted (simulated sign in)
export default function Login({ onLogin }) {
  const form = useForm({ resolver: zodResolver(loginSchema), defaultValues: loginDefaults })

  return (
    <Card title="Sign in">
      <form className="stack" onSubmit={form.handleSubmit(({ username }) => onLogin(username))} noValidate>
        <Field name="username" label="Username" form={form} placeholder="Username" autoComplete="username" />
        <Field name="password" label="Password" form={form} type="password" placeholder="Password" autoComplete="current-password" />
        <Button type="submit">Sign in</Button>
      </form>
    </Card>
  )
}
