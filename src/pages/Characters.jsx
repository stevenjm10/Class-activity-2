import { useState } from 'react'
import BackButton from '../components/BackButton.jsx'
import CharacterResults from '../components/characters/CharacterResults.jsx'
import { useDebounce } from '../hooks/useDebounce.js'

const SEARCH_DELAY = 500 // milliseconds

// Page 5 - Rick and Morty character search (https://rickandmortyapi.com)
export default function Characters({ onBack, onActivity }) {
  const [text, setText] = useState('')
  const search = text.trim().replace(/\s+/g, ' ') // the API finds nothing with two spaces together
  const name = useDebounce(search, SEARCH_DELAY) // searches 500 milliseconds after the user stops typing

  return (
    <main className="rm-page">
      <BackButton onClick={onBack} />
      <h1>Rick and Morty characters</h1>

      <label className="rm-search">
        Search by name
        <input type="search" placeholder="e.g. Rick Sanchez" value={text} onChange={(e) => setText(e.target.value)} />
      </label>

      {/* key={name}: a new search shows fresh results starting on page 1 */}
      <CharacterResults key={name} name={name} onActivity={onActivity} />
    </main>
  )
}
