import { useEffect } from 'react'
import { useWalletStore } from './stores/walletStore'
import { ToastContainer } from './components/common/Toast'
import { Welcome } from './pages/Welcome'
import { CreateWallet } from './pages/CreateWallet'
import { ImportWallet } from './pages/ImportWallet'
import { SetPassword } from './pages/SetPassword'
import { Unlock } from './pages/Unlock'
import { Home } from './pages/Home'
import { Send } from './pages/Send'
import { Receive } from './pages/Receive'
import { Settings } from './pages/Settings'

function App() {
  const { currentView, initialize } = useWalletStore()

  useEffect(() => {
    initialize()
  }, [initialize])

  const renderView = () => {
    switch (currentView) {
      case 'welcome': return <Welcome />
      case 'create': return <CreateWallet />
      case 'import': return <ImportWallet />
      case 'set-password': return <SetPassword />
      case 'unlock': return <Unlock />
      case 'home': return <Home />
      case 'send': return <Send />
      case 'receive': return <Receive />
      case 'settings': return <Settings />
      default: return <Welcome />
    }
  }

  return (
    <div className="app">
      {renderView()}
      <ToastContainer />
    </div>
  )
}

export default App
