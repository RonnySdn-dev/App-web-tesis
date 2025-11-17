'use client'
import Link from 'next/link'
import RegisterForm from '@/components/auth/RegisterForm'

export default function RegisterPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-light to-light-200 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
            {/* Header */}
            <div className="text-center">
            <Link href="/" className="inline-flex items-center space-x-2 mb-8">
                <div className="w-10 h-10 bg-primary rounded-full"></div>
                <span className="text-2xl font-bold text-dark">STUDYFETCH</span>
            </Link>
            <h2 className="text-3xl font-bold text-dark">Crear Cuenta</h2>
            <p className="mt-2 text-dark-600">Regístrate para empezar a prepararte</p>
            </div>

            {/* Register Form */}
            <RegisterForm />

            {/* Login link */}
            <div className="text-center">
            <p className="text-dark-600">
                ¿Ya tienes una cuenta?{' '}
                <Link href="/auth/login" className="text-primary hover:text-primary-600 font-semibold">
                Inicia sesión aquí
                </Link>
            </p>
            </div>
        </div>
        </div>
    )
}