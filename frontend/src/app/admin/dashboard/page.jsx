'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { AuthClient } from '@/lib/auth-client'

export default function AdminDashboard() {
    const [users, setUsers] = useState([])
    const [editingUser, setEditingUser] = useState(null)
    const [showEditModal, setShowEditModal] = useState(false)
    const [searchTerm, setSearchTerm] = useState('')
    const [filterRole, setFilterRole] = useState('all')
    const router = useRouter()
    const currentUser = AuthClient.getCurrentUser()

    useEffect(() => {
        // Verificar si es admin
        if (!currentUser || !AuthClient.isAdmin()) {
        alert('Acceso denegado. Solo administradores pueden acceder a esta página.')
        router.push('/dashboard/chat')
        return
        }

        loadUsers()
    }, [currentUser, router])

    const loadUsers = () => {
        const allUsers = AuthClient.getUsers()
        setUsers(allUsers)
    }

    const handleEdit = (user) => {
        setEditingUser({ ...user })
        setShowEditModal(true)
    }

    const handleSaveEdit = () => {
        if (!editingUser) return

        const result = AuthClient.updateUser(editingUser.id, editingUser)
        
        if (result.success) {
        alert('Usuario actualizado correctamente')
        loadUsers()
        setShowEditModal(false)
        setEditingUser(null)
        } else {
        alert('Error al actualizar: ' + result.error)
        }
    }

    const handleDelete = (userId, userName) => {
        if (userId === currentUser.id) {
        alert('No puedes eliminarte a ti mismo')
        return
        }

        if (confirm(`¿Estás seguro de eliminar al usuario "${userName}"?`)) {
        const result = AuthClient.deleteUser(userId)
        
        if (result.success) {
            alert('Usuario eliminado correctamente')
            loadUsers()
        } else {
            alert('Error al eliminar: ' + result.error)
        }
        }
    }

    const handleLogout = () => {
        AuthClient.logout()
        router.push('/auth/login')
    }

    // Filtrar usuarios
    const filteredUsers = users.filter(user => {
        const matchesSearch = user.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            user.email.toLowerCase().includes(searchTerm.toLowerCase())
        const matchesRole = filterRole === 'all' || user.rol === filterRole
        
        return matchesSearch && matchesRole
    })

    const stats = {
        total: users.length,
        admins: users.filter(u => u.rol === 'admin').length,
        users: users.filter(u => u.rol === 'user' || !u.rol).length
    }

    if (!currentUser || !AuthClient.isAdmin()) {
        return null
    }

    return (
        <div className="min-h-screen bg-light">
        {/* Header */}
        <header className="bg-dark text-light py-4 px-6 shadow-lg">
            <div className="container mx-auto flex justify-between items-center">
            <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <span className="font-bold">A</span>
                </div>
                <div>
                <h1 className="text-xl font-bold">Panel de Administración</h1>
                <p className="text-sm text-light-400">STUDYFETCH</p>
                </div>
            </div>
            <div className="flex items-center space-x-4">
                <button
                onClick={() => router.push('/dashboard/chat')}
                className="bg-primary hover:bg-primary-600 text-white px-4 py-2 rounded-lg transition"
                >
                Ir al Chat
                </button>
                <button
                onClick={handleLogout}
                className="border border-light-300 hover:bg-light-200 text-light px-4 py-2 rounded-lg transition"
                >
                Cerrar Sesión
                </button>
            </div>
            </div>
        </header>

        <div className="container mx-auto py-8 px-6">
            {/* Estadísticas */}
            <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-2xl shadow-md border border-light-300">
                <div className="flex items-center justify-between">
                <div>
                    <p className="text-dark-600 text-sm font-medium">Total Usuarios</p>
                    <p className="text-3xl font-bold text-dark mt-1">{stats.total}</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-2xl">👥</span>
                </div>
                </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md border border-light-300">
                <div className="flex items-center justify-between">
                <div>
                    <p className="text-dark-600 text-sm font-medium">Administradores</p>
                    <p className="text-3xl font-bold text-dark mt-1">{stats.admins}</p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                    <span className="text-2xl">👑</span>
                </div>
                </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md border border-light-300">
                <div className="flex items-center justify-between">
                <div>
                    <p className="text-dark-600 text-sm font-medium">Usuarios Estándar</p>
                    <p className="text-3xl font-bold text-dark mt-1">{stats.users}</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-2xl">👤</span>
                </div>
                </div>
            </div>
            </div>

            {/* Filtros y búsqueda */}
            <div className="bg-white p-6 rounded-2xl shadow-md border border-light-300 mb-6">
            <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                <input
                    type="text"
                    placeholder="Buscar por nombre o email..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full px-4 py-3 border border-light-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                />
                </div>
                <select
                value={filterRole}
                onChange={(e) => setFilterRole(e.target.value)}
                className="px-4 py-3 border border-light-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                <option value="all">Todos los roles</option>
                <option value="admin">Solo Administradores</option>
                <option value="user">Solo Usuarios</option>
                </select>
            </div>
            </div>

            {/* Tabla de usuarios */}
            <div className="bg-white rounded-2xl shadow-md border border-light-300 overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full">
                <thead className="bg-dark text-light">
                    <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold">ID</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">Nombre</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">Email</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">Rol</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">Fecha Registro</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">Acciones</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-light-300">
                    {filteredUsers.length === 0 ? (
                    <tr>
                        <td colSpan="6" className="px-6 py-12 text-center text-dark-400">
                        No se encontraron usuarios
                        </td>
                    </tr>
                    ) : (
                    filteredUsers.map((user) => (
                        <tr key={user.id} className="hover:bg-light-50 transition">
                        <td className="px-6 py-4 text-sm text-dark-600">{user.id}</td>
                        <td className="px-6 py-4">
                            <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-semibold">
                                {user.nombre.charAt(0).toUpperCase()}
                            </div>
                            <span className="font-medium text-dark">{user.nombre}</span>
                            </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-dark-600">{user.email}</td>
                        <td className="px-6 py-4">
                            <span className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${
                            user.rol === 'admin' 
                                ? 'bg-purple-100 text-purple-800' 
                                : 'bg-green-100 text-green-800'
                            }`}>
                            {user.rol === 'admin' ? '👑 Admin' : '👤 Usuario'}
                            </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-dark-600">
                            {new Date(user.fecha_registro).toLocaleDateString('es-PE')}
                        </td>
                        <td className="px-6 py-4">
                            <div className="flex space-x-2">
                            <button
                                onClick={() => handleEdit(user)}
                                className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm transition"
                            >
                                Editar
                            </button>
                            <button
                                onClick={() => handleDelete(user.id, user.nombre)}
                                disabled={user.id === currentUser.id}
                                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm transition disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Eliminar
                            </button>
                            </div>
                        </td>
                        </tr>
                    ))
                    )}
                </tbody>
                </table>
            </div>
            </div>
        </div>

        {/* Modal de Edición */}
        {showEditModal && editingUser && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl p-8 max-w-md w-full">
                <h2 className="text-2xl font-bold text-dark mb-6">Editar Usuario</h2>
                
                <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-dark mb-2">Nombre</label>
                    <input
                    type="text"
                    value={editingUser.nombre}
                    onChange={(e) => setEditingUser({...editingUser, nombre: e.target.value})}
                    className="w-full px-4 py-3 border border-light-300 rounded-lg focus:ring-2 focus:ring-primary"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-dark mb-2">Email</label>
                    <input
                    type="email"
                    value={editingUser.email}
                    onChange={(e) => setEditingUser({...editingUser, email: e.target.value})}
                    className="w-full px-4 py-3 border border-light-300 rounded-lg focus:ring-2 focus:ring-primary"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-dark mb-2">Rol</label>
                    <select
                    value={editingUser.rol || 'user'}
                    onChange={(e) => setEditingUser({...editingUser, rol: e.target.value})}
                    className="w-full px-4 py-3 border border-light-300 rounded-lg focus:ring-2 focus:ring-primary"
                    >
                    <option value="user">Usuario</option>
                    <option value="admin">Administrador</option>
                    </select>
                </div>
                </div>

                <div className="flex space-x-4 mt-6">
                <button
                    onClick={handleSaveEdit}
                    className="flex-1 bg-primary hover:bg-primary-600 text-white py-3 rounded-lg font-semibold transition"
                >
                    Guardar
                </button>
                <button
                    onClick={() => {
                    setShowEditModal(false)
                    setEditingUser(null)
                    }}
                    className="flex-1 border border-light-300 hover:bg-light-200 text-dark py-3 rounded-lg font-semibold transition"
                >
                    Cancelar
                </button>
                </div>
            </div>
            </div>
        )}
        </div>
    )
}