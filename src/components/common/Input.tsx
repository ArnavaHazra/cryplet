import { useState, type InputHTMLAttributes } from 'react'
import { Icon } from './Icon'
import './Input.css'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string
    error?: string
    showPasswordToggle?: boolean
}

export function Input({
    label,
    error,
    showPasswordToggle,
    type = 'text',
    className = '',
    ...props
}: InputProps) {
    const [showPassword, setShowPassword] = useState(false)
    const inputType = showPasswordToggle ? (showPassword ? 'text' : 'password') : type

    return (
        <div className={`input-wrapper ${className}`}>
            {label && <label className="input-label">{label}</label>}
            <div className="input-container">
                <input
                    type={inputType}
                    className={`input ${error ? 'input-error' : ''}`}
                    {...props}
                />
                {showPasswordToggle && (
                    <button
                        type="button"
                        className="input-toggle"
                        onClick={() => setShowPassword(!showPassword)}
                    >
                        <Icon name={showPassword ? 'eye-off' : 'eye'} size={18} />
                    </button>
                )}
            </div>
            {error && <span className="input-error-text">{error}</span>}
        </div>
    )
}
