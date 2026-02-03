import type { Token } from '../../types'
import { formatBalance, formatUsd } from '../../utils/format'
import './AssetList.css'

interface AssetListProps {
    tokens: Token[]
}

export function AssetList({ tokens }: AssetListProps) {
    return (
        <div className="asset-list">
            <div className="asset-list-header">
                <span>Assets</span>
            </div>

            <div className="asset-items">
                {tokens.map((token, i) => (
                    <div key={i} className="asset-item">
                        <div className="asset-icon">
                            {token.icon || token.symbol.charAt(0)}
                        </div>
                        <div className="asset-info">
                            <span className="asset-name">{token.name}</span>
                            <span className="asset-balance">
                                {formatBalance(token.balance)} {token.symbol}
                            </span>
                        </div>
                        <div className="asset-value">{formatUsd(token.usdValue)}</div>
                    </div>
                ))}

                {tokens.length === 0 && (
                    <div className="asset-empty">No tokens found</div>
                )}
            </div>
        </div>
    )
}
