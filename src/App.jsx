import { useState } from 'react'
import MembershipGateway from './components/MembershipGateway'
import PlatformHub from './components/PlatformHub'
import BookingCreditHub from './components/BookingCreditHub'
import AICommandCenter from './components/AICommandCenter'
import PitchScripts from './components/PitchScripts'
import MemberDirectory from './components/MemberDirectory'

function App() {
  const [currentView, setCurrentView] = useState('gateway')
  const [userRole, setUserRole] = useState(null)

  const renderView = () => {
    switch (currentView) {
      case 'gateway':
        return <MembershipGateway setCurrentView={setCurrentView} setUserRole={setUserRole} />
      case 'hub':
        return <PlatformHub setCurrentView={setCurrentView} />
      case 'booking':
        return <BookingCreditHub setCurrentView={setCurrentView} />
      case 'ai':
        return <AICommandCenter setCurrentView={setCurrentView} />
      case 'scripts':
        return <PitchScripts setCurrentView={setCurrentView} />
      case 'directory':
        return <MemberDirectory setCurrentView={setCurrentView} />
      default:
        return <MembershipGateway setCurrentView={setCurrentView} setUserRole={setUserRole} />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800">
      {renderView()}
    </div>
  )
}

export default App
