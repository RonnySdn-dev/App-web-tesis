'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

export default function CleanPage() {
    const [status, setStatus] = useState('Limpiando...')
    const router = useRouter()

    useEffect(() => {
        const cleanData = () => {
        try {
            // Limpiar todo
            localStorage.removeItem('studyfetch_users')
            localStorage.removeItem('studyfetch_current_user')
            
            setStatus('Datos limpiados correctamente')
            
            // Redirigir después de 2 segundos
            setTimeout(() => {
            router.push('/auth/register')
            }, 2000)
            
        } catch (error) {
            setStatus('Error limpiando datos')
            console.error('Error:', error)
        }
        }

        cleanData()
    }, [router])

    return (
        <div className="min-h-screen bg-light flex items-center justify-center">
        <div className="text-center">
            <h1 className="text-2xl font-bold text-primary mb-4">🧹 Limpiando Datos</h1>
            <p className="text-dark">{status}</p>
            {status.includes('✅') && (
            <p className="text-sm text-gray-600 mt-2">Redirigiendo al registro...</p>
            )}
        </div>
        </div>
    )
}