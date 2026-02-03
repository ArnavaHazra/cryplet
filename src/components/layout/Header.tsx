import { useState } from 'react'
import { useWalletStore } from '../../stores/walletStore'
import { networks, getNetwork } from '../../utils/networks'
import { Icon } from '../common/Icon'
import './Header.css'

export function Header() {
    const { activeNetworkId, setNetwork, lock, setView, getActiveAccount } = useWalletStore()
    const [networkOpen, setNetworkOpen] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)

    const network = getNetwork(activeNetworkId)
    const account = getActiveAccount()

    return (
        <header className="header">
            <div className="header-left">
                <button
                    className="network-btn"
                    onClick={() => setNetworkOpen(!networkOpen)}
                >
                    <span className="network-dot" style={{ background: network.color }} />
                    <span className="network-name">{network.name}</span>
                    <Icon name="chevronDown" size={16} />
                </button>

                {networkOpen && (
                    <div className="dropdown network-dropdown">
                        {networks.map(n => (
                            <button
                                key={n.id}
                                className={`dropdown-item ${n.id === activeNetworkId ? 'active' : ''}`}
                                onClick={() => { setNetwork(n.id); setNetworkOpen(false) }}
                            >
                                <span className="network-dot" style={{ background: n.color }} />
                                <span>{n.name}</span>
                                {n.id === activeNetworkId && <Icon name="check" size={16} />}
                            </button>
                        ))}
                    </div>
                )}
            </div>

            <div className="header-logo">
                <span className="logo-text">Cryplet</span>
            </div>

            <div className="header-right">
                <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
                    <div className="avatar">
                        {account?.name.charAt(0) || 'A'}
                    </div>
                </button>

                {menuOpen && (
                    <div className="dropdown menu-dropdown">
                        <button className="dropdown-item" onClick={() => { setView('settings'); setMenuOpen(false) }}>
                            <Icon name="settings" size={18} />
                            <span>Settings</span>
                        </button>
                        <button className="dropdown-item" onClick={() => { lock(); setMenuOpen(false) }}>
                            <Icon name="lock" size={18} />
                            <span>Lock Wallet</span>
                        </button>
                    </div>
                )}
            </div>
        </header>
    )
}
