import { useWalletStore } from '../../stores/walletStore'
import { useUIStore } from '../../stores/uiStore'
import { truncateAddress } from '../../utils/format'
import { Icon } from '../common/Icon'
import './BalanceCard.css'

interface BalanceCardProps {
    balance: string
    symbol: string
    usdValue: string
}

export function BalanceCard({ balance, symbol, usdValue }: BalanceCardProps) {
    const { getActiveAccount } = useWalletStore()
    const { showToast } = useUIStore()
    const account = getActiveAccount()

    const copyAddress = () => {
        if (account) {
            navigator.clipboard.writeText(account.address)
            showToast('Address copied!', 'success')
        }
    }

    return (
        <div className="balance-card">
            <button className="address-btn" onClick={copyAddress}>
                <span>{account ? truncateAddress(account.address, 6) : '---'}</span>
                <Icon name="copy" size={14} />
            </button>

            <div className="balance-amount">
                <span className="balance-value">{balance}</span>
                <span className="balance-symbol">{symbol}</span>
            </div>

            <div className="balance-usd">{usdValue}</div>
        </div>
    )
}
