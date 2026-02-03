import { useState } from 'react'
import { useWalletStore } from '../stores/walletStore'
import { useUIStore } from '../stores/uiStore'
import { Layout } from '../components/layout/Layout'
import { Button } from '../components/common/Button'
import { Input } from '../components/common/Input'
import { Modal } from '../components/common/Modal'
import { Icon } from '../components/common/Icon'
import './Settings.css'

export function Settings() {
    const { setView, lock, reset, getMnemonic } = useWalletStore()
    const { showToast } = useUIStore()
    const [showPhraseModal, setShowPhraseModal] = useState(false)
    const [showResetModal, setShowResetModal] = useState(false)
    const [password, setPassword] = useState('')
    const [phrase, setPhrase] = useState('')
    const [error, setError] = useState('')

    const handleRevealPhrase = async () => {
        const mnemonic = await getMnemonic(password)
        if (mnemonic) {
            setPhrase(mnemonic)
            setError('')
        } else {
            setError('Incorrect password')
        }
    }

    const handleReset = async () => {
        await reset()
        showToast('Wallet reset successfully', 'success')
    }

    const copyPhrase = () => {
        navigator.clipboard.writeText(phrase)
        showToast('Recovery phrase copied!', 'success')
    }

    return (
        <Layout>
            <div className="settings-page">
                <div className="page-header">
                    <button className="back-btn" onClick={() => setView('home')}>
                        <Icon name="chevronLeft" size={20} />
                    </button>
                    <h1>Settings</h1>
                    <div style={{ width: 28 }} />
                </div>

                <div className="settings-content">
                    <div className="settings-group">
                        <h3>Security</h3>

                        <button className="settings-item" onClick={() => setShowPhraseModal(true)}>
                            <Icon name="key" size={20} />
                            <span>Reveal Recovery Phrase</span>
                            <Icon name="chevronRight" size={18} />
                        </button>

                        <button className="settings-item" onClick={() => lock()}>
                            <Icon name="lock" size={20} />
                            <span>Lock Wallet</span>
                            <Icon name="chevronRight" size={18} />
                        </button>
                    </div>

                    <div className="settings-group">
                        <h3>Danger Zone</h3>

                        <button className="settings-item danger" onClick={() => setShowResetModal(true)}>
                            <Icon name="warning" size={20} />
                            <span>Reset Wallet</span>
                            <Icon name="chevronRight" size={18} />
                        </button>
                    </div>
                </div>

                <Modal
                    isOpen={showPhraseModal}
                    onClose={() => { setShowPhraseModal(false); setPhrase(''); setPassword(''); setError('') }}
                    title="Recovery Phrase"
                >
                    {phrase ? (
                        <div className="phrase-reveal">
                            <div className="phrase-box">{phrase}</div>
                            <Button fullWidth onClick={copyPhrase} icon={<Icon name="copy" size={18} />}>
                                Copy Phrase
                            </Button>
                        </div>
                    ) : (
                        <div className="phrase-auth">
                            <p>Enter your password to reveal your recovery phrase.</p>
                            <Input
                                type="password"
                                placeholder="Password"
                                value={password}
                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => { setPassword(e.target.value); setError('') }}
                                error={error}
                                showPasswordToggle
                            />
                            <Button fullWidth onClick={handleRevealPhrase} disabled={!password}>
                                Reveal
                            </Button>
                        </div>
                    )}
                </Modal>

                <Modal
                    isOpen={showResetModal}
                    onClose={() => setShowResetModal(false)}
                    title="Reset Wallet"
                >
                    <div className="reset-modal">
                        <div className="reset-warning">
                            <Icon name="warning" size={24} />
                            <p>This will remove all wallet data. Make sure you have your recovery phrase backed up!</p>
                        </div>
                        <div className="reset-actions">
                            <Button variant="secondary" fullWidth onClick={() => setShowResetModal(false)}>
                                Cancel
                            </Button>
                            <Button variant="danger" fullWidth onClick={handleReset}>
                                Reset Wallet
                            </Button>
                        </div>
                    </div>
                </Modal>
            </div>
        </Layout>
    )
}
