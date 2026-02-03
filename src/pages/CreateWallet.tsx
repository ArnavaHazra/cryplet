import { useState } from 'react'
import { useWalletStore } from '../stores/walletStore'
import { Button } from '../components/common/Button'
import { Icon } from '../components/common/Icon'
import { generateMnemonic } from '../utils/crypto'
import './CreateWallet.css'

export function CreateWallet() {
    const { setView, setTempMnemonic } = useWalletStore()
    const [step, setStep] = useState<'intro' | 'show' | 'confirm'>('intro')
    const [mnemonic] = useState(() => generateMnemonic())
    const [copied, setCopied] = useState(false)
    const [confirmed, setConfirmed] = useState(false)

    const words = mnemonic.split(' ')

    const copyPhrase = () => {
        navigator.clipboard.writeText(mnemonic)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    const handleContinue = () => {
        if (step === 'intro') {
            setStep('show')
        } else if (step === 'show') {
            setStep('confirm')
        } else {
            setTempMnemonic(mnemonic)
            setView('set-password')
        }
    }

    return (
        <div className="create-wallet">
            <button className="back-btn" onClick={() => step === 'intro' ? setView('welcome') : setStep('intro')}>
                <Icon name="chevronLeft" size={20} />
                <span>Back</span>
            </button>

            {step === 'intro' && (
                <div className="create-content">
                    <div className="create-icon">
                        <Icon name="key" size={40} />
                    </div>
                    <h1>Secure Your Wallet</h1>
                    <p>
                        Your Secret Recovery Phrase is a 12-word phrase that is the only way
                        to recover your wallet. Keep it safe and never share it with anyone.
                    </p>
                    <div className="warning-box">
                        <Icon name="warning" size={20} />
                        <span>Never share your recovery phrase with anyone!</span>
                    </div>
                </div>
            )}

            {step === 'show' && (
                <div className="create-content">
                    <h1>Your Recovery Phrase</h1>
                    <p>Write these words down in order and store them safely.</p>

                    <div className="phrase-grid">
                        {words.map((word, i) => (
                            <div key={i} className="phrase-word">
                                <span className="word-num">{i + 1}</span>
                                <span className="word-text">{word}</span>
                            </div>
                        ))}
                    </div>

                    <button className="copy-btn" onClick={copyPhrase}>
                        <Icon name={copied ? 'check' : 'copy'} size={16} />
                        <span>{copied ? 'Copied!' : 'Copy to clipboard'}</span>
                    </button>
                </div>
            )}

            {step === 'confirm' && (
                <div className="create-content">
                    <h1>Confirm Backup</h1>
                    <p>Please confirm that you have safely stored your recovery phrase.</p>

                    <label className="confirm-check">
                        <input
                            type="checkbox"
                            checked={confirmed}
                            onChange={e => setConfirmed(e.target.checked)}
                        />
                        <span>I have written down and safely stored my recovery phrase</span>
                    </label>
                </div>
            )}

            <div className="create-footer">
                <Button
                    fullWidth
                    size="lg"
                    onClick={handleContinue}
                    disabled={step === 'confirm' && !confirmed}
                >
                    {step === 'confirm' ? 'Set Password' : 'Continue'}
                </Button>
            </div>
        </div>
    )
}
