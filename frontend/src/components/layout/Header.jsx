'use client'
import { useRouter } from 'next/navigation'
import { AuthService } from '@/lib/auth'


export default function Header({ onMenuClick }) {
    const router = useRouter()

    const handleLogout = () => {
        // Aquí iría la lógica de logout
        AuthService.logout()
        router.push('/auth/login')
    }

    return (
        <header className="bg-white shadow-sm border-b border-light-300">
        <div className="flex items-center justify-between px-6 py-4">
            {/* Botón menú móvil */}
            <button
            onClick={onMenuClick}
            className="lg:hidden p-2 rounded-md text-dark hover:bg-light-200 transition"
            >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            </button>

            {/* Título */}
            <div className="flex-1 lg:flex-none">
            <h1 className="text-xl font-bold text-dark">STUDYFETCH</h1>
            </div>

            {/* User menu */}
            <div className="flex items-center space-x-4">
            <button
                onClick={handleLogout}
                className="bg-primary text-light px-4 py-2 rounded-lg hover:bg-primary-600 transition font-semibold"
            >
                Cerrar Sesión
            </button>
            </div>
        </div>
        </header>
    )
}