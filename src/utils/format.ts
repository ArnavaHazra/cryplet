export const truncateAddress = (address: string, chars = 4): string =>
    `${address.slice(0, chars + 2)}...${address.slice(-chars)}`

export const formatBalance = (balance: string, decimals = 4): string => {
    const num = parseFloat(balance)
    if (num === 0) return '0'
    if (num < 0.0001) return '<0.0001'
    return num.toFixed(decimals).replace(/\.?0+$/, '')
}

export const formatUsd = (value: string | number): string => {
    const num = typeof value === 'string' ? parseFloat(value) : value
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(num)
}

export const formatDate = (timestamp: number): string => {
    const date = new Date(timestamp)
    const now = new Date()
    const diff = now.getTime() - date.getTime()

    if (diff < 60000) return 'Just now'
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`

    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

export const generateId = (): string =>
    Math.random().toString(36).substring(2) + Date.now().toString(36)
