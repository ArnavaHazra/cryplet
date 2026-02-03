import { useState } from 'react'
import { useWalletStore } from '../stores/walletStore'
import { useUIStore } from '../stores/uiStore'
import { Button } from '../components/common/Button'
import { Input } from '../components/common/Input'
import { Icon } from '../components/common/Icon'
import './SetPassword.css'

export function SetPassword() {
    const { createWallet, importWallet, tempMnemonic, setView } = useWalletStore()
    const { setLoading, showToast } = useUIStore()
    const [password, setPassword] = useState('')
    const [confirm, setConfirm] = useState('')
    const [error, setError] = useState('')

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (password.length < 8) {
            setError('Password must be at least 8 characters')
            return
        }

        if (password !== confirm) {
            setError('Passwords do not match')
            return
        }

        setLoading(true)
        try {
            if (tempMnemonic) {
                await importWallet(tempMnemonic, password)
            } else {
                await createWallet(password)
            }
            showToast('Wallet created successfully!', 'success')
        } catch {
            setError('Failed to create wallet')
        }
        setLoading(false)
    }

    return (
        <div className="set-password">
            <button className="back-btn" onClick={() => setView('create')}>
                <Icon name="chevronLeft" size={20} />
                <span>Back</span>
            </button>

            <div className="set-password-content">
                <div className="password-icon">
                    <Icon name="lock" size={40} />
                </div>
                <h1>Create Password</h1>
                <p>This password will unlock your wallet on this device.</p>

                <form className="password-form" onSubmit={handleSubmit}>
                    <Input
                        type="password"
                        label="Password"
                        placeholder="Enter password"
                        value={password}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => { setPassword(e.target.value); setError('') }}
                        showPasswordToggle
                    />

                    <Input
                        type="password"
                        label="Confirm Password"
                        placeholder="Confirm password"
                        value={confirm}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => { setConfirm(e.target.value); setError('') }}
                        showPasswordToggle
                        error={error}
                    />

                    <div className="password-requirements">
                        <div className={`req ${password.length >= 8 ? 'met' : ''}`}>
                            <Icon name="check" size={14} />
                            <span>At least 8 characters</span>
                        </div>
                    </div>

                    <Button type="submit" fullWidth size="lg" disabled={!password || !confirm}>
                        Create Wallet
                    </Button>
                </form>
            </div>
        </div>
    )
}
