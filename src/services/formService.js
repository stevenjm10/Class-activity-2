const DELAY = 500 // milliseconds

// Simulates sending the registration form: this project has no server of its own.
// It fails without an internet connection, as a real request would, so the page can show the error.
// The answer never includes the password.
export async function submitForm({ password: _password, ...data }) {
  await new Promise((resolve) => setTimeout(resolve, DELAY))
  if (!navigator.onLine) throw new Error('No internet connection')
  return data
}
