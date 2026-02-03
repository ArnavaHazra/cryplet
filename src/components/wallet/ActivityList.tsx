import type { Transaction } from '../../types'
import { truncateAddress, formatDate } from '../../utils/format'
import { Icon } from '../common/Icon'
import './ActivityList.css'

interface ActivityListProps {
    transactions: Transaction[]
}

export function ActivityList({ transactions }: ActivityListProps) {
    return (
        <div className="activity-list">
            <div className="activity-header">
                <span>Activity</span>
            </div>

            <div className="activity-items">
                {transactions.map(tx => (
                    <div key={tx.id} className="activity-item">
                        <div className={`activity-icon ${tx.type}`}>
                            <Icon name={tx.type === 'receive' ? 'receive' : 'send'} size={18} />
                        </div>
                        <div className="activity-info">
                            <span className="activity-type">
                                {tx.type === 'receive' ? 'Received' : 'Sent'}
                            </span>
                            <span className="activity-address">
                                {tx.type === 'receive'
                                    ? `From ${truncateAddress(tx.from || '')}`
                                    : `To ${truncateAddress(tx.to || '')}`
                                }
                            </span>
                        </div>
                        <div className="activity-right">
                            <span className={`activity-amount ${tx.type}`}>
                                {tx.type === 'receive' ? '+' : '-'}{tx.amount} {tx.symbol}
                            </span>
                            <span className="activity-time">{formatDate(tx.timestamp)}</span>
                        </div>
                    </div>
                ))}

                {transactions.length === 0 && (
                    <div className="activity-empty">No activity yet</div>
                )}
            </div>
        </div>
    )
}
