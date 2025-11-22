export default function DashboardLayout({ children }) {
    return <>{children}</>
}
/*'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react';
import { AuthClient } from '@/lib/auth-client'
import { AuthService } from '@/lib/auth'
import Header from '@/components/layout/Header'
//import Sidebar from '@/components/layout/Sidebar'
import NewSidebar from '@/components/layout/NewSidebar'

export default function DashboardLayout({ children }) {
    const [sidebarOpen, setSidebarOpen] = useState(false)
    const [isLoading, setIsLoading] = useState(true)
    const router = useRouter()

    useEffect(() => {
    // Verificar si el usuario está autenticado
    const currentUser = AuthClient.getCurrentUser()
    console.log('Usuario actual (cliente):', currentUser)
    
    if (!currentUser) {
        console.log('No hay usuario, redirigiendo a login...')
        router.push('/auth/login')
        } else {
        console.log('Usuario autenticado:', currentUser.email)
        setIsLoading(false)
        }
    }, [router])

    if (isLoading) {
        return (
        <div className="min-h-screen bg-light flex items-center justify-center">
            <div className="text-center">
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-dark">Verificando autenticación...</p>
            </div>
        </div>
        )
    }
    
    return (
        <div className="min-h-screen bg-light">
        {}
        {sidebarOpen && (
            <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
            />
        )}
        
        {}
        <div className={`
            fixed inset-y-0 left-0 z-50 w-64 bg-dark transform transition-transform duration-300 ease-in-out
            ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static lg:inset-0
        `}>
            <NewSidebar onClose={() => setSidebarOpen(false)} />
        </div>

        {}
        <div className="lg:ml-64">
            <Header onMenuClick={() => setSidebarOpen(true)} />
            <main className="p-6">
            {children}
            </main>
        </div>
        </div>
    )
}*/