import type { ReactNode } from 'react'
import { Header } from './Header'
import './Layout.css'

interface LayoutProps {
    children: ReactNode
    showHeader?: boolean
}

export function Layout({ children, showHeader = true }: LayoutProps) {
    return (
        <div className="layout">
            {showHeader && <Header />}
            <main className="layout-main">{children}</main>
        </div>
    )
}
