import { useState } from 'react'
import { useWalletStore } from '../stores/walletStore'
import { useUIStore } from '../stores/uiStore'
import { getNetwork } from '../utils/networks'
import { Layout } from '../components/layout/Layout'
import { Button } from '../components/common/Button'
import { Input } from '../components/common/Input'
import { Icon } from '../components/common/Icon'
import './Send.css'

export function Send() {
    const { setView, activeNetworkId } = useWalletStore()
    const { showToast } = useUIStore()
    const network = getNetwork(activeNetworkId)

    const [recipient, setRecipient] = useState('')
    const [amount, setAmount] = useState('')

    const handleSend = () => {
        if (!recipient || !amount) return
        showToast('Transaction submitted!', 'success')
        setView('home')
    }

    return (
        <Layout>
            <div className="send-page">
                <div className="page-header">
                    <button className="back-btn" onClick={() => setView('home')}>
                        <Icon name="chevronLeft" size={20} />
                    </button>
                    <h1>Send {network.symbol}</h1>
                    <div style={{ width: 28 }} />
                </div>

                <div className="send-content">
                    <Input
                        label="Recipient Address"
                        placeholder="0x..."
                        value={recipient}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setRecipient(e.target.value)}
                    />

                    <div className="amount-wrapper">
                        <Input
                            label="Amount"
                            type="number"
                            placeholder="0.00"
                            value={amount}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAmount(e.target.value)}
                        />
                        <div className="amount-max">
                            <span className="balance">Balance: 0 {network.symbol}</span>
                            <button className="max-btn">MAX</button>
                        </div>
                    </div>

                    <div className="gas-info">
                        <span className="gas-label">Estimated Gas Fee</span>
                        <span className="gas-value">~0.0001 {network.symbol}</span>
                    </div>
                </div>

                <div className="send-footer">
                    <Button
                        variant="secondary"
                        fullWidth
                        onClick={() => setView('home')}
                    >
                        Cancel
                    </Button>
                    <Button
                        fullWidth
                        onClick={handleSend}
                        disabled={!recipient || !amount}
                    >
                        Send
                    </Button>
                </div>
            </div>
        </Layout>
    )
}
