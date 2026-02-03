export interface Account {
    id: string
    name: string
    address: string
    encryptedPrivateKey: string
}

export interface Network {
    id: string
    name: string
    rpcUrl: string
    chainId: number
    symbol: string
    explorer: string
    color: string
}

export interface Token {
    symbol: string
    name: string
    balance: string
    usdValue: string
    icon?: string
    address?: string
}

export interface Transaction {
    id: string
    type: 'send' | 'receive' | 'swap'
    amount: string
    symbol: string
    to?: string
    from?: string
    timestamp: number
    status: 'pending' | 'confirmed' | 'failed'
    hash: string
}

export interface WalletState {
    isInitialized: boolean
    isLocked: boolean
    accounts: Account[]
    activeAccountId: string | null
    activeNetworkId: string
    encryptedMnemonic: string | null
}

export type View =
    | 'welcome'
    | 'create'
    | 'import'
    | 'set-password'
    | 'unlock'
    | 'home'
    | 'send'
    | 'receive'
    | 'settings'
    | 'reveal-phrase'
