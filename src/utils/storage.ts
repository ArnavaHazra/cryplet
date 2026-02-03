const STORAGE_KEY = 'cryplet_wallet'

interface StorageData {
    encryptedMnemonic: string | null
    accounts: Array<{
        id: string
        name: string
        address: string
        encryptedPrivateKey: string
    }>
    activeAccountId: string | null
    activeNetworkId: string
    isInitialized: boolean
}

const defaultData: StorageData = {
    encryptedMnemonic: null,
    accounts: [],
    activeAccountId: null,
    activeNetworkId: 'ethereum',
    isInitialized: false
}

declare const chrome: {
    storage?: {
        local?: {
            get: (key: string, callback: (result: Record<string, StorageData>) => void) => void
            set: (data: Record<string, StorageData>, callback: () => void) => void
            remove: (key: string, callback: () => void) => void
        }
    }
} | undefined

export const storage = {
    async get(): Promise<StorageData> {
        try {
            if (typeof chrome !== 'undefined' && chrome?.storage?.local) {
                return new Promise((resolve) => {
                    chrome.storage!.local!.get(STORAGE_KEY, (result: Record<string, StorageData>) => {
                        resolve(result[STORAGE_KEY] || defaultData)
                    })
                })
            }
            const data = localStorage.getItem(STORAGE_KEY)
            return data ? JSON.parse(data) : defaultData
        } catch {
            return defaultData
        }
    },

    async set(data: Partial<StorageData>): Promise<void> {
        const current = await this.get()
        const updated = { ...current, ...data }

        if (typeof chrome !== 'undefined' && chrome?.storage?.local) {
            return new Promise((resolve) => {
                chrome.storage!.local!.set({ [STORAGE_KEY]: updated }, resolve)
            })
        }
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
    },

    async clear(): Promise<void> {
        if (typeof chrome !== 'undefined' && chrome?.storage?.local) {
            return new Promise((resolve) => {
                chrome.storage!.local!.remove(STORAGE_KEY, resolve)
            })
        }
        localStorage.removeItem(STORAGE_KEY)
    }
}
