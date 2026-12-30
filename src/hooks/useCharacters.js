import { useEffect, useState } from 'react'
import { fetchCharacters } from '../services/rickAndMortyApi.js'

// Loads one page of characters. `data` is the last page that arrived, so the total is still known
// while another page loads or after it fails.
export function useCharacters(name, page) {
  const [attempt, setAttempt] = useState(0)
  const [answer, setAnswer] = useState({ request: null, data: null, error: false })
  const request = `${name}/${page}/${attempt}` // the answer is old while its request is another one

  useEffect(() => {
    const controller = new AbortController()

    fetchCharacters({ name, page, signal: controller.signal })
      .then((data) => setAnswer({ request, data, error: false }))
      .catch(() => {
        if (!controller.signal.aborted) setAnswer((previous) => ({ request, data: previous.data, error: true }))
      })

    // Cancels the request if the search changes before it finishes
    return () => controller.abort()
  }, [name, page, request])

  return {
    data: answer.data,
    error: answer.error,
    loading: answer.request !== request,
    retry: () => setAttempt(attempt + 1),
  }
}
