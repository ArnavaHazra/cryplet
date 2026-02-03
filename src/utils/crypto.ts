import { ethers } from 'ethers'

export const generateMnemonic = (): string => {
    const wallet = ethers.Wallet.createRandom()
    return wallet.mnemonic?.phrase || ''
}

export const deriveWallet = (mnemonic: string, index = 0): { address: string; privateKey: string } => {
    const path = `m/44'/60'/0'/0/${index}`
    const wallet = ethers.HDNodeWallet.fromPhrase(mnemonic, undefined, path)
    return {
        address: wallet.address,
        privateKey: wallet.privateKey
    }
}

export const validateMnemonic = (phrase: string): boolean => {
    try {
        ethers.Mnemonic.fromPhrase(phrase.trim())
        return true
    } catch {
        return false
    }
}

const deriveKey = async (password: string, salt: Uint8Array): Promise<CryptoKey> => {
    const encoder = new TextEncoder()
    const keyMaterial = await crypto.subtle.importKey(
        'raw',
        encoder.encode(password),
        'PBKDF2',
        false,
        ['deriveKey']
    )

    return crypto.subtle.deriveKey(
        { name: 'PBKDF2', salt: salt as unknown as BufferSource, iterations: 100000, hash: 'SHA-256' },
        keyMaterial,
        { name: 'AES-GCM', length: 256 },
        false,
        ['encrypt', 'decrypt']
    )
}

export const encrypt = async (data: string, password: string): Promise<string> => {
    const salt = crypto.getRandomValues(new Uint8Array(16))
    const iv = crypto.getRandomValues(new Uint8Array(12))
    const key = await deriveKey(password, salt)

    const encoder = new TextEncoder()
    const encrypted = await crypto.subtle.encrypt(
        { name: 'AES-GCM', iv: iv as unknown as BufferSource },
        key,
        encoder.encode(data)
    )

    const combined = new Uint8Array(salt.length + iv.length + encrypted.byteLength)
    combined.set(salt, 0)
    combined.set(iv, salt.length)
    combined.set(new Uint8Array(encrypted), salt.length + iv.length)

    return btoa(String.fromCharCode(...combined))
}

export const decrypt = async (encryptedData: string, password: string): Promise<string> => {
    const combined = Uint8Array.from(atob(encryptedData), c => c.charCodeAt(0))

    const salt = combined.slice(0, 16)
    const iv = combined.slice(16, 28)
    const data = combined.slice(28)

    const key = await deriveKey(password, salt)

    const decrypted = await crypto.subtle.decrypt(
        { name: 'AES-GCM', iv: iv as unknown as BufferSource },
        key,
        data
    )

    return new TextDecoder().decode(decrypted)
}

export const hashPassword = async (password: string): Promise<string> => {
    const encoder = new TextEncoder()
    const data = encoder.encode(password)
    const hash = await crypto.subtle.digest('SHA-256', data)
    return btoa(String.fromCharCode(...new Uint8Array(hash)))
}
