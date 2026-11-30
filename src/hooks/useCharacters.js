import { useEffect, useState } from 'react'
import { fetchCharacters } from '../services/rickAndMortyApi.js'

// Loads one page of characters. While data is null and there is no error, it is still loading.
export function useCharacters(name, page) {
  const [data, setData] = useState(null)
  const [error, setError] = useState(false)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    fetchCharacters({ name, page, signal: controller.signal })
      .then((result) => {
        setData(result)
        setError(false)
      })
      .catch(() => {
        if (!controller.signal.aborted) setError(true)
      })

    // Cancels the request if the search changes before it finishes
    return () => controller.abort()
  }, [name, page, attempt])

  return { data, error, retry: () => setAttempt(attempt + 1) }
}
