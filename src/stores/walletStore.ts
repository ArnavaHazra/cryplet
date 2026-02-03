import { create } from 'zustand'
import type { Account, View } from '../types'
import { storage } from '../utils/storage'
import { generateMnemonic, deriveWallet, encrypt, decrypt, hashPassword } from '../utils/crypto'
import { generateId } from '../utils/format'

interface WalletStore {
    isInitialized: boolean
    isLocked: boolean
    accounts: Account[]
    activeAccountId: string | null
    activeNetworkId: string
    encryptedMnemonic: string | null
    currentView: View
    passwordHash: string | null
    tempMnemonic: string | null

    initialize: () => Promise<void>
    createWallet: (password: string) => Promise<string>
    importWallet: (mnemonic: string, password: string) => Promise<void>
    unlock: (password: string) => Promise<boolean>
    lock: () => void
    setView: (view: View) => void
    setNetwork: (networkId: string) => void
    setActiveAccount: (accountId: string) => void
    addAccount: (name: string) => Promise<void>
    getMnemonic: (password: string) => Promise<string | null>
    getActiveAccount: () => Account | null
    setTempMnemonic: (mnemonic: string | null) => void
    reset: () => Promise<void>
}

export const useWalletStore = create<WalletStore>((set, get) => ({
    isInitialized: false,
    isLocked: true,
    accounts: [],
    activeAccountId: null,
    activeNetworkId: 'ethereum',
    encryptedMnemonic: null,
    currentView: 'welcome',
    passwordHash: null,
    tempMnemonic: null,

    initialize: async () => {
        const data = await storage.get()
        if (data.isInitialized) {
            set({
                isInitialized: true,
                isLocked: true,
                accounts: data.accounts,
                activeAccountId: data.activeAccountId,
                activeNetworkId: data.activeNetworkId,
                encryptedMnemonic: data.encryptedMnemonic,
                currentView: 'unlock'
            })
        } else {
            set({ currentView: 'welcome' })
        }
    },

    createWallet: async (password: string) => {
        const mnemonic = get().tempMnemonic || generateMnemonic()
        const { address, privateKey } = deriveWallet(mnemonic, 0)

        const encryptedMnemonic = await encrypt(mnemonic, password)
        const encryptedPrivateKey = await encrypt(privateKey, password)
        const hash = await hashPassword(password)

        const account: Account = {
            id: generateId(),
            name: 'Account 1',
            address,
            encryptedPrivateKey
        }

        await storage.set({
            encryptedMnemonic,
            accounts: [account],
            activeAccountId: account.id,
            activeNetworkId: 'ethereum',
            isInitialized: true
        })

        set({
            isInitialized: true,
            isLocked: false,
            accounts: [account],
            activeAccountId: account.id,
            encryptedMnemonic,
            passwordHash: hash,
            currentView: 'home',
            tempMnemonic: null
        })

        return mnemonic
    },

    importWallet: async (mnemonic: string, password: string) => {
        const { address, privateKey } = deriveWallet(mnemonic.trim(), 0)

        const encryptedMnemonic = await encrypt(mnemonic.trim(), password)
        const encryptedPrivateKey = await encrypt(privateKey, password)
        const hash = await hashPassword(password)

        const account: Account = {
            id: generateId(),
            name: 'Account 1',
            address,
            encryptedPrivateKey
        }

        await storage.set({
            encryptedMnemonic,
            accounts: [account],
            activeAccountId: account.id,
            activeNetworkId: 'ethereum',
            isInitialized: true
        })

        set({
            isInitialized: true,
            isLocked: false,
            accounts: [account],
            activeAccountId: account.id,
            encryptedMnemonic,
            passwordHash: hash,
            currentView: 'home'
        })
    },

    unlock: async (password: string) => {
        const { encryptedMnemonic } = get()
        if (!encryptedMnemonic) return false

        try {
            await decrypt(encryptedMnemonic, password)
            const hash = await hashPassword(password)
            set({ isLocked: false, passwordHash: hash, currentView: 'home' })
            return true
        } catch {
            return false
        }
    },

    lock: () => {
        set({ isLocked: true, passwordHash: null, currentView: 'unlock' })
    },

    setView: (view: View) => set({ currentView: view }),

    setNetwork: async (networkId: string) => {
        set({ activeNetworkId: networkId })
        await storage.set({ activeNetworkId: networkId })
    },

    setActiveAccount: async (accountId: string) => {
        set({ activeAccountId: accountId })
        await storage.set({ activeAccountId: accountId })
    },

    addAccount: async (name: string) => {
        const { accounts, encryptedMnemonic, passwordHash } = get()
        if (!encryptedMnemonic || !passwordHash) return

        const password = '' // Would need to prompt for password
        const mnemonic = await decrypt(encryptedMnemonic, password)
        const { address, privateKey } = deriveWallet(mnemonic, accounts.length)
        const encryptedPrivateKey = await encrypt(privateKey, password)

        const account: Account = {
            id: generateId(),
            name: name || `Account ${accounts.length + 1}`,
            address,
            encryptedPrivateKey
        }

        const updatedAccounts = [...accounts, account]
        await storage.set({ accounts: updatedAccounts })
        set({ accounts: updatedAccounts })
    },

    getMnemonic: async (password: string) => {
        const { encryptedMnemonic } = get()
        if (!encryptedMnemonic) return null

        try {
            return await decrypt(encryptedMnemonic, password)
        } catch {
            return null
        }
    },

    getActiveAccount: () => {
        const { accounts, activeAccountId } = get()
        return accounts.find(a => a.id === activeAccountId) || null
    },

    setTempMnemonic: (mnemonic: string | null) => set({ tempMnemonic: mnemonic }),

    reset: async () => {
        await storage.clear()
        set({
            isInitialized: false,
            isLocked: true,
            accounts: [],
            activeAccountId: null,
            activeNetworkId: 'ethereum',
            encryptedMnemonic: null,
            currentView: 'welcome',
            passwordHash: null,
            tempMnemonic: null
        })
    }
}))
