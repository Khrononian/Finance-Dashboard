import { useState } from 'react'
import VerticalNav from './Components/VerticalNav.tsx'
import Nav from './Components/Nav.tsx'
import Dashboard from './Components/SubComponents/Dashboard.tsx'
import Accounts from './Components/SubComponents/Accounts.tsx'
import Transactions from './Components/SubComponents/Transactions.tsx'
import Analytics from './Components/SubComponents/Analytics.tsx'
import './App.css'

function App() {
  const [activeComponent, setActiveComponent] = useState('Dashboard')

  return (
    <main>
      <Nav />
      <VerticalNav />
      {activeComponent === 'Dashboard' ? <Dashboard /> : activeComponent === 'Accounts' ? <Accounts /> 
      : activeComponent === 'Transactions' ? <Transactions /> : activeComponent === 'Analytics' ? <Analytics /> : null}
    </main>
  )
}

export default App
