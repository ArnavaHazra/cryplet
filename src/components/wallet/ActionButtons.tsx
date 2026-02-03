import { Icon } from '../common/Icon'
import './ActionButtons.css'

interface ActionButtonsProps {
    onSend: () => void
    onReceive: () => void
}

export function ActionButtons({ onSend, onReceive }: ActionButtonsProps) {
    return (
        <div className="action-buttons">
            <button className="action-btn" onClick={onSend}>
                <div className="action-icon">
                    <Icon name="send" size={20} />
                </div>
                <span>Send</span>
            </button>

            <button className="action-btn" onClick={onReceive}>
                <div className="action-icon">
                    <Icon name="receive" size={20} />
                </div>
                <span>Receive</span>
            </button>

            <button className="action-btn" disabled>
                <div className="action-icon">
                    <Icon name="swap" size={20} />
                </div>
                <span>Swap</span>
            </button>
        </div>
    )
}
