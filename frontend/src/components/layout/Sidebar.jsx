'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AuthClient } from '@/lib/auth-client'

export default function Sidebar({ onClose }) {
    const pathname = usePathname()
    const currentUser = AuthClient.getCurrentUser()

    const menuItems = [
        {
        name: 'Chat',
        href: '/dashboard/chat',
        icon: '💬',
        description: 'Asistente de estudio'
        }
    ]

    // Agregar opción de admin si el usuario es administrador
    if (currentUser && currentUser.rol === 'admin') {
        menuItems.push({
        name: 'Panel Admin',
        href: '/admin/dashboard',
        icon: '👑',
        description: 'Gestión de usuarios'
        })
    }

    return (
        <div className="h-full bg-dark text-light flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b border-dark-700">
            <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <span className="font-bold text-lg">S</span>
            </div>
            <div>
                <h2 className="text-lg font-bold">STUDYFETCH</h2>
                <p className="text-light-400 text-sm">San Marcos</p>
            </div>
            </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4">
            <ul className="space-y-2">
            {menuItems.map((item) => {
                const isActive = pathname === item.href
                return (
                <li key={item.name}>
                    <Link
                    href={item.href}
                    onClick={onClose}
                    className={`
                        flex items-center space-x-3 px-4 py-3 rounded-lg transition
                        ${isActive 
                        ? 'bg-primary text-white' 
                        : 'text-light-300 hover:bg-dark-700 hover:text-white'
                        }
                    `}
                    >
                    <span className="text-xl">{item.icon}</span>
                    <div className="flex-1">
                        <p className="font-medium">{item.name}</p>
                        {item.description && (
                        <p className={`text-xs ${isActive ? 'text-white/70' : 'text-light-400'}`}>
                            {item.description}
                        </p>
                        )}
                    </div>
                    </Link>
                </li>
                )
            })}
            </ul>

            {/* Info adicional */}
            <div className="mt-8 p-4 bg-dark-800 rounded-lg">
            <div className="flex items-start space-x-2">
                <span className="text-xl">💡</span>
                <div>
                <p className="text-sm font-semibold mb-1">Tip de estudio</p>
                <p className="text-xs text-light-400">
                    El historial de conversaciones está integrado en el chat. 
                    Haz clic en "Mostrar Historial" dentro del chat para verlo.
                </p>
                </div>
            </div>
            </div>
        </nav>

        {/* User info */}
        <div className="p-4 border-t border-dark-700">
            <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <span className="font-semibold">
                {currentUser ? currentUser.nombre.charAt(0).toUpperCase() : 'U'}
                </span>
            </div>
            <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">
                {currentUser ? currentUser.nombre : 'Usuario'}
                </p>
                <p className="text-xs text-light-400 truncate">
                {currentUser ? currentUser.email : 'No logueado'}
                </p>
            </div>
            </div>
        </div>
        </div>
    )
}