import Button from '../Button.jsx'
import ErrorMessage from '../ErrorMessage.jsx'
import CharacterCard from './CharacterCard.jsx'

// The characters of one page, or a message while they load, when they fail or when there are none.
// The API blocks the browser for 10 seconds after about 40 requests, and every page asks for 20 pictures.
export default function CharacterList({ name, characters, loading, error, onRetry, onSelect }) {
  if (loading) return <p role="status" className="rm-notice">Loading characters…</p>
  if (error) {
    return (
      <div className="rm-notice">
        <ErrorMessage>
          The characters could not be loaded. Check your connection, or wait 10 seconds if you changed pages quickly.
        </ErrorMessage>
        <Button variant="light" onClick={onRetry}>Try again</Button>
      </div>
    )
  }
  if (characters.length === 0) return <p role="status" className="rm-notice">No results for “{name}”.</p>

  return (
    <ul className="rm-list">
      {characters.map((character) => (
        <li key={character.id}>
          <CharacterCard character={character} onSelect={onSelect} />
        </li>
      ))}
    </ul>
  )
}
