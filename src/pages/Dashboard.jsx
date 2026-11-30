import Card from '../components/Card.jsx'
import BackButton from '../components/BackButton.jsx'

const MAX_RECENT = 5

// One tile per page: `page` is its id in src/app/screens.js
const TILES = [
  { page: 'sum', label: 'Sums' },
  { page: 'calculator', label: 'Calculations' },
  { page: 'form', label: 'Forms submitted' },
  { page: 'characters', label: 'Characters viewed' },
]

// Page 1 - Dashboard: summary of what the user did in the other pages
export default function Dashboard({ activity, onOpen, onBack }) {
  return (
    <Card title="Dashboard" wide>
      <div className="tiles">
        {TILES.map(({ page, label }) => (
          <button key={page} type="button" className="tile" onClick={() => onOpen(page)}>
            <span>{label}</span>
            <strong>{activity.filter((item) => item.page === page).length}</strong>
          </button>
        ))}
      </div>

      <h2 className="section-title">Recent activity</h2>
      {activity.length > 0 ? (
        <ul className="recent">
          {activity.slice(0, MAX_RECENT).map((item) => <li key={item.id}>{item.text}</li>)}
        </ul>
      ) : (
        <p className="muted">No activity yet. Open a page to get started.</p>
      )}

      <BackButton onClick={onBack} />
    </Card>
  )
}
