import type { Network } from '../types'

export const networks: Network[] = [
    {
        id: 'ethereum',
        name: 'Ethereum',
        rpcUrl: 'https://eth.llamarpc.com',
        chainId: 1,
        symbol: 'ETH',
        explorer: 'https://etherscan.io',
        color: '#627EEA'
    },
    {
        id: 'sepolia',
        name: 'Sepolia',
        rpcUrl: 'https://rpc.sepolia.org',
        chainId: 11155111,
        symbol: 'ETH',
        explorer: 'https://sepolia.etherscan.io',
        color: '#CFB5F0'
    },
    {
        id: 'polygon',
        name: 'Polygon',
        rpcUrl: 'https://polygon-rpc.com',
        chainId: 137,
        symbol: 'MATIC',
        explorer: 'https://polygonscan.com',
        color: '#8247E5'
    },
    {
        id: 'bsc',
        name: 'BNB Chain',
        rpcUrl: 'https://bsc-dataseed.binance.org',
        chainId: 56,
        symbol: 'BNB',
        explorer: 'https://bscscan.com',
        color: '#F0B90B'
    }
]

export const getNetwork = (id: string): Network =>
    networks.find(n => n.id === id) || networks[0]
