'use client'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function HistoryPage() {
    const router = useRouter()

    useEffect(() => {
        // Redirigir al chat donde está el historial integrado
        router.push('/dashboard/chat')
    }, [router])

    return (
        <div className="flex items-center justify-center h-screen">
        <div className="text-center">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-dark">Redirigiendo al chat...</p>
        </div>
        </div>
    )
}