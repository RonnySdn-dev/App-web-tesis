'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { AuthClient } from '@/lib/auth-client'

export default function RegisterForm() {
    const [formData, setFormData] = useState({
        nombre: '',
        apellido: '',
        email: '',
        telefono: '',
        sexo: '',
        contrasena: '',
        confirmarContrasena: ''
    })
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState('')
    const router = useRouter()

    const handleChange = (e) => {
        setFormData({
        ...formData,
        [e.target.name]: e.target.value
        })
        // Limpiar error cuando el usuario empiece a escribir
        if (error) setError('')
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        
        // Validaciones del frontend
        if (formData.contrasena !== formData.confirmarContrasena) {
        setError('Las contraseñas no coinciden')
        return
        }

        if (!formData.email.includes('@gmail.com')) {
        setError('Por favor usa un correo de Gmail (ejemplo: tuemail@gmail.com)')
        return
        }

        if (formData.contrasena.length < 6) {
        setError('La contraseña debe tener al menos 6 caracteres')
        return
        }

        setIsLoading(true)

        try {

        const result = await AuthClient.registerUser(formData)

        if (result.success) {
            alert('¡Registro exitoso! Ahora puedes iniciar sesión.')
                router.push('/auth/login')
            } else {
                setError(data.error || 'Error en el registro')
            }
        } catch (error) {
        console.error('Register error:', error)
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

        <div className="grid grid-cols-2 gap-4">
            <div>
            <label htmlFor="nombre" className="block text-sm font-medium text-dark mb-2">
                Nombre *
            </label>
            <input
                id="nombre"
                name="nombre"
                type="text"
                required
                value={formData.nombre}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-light-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition"
                placeholder="Tu nombre"
            />
            </div>

            <div>
            <label htmlFor="apellido" className="block text-sm font-medium text-dark mb-2">
                Apellido *
            </label>
            <input
                id="apellido"
                name="apellido"
                type="text"
                required
                value={formData.apellido}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-light-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition"
                placeholder="Tu apellido"
            />
            </div>
        </div>

        <div>
            <label htmlFor="email" className="block text-sm font-medium text-dark mb-2">
            Correo Gmail *
            </label>
            <input
            id="email"
            name="email"
            type="email"
            required
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-light-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition"
            placeholder="tucorreo@gmail.com"
            />
            <p className="text-sm text-gray-500 mt-1">Solo se aceptan correos de Gmail</p>
        </div>

        <div>
            <label htmlFor="telefono" className="block text-sm font-medium text-dark mb-2">
            Teléfono (Opcional)
            </label>
            <input
            id="telefono"
            name="telefono"
            type="tel"
            value={formData.telefono}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-light-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition"
            placeholder="+51 XXX XXX XXX"
            />
        </div>

        <div>
            <label htmlFor="sexo" className="block text-sm font-medium text-dark mb-2">
            Sexo *
            </label>
            <select
            id="sexo"
            name="sexo"
            required
            value={formData.sexo}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-light-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition"
            >
            <option value="">Seleccionar</option>
            <option value="masculino">Masculino</option>
            <option value="femenino">Femenino</option>
            <option value="otro">Otro</option>
            </select>
        </div>

        <div>
            <label htmlFor="contrasena" className="block text-sm font-medium text-dark mb-2">
            Contraseña *
            </label>
            <input
            id="contrasena"
            name="contrasena"
            type="password"
            required
            value={formData.contrasena}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-light-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition"
            placeholder="Mínimo 6 caracteres"
            minLength="6"
            />
        </div>

        <div>
            <label htmlFor="confirmarContrasena" className="block text-sm font-medium text-dark mb-2">
            Confirmar Contraseña *
            </label>
            <input
            id="confirmarContrasena"
            name="confirmarContrasena"
            type="password"
            required
            value={formData.confirmarContrasena}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-light-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition"
            placeholder="Repite tu contraseña"
            />
        </div>

        <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-primary text-light py-3 px-4 rounded-lg font-semibold hover:bg-primary-600 focus:ring-2 focus:ring-primary focus:ring-offset-2 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
            {isLoading ? 'Creando cuenta...' : 'Crear Cuenta'}
        </button>
        </form>
    )
}



/*'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function RegisterForm() {
    const [formData, setFormData] = useState({
        nombre: '',
        apellido: '',
        email: '',
        telefono: '',
        sexo: '',
        contrasena: '',
        confirmarContrasena: ''
    })
    const [isLoading, setIsLoading] = useState(false)
    const router = useRouter()

    const handleChange = (e) => {
        setFormData({
        ...formData,
        [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        
        if (formData.contrasena !== formData.confirmarContrasena) {
        alert('Las contraseñas no coinciden')
        return
        }

        setIsLoading(true)

        try {
        const response = await fetch('/api/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
        })

        const data = await response.json()

        if (response.ok) {
            router.push('/dashboard/chat')
        } else {
            alert(data.error || 'Error en el registro')
        }
        } catch (error) {
        console.error('Register error:', error)
        alert('Error en el servidor')
        } finally {
        setIsLoading(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="mt-8 space-y-6 bg-white p-8 rounded-2xl shadow-lg">
        <div className="grid grid-cols-2 gap-4">
            <div>
            <label htmlFor="nombre" className="block text-sm font-medium text-dark mb-2">
                Nombre
            </label>
            <input
                id="nombre"
                name="nombre"
                type="text"
                required
                value={formData.nombre}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-light-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition"
                placeholder="Tu nombre"
            />
            </div>

            <div>
            <label htmlFor="apellido" className="block text-sm font-medium text-dark mb-2">
                Apellido
            </label>
            <input
                id="apellido"
                name="apellido"
                type="text"
                required
                value={formData.apellido}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-light-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition"
                placeholder="Tu apellido"
            />
            </div>
        </div>

        <div>
            <label htmlFor="email" className="block text-sm font-medium text-dark mb-2">
            Correo Electrónico
            </label>
            <input
            id="email"
            name="email"
            type="email"
            required
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-light-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition"
            placeholder="tu@email.com"
            />
        </div>

        <div>
            <label htmlFor="telefono" className="block text-sm font-medium text-dark mb-2">
            Teléfono (Opcional)
            </label>
            <input
            id="telefono"
            name="telefono"
            type="tel"
            value={formData.telefono}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-light-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition"
            placeholder="+51 XXX XXX XXX"
            />
        </div>

        <div>
            <label htmlFor="sexo" className="block text-sm font-medium text-dark mb-2">
            Sexo
            </label>
            <select
            id="sexo"
            name="sexo"
            required
            value={formData.sexo}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-light-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition"
            >
            <option value="">Seleccionar</option>
            <option value="masculino">Masculino</option>
            <option value="femenino">Femenino</option>
            <option value="otro">Otro</option>
            </select>
        </div>

        <div>
            <label htmlFor="contrasena" className="block text-sm font-medium text-dark mb-2">
            Contraseña
            </label>
            <input
            id="contrasena"
            name="contrasena"
            type="password"
            required
            value={formData.contrasena}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-light-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition"
            placeholder="Mínimo 8 caracteres"
            />
        </div>

        <div>
            <label htmlFor="confirmarContrasena" className="block text-sm font-medium text-dark mb-2">
            Confirmar Contraseña
            </label>
            <input
            id="confirmarContrasena"
            name="confirmarContrasena"
            type="password"
            required
            value={formData.confirmarContrasena}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-light-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition"
            placeholder="Repite tu contraseña"
            />
        </div>

        <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-primary text-light py-3 px-4 rounded-lg font-semibold hover:bg-primary-600 focus:ring-2 focus:ring-primary focus:ring-offset-2 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
            {isLoading ? 'Creando cuenta...' : 'Crear Cuenta'}
        </button>
        </form>
    )
}*/