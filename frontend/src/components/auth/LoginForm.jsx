'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { AuthClient } from '@/lib/auth-client'

export default function LoginForm() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState('')
    const router = useRouter()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setIsLoading(true)

        try {
            const result = await AuthClient.loginUser(email, password)

            if (result.success) {
                router.push('/dashboard/chat')
            } else {
                setError(result.error || 'Error en el login')
            }
        } catch (error) {
        console.error('Login error:', error)
        setError('Error de conexión con el servidor')
        } finally {
        setIsLoading(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="mt-8 space-y-6 bg-white p-8 rounded-2xl shadow-lg">
        {/* Mensaje de error */}
        {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
            {error}
            </div>
        )}

        <div>
            <label htmlFor="email" className="block text-sm font-medium text-dark mb-2">
            Correo Electrónico
            </label>
            <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 border border-light-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition"
            placeholder="tucorreo@gmail.com"
            />
        </div>

        <div>
            <label htmlFor="password" className="block text-sm font-medium text-dark mb-2">
            Contraseña
            </label>
            <input
            id="password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 border border-light-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition"
            placeholder="Tu contraseña"
            />
        </div>

        {/* Credenciales de prueba */}
        <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600 font-semibold">Credenciales de prueba:</p>
            <p className="text-sm text-gray-600">demo@gmail.com / password123</p>
        </div>

        <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-primary text-light py-3 px-4 rounded-lg font-semibold hover:bg-primary-600 focus:ring-2 focus:ring-primary focus:ring-offset-2 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
            {isLoading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
        </button>
        </form>
    )
}



/*'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function LoginForm() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const router = useRouter()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setIsLoading(true)

        try {
        // Simulación de login - reemplazar con API real
        const response = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        })

        if (response.ok) {
            router.push('/dashboard/chat')
        } else {
            alert('Error en el login')
        }
        } catch (error) {
        console.error('Login error:', error)
        alert('Error en el servidor')
        } finally {
        setIsLoading(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="mt-8 space-y-6 bg-white p-8 rounded-2xl shadow-lg">
        <div>
            <label htmlFor="email" className="block text-sm font-medium text-dark mb-2">
            Correo Electrónico
            </label>
            <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 border border-light-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition"
            placeholder="tu@email.com"
            />
        </div>

        <div>
            <label htmlFor="password" className="block text-sm font-medium text-dark mb-2">
            Contraseña
            </label>
            <input
            id="password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 border border-light-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition"
            placeholder="Tu contraseña"
            />
        </div>

        <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-primary text-light py-3 px-4 rounded-lg font-semibold hover:bg-primary-600 focus:ring-2 focus:ring-primary focus:ring-offset-2 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
            {isLoading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
        </button>
        </form>
    )
}*/