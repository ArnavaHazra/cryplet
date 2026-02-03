import { QRCodeSVG } from 'qrcode.react'
import { useWalletStore } from '../stores/walletStore'
import { useUIStore } from '../stores/uiStore'
import { Layout } from '../components/layout/Layout'
import { Button } from '../components/common/Button'
import { Icon } from '../components/common/Icon'
import { truncateAddress } from '../utils/format'
import './Receive.css'

export function Receive() {
    const { setView, getActiveAccount } = useWalletStore()
    const { showToast } = useUIStore()
    const account = getActiveAccount()
    const address = account?.address || ''

    const copyAddress = () => {
        navigator.clipboard.writeText(address)
        showToast('Address copied!', 'success')
    }

    return (
        <Layout>
            <div className="receive-page">
                <div className="page-header">
                    <button className="back-btn" onClick={() => setView('home')}>
                        <Icon name="chevronLeft" size={20} />
                    </button>
                    <h1>Receive</h1>
                    <div style={{ width: 28 }} />
                </div>

                <div className="receive-content">
                    <div className="qr-container">
                        <QRCodeSVG
                            value={address}
                            size={180}
                            bgColor="transparent"
                            fgColor="currentColor"
                            level="M"
                        />
                    </div>

                    <p className="receive-info">
                        Scan this QR code or copy your address to receive tokens
                    </p>

                    <div className="address-display">
                        <span className="address-text">{truncateAddress(address, 10)}</span>
                        <button className="copy-btn" onClick={copyAddress}>
                            <Icon name="copy" size={16} />
                        </button>
                    </div>
                </div>

                <div className="receive-footer">
                    <Button fullWidth onClick={copyAddress} icon={<Icon name="copy" size={18} />}>
                        Copy Address
                    </Button>
                </div>
            </div>
        </Layout>
    )
}
