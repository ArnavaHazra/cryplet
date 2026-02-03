import { useState } from 'react'
import { useWalletStore } from '../stores/walletStore'
import { getNetwork } from '../utils/networks'
import { Layout } from '../components/layout/Layout'
import { BalanceCard } from '../components/wallet/BalanceCard'
import { ActionButtons } from '../components/wallet/ActionButtons'
import { AssetList } from '../components/wallet/AssetList'
import { ActivityList } from '../components/wallet/ActivityList'
import type { Token, Transaction } from '../types'
import './Home.css'

export function Home() {
    const { setView, activeNetworkId } = useWalletStore()
    const [tab, setTab] = useState<'assets' | 'activity'>('assets')
    const network = getNetwork(activeNetworkId)

    const tokens: Token[] = [
        { symbol: network.symbol, name: network.name, balance: '0', usdValue: '0' }
    ]

    const transactions: Transaction[] = []

    return (
        <Layout>
            <div className="home">
                <BalanceCard
                    balance="0.00"
                    symbol={network.symbol}
                    usdValue="$0.00"
                />

                <ActionButtons
                    onSend={() => setView('send')}
                    onReceive={() => setView('receive')}
                />

                <div className="home-tabs">
                    <button
                        className={`tab ${tab === 'assets' ? 'active' : ''}`}
                        onClick={() => setTab('assets')}
                    >
                        Assets
                    </button>
                    <button
                        className={`tab ${tab === 'activity' ? 'active' : ''}`}
                        onClick={() => setTab('activity')}
                    >
                        Activity
                    </button>
                </div>

                {tab === 'assets' ? (
                    <AssetList tokens={tokens} />
                ) : (
                    <ActivityList transactions={transactions} />
                )}
            </div>
        </Layout>
    )
}
