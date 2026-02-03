import { useUIStore } from '../../stores/uiStore'
import { Icon } from './Icon'
import './Toast.css'

export function ToastContainer() {
    const { toasts, removeToast } = useUIStore()

    return (
        <div className="toast-container">
            {toasts.map(toast => (
                <div key={toast.id} className={`toast toast-${toast.type}`}>
                    <Icon
                        name={toast.type === 'success' ? 'check' : toast.type === 'error' ? 'warning' : 'info'}
                        size={18}
                    />
                    <span>{toast.message}</span>
                    <button className="toast-close" onClick={() => removeToast(toast.id)}>
                        <Icon name="close" size={14} />
                    </button>
                </div>
            ))}
        </div>
    )
}
