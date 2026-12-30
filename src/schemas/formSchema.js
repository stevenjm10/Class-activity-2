import { z } from 'zod'

export const ACCOUNT_TYPES = ['Student', 'Teacher', 'Guest']
export const SUBJECTS = ['Web Programming', 'Databases', 'Software Engineering', 'Networks']
export const COMMENTS_MAX = 300

// Letters of any language (José, Ñusta), with spaces, dots, hyphens or apostrophes between them (Ana-María O'Neil)
const NAME = /^\p{L}[\p{L}\p{M} .'’-]*$/u

// Validation rules for the Form page (used by React Hook Form through zodResolver)
export const formSchema = z.object({
  accountType: z.enum(ACCOUNT_TYPES, { error: 'Choose an account type' }),
  acceptTerms: z.literal(true, { error: 'You must accept the terms' }),
  password: z
    .string()
    .min(8, { error: 'At least 8 characters' })
    .regex(/\p{L}/u, { error: 'Must contain a letter' })
    .regex(/\d/, { error: 'Must contain a number' }),
  fullName: z
    .string()
    .trim()
    .min(3, { error: 'At least 3 characters' })
    .max(50, { error: 'At most 50 characters' })
    .regex(NAME, { error: 'Use only letters, spaces, hyphens and apostrophes' }),
  subject: z.enum(SUBJECTS, { error: 'Choose a subject' }),
  comments: z
    .string()
    .trim()
    .min(10, { error: 'At least 10 characters' })
    .max(COMMENTS_MAX, { error: `At most ${COMMENTS_MAX} characters` }),
})

export const defaultValues = {
  accountType: null,
  acceptTerms: false,
  password: '',
  fullName: '',
  subject: '',
  comments: '',
}
