import { useEffect, useRef } from 'react'
import Button from '../Button.jsx'

// Modal dialog with the details of one character (uses the native <dialog> element).
// The browser closes it first and gives the focus back to the character; then onClose removes it.
export default function CharacterDetail({ character, onClose }) {
  const dialog = useRef(null)

  useEffect(() => {
    if (!dialog.current.open) dialog.current.showModal()
  }, [])

  return (
    <dialog className="rm-detail" ref={dialog} onClose={onClose} closedby="any" aria-labelledby="rm-name">
      <div className="rm-detail-body">
        <img src={character.image} alt="" width="300" height="300" />
        <div>
          <h2 id="rm-name">{character.name}</h2>
          <dl>
            <dt>Status</dt><dd>{character.status}</dd>
            <dt>Species</dt><dd>{character.species}</dd>
            <dt>Origin</dt><dd>{character.origin.name}</dd>
            <dt>Last known location</dt><dd>{character.location.name}</dd>
            <dt>Episodes</dt><dd>{character.episode.length}</dd>
          </dl>
          <Button onClick={() => dialog.current.close()}>Close</Button>
        </div>
      </div>
    </dialog>
  )
}
