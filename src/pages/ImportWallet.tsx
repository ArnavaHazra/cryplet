import { useState } from 'react'
import { useWalletStore } from '../stores/walletStore'
import { Button } from '../components/common/Button'
import { Icon } from '../components/common/Icon'
import { validateMnemonic } from '../utils/crypto'
import './ImportWallet.css'

export function ImportWallet() {
    const { setView, setTempMnemonic } = useWalletStore()
    const [words, setWords] = useState<string[]>(Array(12).fill(''))
    const [error, setError] = useState('')

    const handleWordChange = (index: number, value: string) => {
        const newWords = [...words]
        newWords[index] = value.toLowerCase().trim()
        setWords(newWords)
        setError('')
    }

    const handlePaste = (e: React.ClipboardEvent) => {
        const pasted = e.clipboardData.getData('text')
        const pastedWords = pasted.trim().split(/\s+/)
        if (pastedWords.length === 12) {
            e.preventDefault()
            setWords(pastedWords)
        }
    }

    const handleContinue = () => {
        const phrase = words.join(' ')
        if (!validateMnemonic(phrase)) {
            setError('Invalid recovery phrase')
            return
        }
        setTempMnemonic(phrase)
        setView('set-password')
    }

    const isComplete = words.every(w => w.length > 0)

    return (
        <div className="import-wallet">
            <button className="back-btn" onClick={() => setView('welcome')}>
                <Icon name="chevronLeft" size={20} />
                <span>Back</span>
            </button>

            <div className="import-content">
                <h1>Import Wallet</h1>
                <p>Enter your 12-word recovery phrase to restore your wallet.</p>

                <div className="words-grid" onPaste={handlePaste}>
                    {words.map((word, i) => (
                        <div key={i} className="word-input-wrap">
                            <span className="word-num">{i + 1}</span>
                            <input
                                type="text"
                                value={word}
                                onChange={e => handleWordChange(i, e.target.value)}
                                className="word-input"
                                autoComplete="off"
                            />
                        </div>
                    ))}
                </div>

                {error && <div className="import-error">{error}</div>}
            </div>

            <div className="import-footer">
                <Button
                    fullWidth
                    size="lg"
                    onClick={handleContinue}
                    disabled={!isComplete}
                >
                    Continue
                </Button>
            </div>
        </div>
    )
}
