import { useState } from 'react'
import { useCharacters } from '../../hooks/useCharacters.js'
import CharacterDetail from './CharacterDetail.jsx'
import CharacterList from './CharacterList.jsx'
import Pagination from './Pagination.jsx'

// Results for one search. The parent gives it key={name}, so a new search starts again on page 1.
export default function CharacterResults({ name, onActivity }) {
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState(null)
  const { data, error, loading, retry } = useCharacters(name, page)
  const count = data?.info.count ?? 0

  const select = (character) => {
    setSelected(character)
    onActivity(`Rick and Morty: ${character.name}`)
  }

  return (
    <>
      {/* It stays while another page loads or fails, so the user can always go back */}
      {count > 0 && (
        <div className="rm-controls">
          <span role="status">{count} {count === 1 ? 'character' : 'characters'}</span>
          <Pagination page={page} totalPages={data.info.pages} onChange={setPage} />
        </div>
      )}

      <CharacterList
        name={name} characters={data?.results} loading={loading} error={error}
        onRetry={retry} onSelect={select}
      />

      {selected && <CharacterDetail character={selected} onClose={() => setSelected(null)} />}
    </>
  )
}
