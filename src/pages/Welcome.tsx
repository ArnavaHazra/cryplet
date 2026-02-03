import { useWalletStore } from '../stores/walletStore'
import { Button } from '../components/common/Button'
import { Icon } from '../components/common/Icon'
import './Welcome.css'

export function Welcome() {
    const { setView } = useWalletStore()

    return (
        <div className="welcome">
            <div className="welcome-content">
                <div className="welcome-logo">
                    <div className="logo-icon">
                        <Icon name="wallet" size={48} />
                    </div>
                </div>

                <h1 className="welcome-title">Welcome to Cryplet</h1>
                <p className="welcome-subtitle">
                    Your gateway to the decentralized world
                </p>

                <div className="welcome-actions">
                    <Button
                        fullWidth
                        size="lg"
                        onClick={() => setView('create')}
                    >
                        Create New Wallet
                    </Button>

                    <Button
                        variant="secondary"
                        fullWidth
                        size="lg"
                        onClick={() => setView('import')}
                    >
                        Import Existing Wallet
                    </Button>
                </div>
            </div>

            <p className="welcome-footer">
                By continuing, you agree to our Terms of Service
            </p>
        </div>
    )
}
