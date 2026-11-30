import { useState } from 'react'
import Login from './Login.jsx'
import Menu from './Menu.jsx'
import { SCREENS } from './screens.js'

// Simulated navigation (no router): the signed-in user and the open screen are kept in state.
// Flow: Login -> Menu -> one of the apps in SCREENS -> back to Menu
export default function App() {
  const [user, setUser] = useState(null)
  const [screenId, setScreenId] = useState(null) // null = menu
  const [activity, setActivity] = useState([]) // what the user did, newest first (shown in the Dashboard)

  const signIn = (username) => {
    setUser(username)
    setActivity([])
  }

  const signOut = () => {
    setUser(null)
    setScreenId(null)
  }

  const backToMenu = () => setScreenId(null)

  const addActivity = (text) =>
    setActivity((previous) => [{ id: previous.length, page: screenId, text }, ...previous])

  if (!user) return <Login onLogin={signIn} />

  const screen = SCREENS.find((s) => s.id === screenId)
  if (!screen) return <Menu user={user} onOpen={setScreenId} onLogout={signOut} />

  const Screen = screen.component
  return <Screen onBack={backToMenu} onOpen={setScreenId} activity={activity} onActivity={addActivity} />
}
