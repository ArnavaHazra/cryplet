import { useState } from 'react'
import { useWalletStore } from '../stores/walletStore'
import { Button } from '../components/common/Button'
import { Input } from '../components/common/Input'
import { Icon } from '../components/common/Icon'
import './Unlock.css'

export function Unlock() {
    const { unlock } = useWalletStore()
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setError('')

        const success = await unlock(password)
        if (!success) {
            setError('Incorrect password')
        }
        setLoading(false)
    }

    return (
        <div className="unlock">
            <div className="unlock-content">
                <div className="unlock-logo">
                    <Icon name="wallet" size={48} />
                </div>

                <h1>Welcome Back</h1>
                <p>Enter your password to unlock your wallet</p>

                <form className="unlock-form" onSubmit={handleSubmit}>
                    <Input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => { setPassword(e.target.value); setError('') }}
                        showPasswordToggle
                        error={error}
                    />

                    <Button
                        type="submit"
                        fullWidth
                        size="lg"
                        loading={loading}
                        disabled={!password}
                    >
                        Unlock
                    </Button>
                </form>
            </div>
        </div>
    )
}
