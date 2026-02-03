import { create } from 'zustand'

interface Toast {
    id: string
    message: string
    type: 'success' | 'error' | 'info'
}

interface UIStore {
    isLoading: boolean
    toasts: Toast[]
    modalOpen: string | null

    setLoading: (loading: boolean) => void
    showToast: (message: string, type?: Toast['type']) => void
    removeToast: (id: string) => void
    openModal: (modalId: string) => void
    closeModal: () => void
}

export const useUIStore = create<UIStore>((set, get) => ({
    isLoading: false,
    toasts: [],
    modalOpen: null,

    setLoading: (loading: boolean) => set({ isLoading: loading }),

    showToast: (message: string, type: Toast['type'] = 'info') => {
        const id = Math.random().toString(36).substring(7)
        set(state => ({ toasts: [...state.toasts, { id, message, type }] }))
        setTimeout(() => get().removeToast(id), 3000)
    },

    removeToast: (id: string) => {
        set(state => ({ toasts: state.toasts.filter(t => t.id !== id) }))
    },

    openModal: (modalId: string) => set({ modalOpen: modalId }),
    closeModal: () => set({ modalOpen: null })
}))
