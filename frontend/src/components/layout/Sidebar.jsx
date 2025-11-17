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
        icon: '💬'
        },
        {
        name: 'Historial',
        href: '/dashboard/history', 
        icon: '📚'
        }
    ]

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
                    <span className="font-medium">{item.name}</span>
                    </Link>
                </li>
                )
            })}
            </ul>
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