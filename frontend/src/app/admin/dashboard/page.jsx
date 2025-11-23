'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { AuthClient } from '@/lib/auth-client'
import { PracticeClient } from '@/lib/practice-client'  // ← NUEVO IMPORT

export default function AdminDashboard() {
    const [users, setUsers] = useState([])
    const [editingUser, setEditingUser] = useState(null)
    const [showEditModal, setShowEditModal] = useState(false)
    const [searchTerm, setSearchTerm] = useState('')
    const [filterRole, setFilterRole] = useState('all')
    // ========== NUEVO ESTADO PARA HISTORIAL DE NOTAS ==========
    const [showScoresModal, setShowScoresModal] = useState(false)
    const [selectedUserScores, setSelectedUserScores] = useState(null)
    const [selectedUserInfo, setSelectedUserInfo] = useState(null)
    // ==========================================================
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

    // ========== NUEVA FUNCIÓN: VER HISTORIAL DE NOTAS ==========
    const handleViewScores = (user) => {
        const results = PracticeClient.getResults(user.id)
        const stats = PracticeClient.getStatistics(user.id)
        
        setSelectedUserInfo(user)
        setSelectedUserScores({ results, stats })
        setShowScoresModal(true)
    }

    const formatDate = (dateString) => {
        const date = new Date(dateString)
        return date.toLocaleDateString('es-PE', { 
        day: '2-digit', 
        month: 'short', 
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
        })
    }

    const getScoreColor = (score) => {
        if (score <= 10) return 'text-red-600 bg-red-100'
        if (score <= 16) return 'text-orange-600 bg-orange-100'
        return 'text-green-600 bg-green-100'
    }

    const getScoreEmoji = (score) => {
        if (score <= 10) return '🔴'
        if (score <= 16) return '🟠'
        return '🟢'
    }
    // ===========================================================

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
        <header className="bg-dark text-light py-4 px-6 shadow-lg sticky top-0 z-50">
            <div className="container mx-auto flex justify-between items-center">
                <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                    <span className="font-bold text-lg">
                    {currentUser?.nombre?.charAt(0).toUpperCase() || 'A'}
                    </span>
                </div>
                <div>
                    <h1 className="text-xl font-bold">Panel de Administración</h1>
                    <p className="text-sm text-light-400">
                    {currentUser?.nombre} • STUDYFETCH
                    </p>
                </div>
                </div>
                
                <div className="flex items-center space-x-4">
                {/* Perfil del admin actual */}
                <div className="hidden lg:flex items-center space-x-3 px-4 py-2 bg-dark-800 rounded-lg border border-dark-700">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                    <span className="font-semibold text-sm">
                        {currentUser?.nome?.charAt(0).toUpperCase() || 'A'}
                    </span>
                    </div>
                    <div className="text-left">
                    <p className="text-sm font-medium">{currentUser?.nombre}</p>
                    <p className="text-xs text-light-400">{currentUser?.email}</p>
                    </div>
                </div>
                
                {/* Botón Ir al Chat */}
                <button
                    onClick={() => {
                    console.log('Navegando a /dashboard/chat')
                    router.push('/dashboard/chat')
                    }}
                    className="bg-primary hover:bg-primary-600 text-white px-4 py-2 rounded-lg transition font-semibold flex items-center gap-2"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                    <span>Ir al Chat</span>
                </button>
                
                {/* Botón Cerrar Sesión */}
                <button
                    onClick={handleLogout}
                    className="border border-light-300 hover:bg-light-200 hover:text-dark text-light px-4 py-2 rounded-lg transition font-semibold"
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
                                {/* ========== NUEVO BOTÓN: VER NOTAS ========== */}
                                <button
                                    onClick={() => handleViewScores(user)}
                                    className="bg-indigo-500 hover:bg-indigo-600 text-white px-3 py-1 rounded text-sm transition"
                                    title="Ver historial de notas"
                                >
                                    📊 Notas
                                </button>
                                {/* ============================================ */}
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

        {/* ========== NUEVO MODAL: HISTORIAL DE NOTAS ========== */}
        {showScoresModal && selectedUserScores && selectedUserInfo && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
            <div className="bg-white rounded-2xl p-8 max-w-3xl w-full my-8">
                <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold">
                    {selectedUserInfo.nombre.charAt(0).toUpperCase()}
                    </div>
                    <div>
                    <h2 className="text-2xl font-bold text-dark">Historial de Simulacros</h2>
                    <p className="text-dark-600">{selectedUserInfo.nombre} • {selectedUserInfo.email}</p>
                    </div>
                </div>
                <button
                    onClick={() => {
                    setShowScoresModal(false)
                    setSelectedUserScores(null)
                    setSelectedUserInfo(null)
                    }}
                    className="text-dark-400 hover:text-dark"
                >
                    ✕
                </button>
                </div>

                {/* Estadísticas Generales */}
                {selectedUserScores.stats.totalAttempts > 0 ? (
                <>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    <div className="bg-blue-50 p-4 rounded-xl text-center">
                        <p className="text-2xl font-bold text-blue-600">{selectedUserScores.stats.totalAttempts}</p>
                        <p className="text-xs text-blue-600">Intentos</p>
                    </div>
                    <div className="bg-green-50 p-4 rounded-xl text-center">
                        <p className="text-2xl font-bold text-green-600">{selectedUserScores.stats.averageScore}</p>
                        <p className="text-xs text-green-600">Promedio</p>
                    </div>
                    <div className="bg-purple-50 p-4 rounded-xl text-center">
                        <p className="text-2xl font-bold text-purple-600">{selectedUserScores.stats.highestScore}</p>
                        <p className="text-xs text-purple-600">Máxima</p>
                    </div>
                    <div className="bg-orange-50 p-4 rounded-xl text-center">
                        <p className="text-2xl font-bold text-orange-600">{selectedUserScores.stats.lowestScore}</p>
                        <p className="text-xs text-orange-600">Mínima</p>
                    </div>
                    </div>

                    {/* Lista de Resultados */}
                    <div className="max-h-96 overflow-y-auto">
                    <h3 className="font-semibold text-dark mb-3">Historial Completo</h3>
                    <div className="space-y-3">
                        {selectedUserScores.results
                        .sort((a, b) => b.timestamp - a.timestamp)
                        .map((result, index) => (
                            <div 
                            key={result.id} 
                            className="bg-light-50 p-4 rounded-xl border border-light-300 hover:shadow-md transition"
                            >
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                <div className="text-2xl">
                                    {getScoreEmoji(result.score)}
                                </div>
                                <div>
                                    <p className="text-sm text-dark-600">
                                    Intento #{selectedUserScores.results.length - index}
                                    </p>
                                    <p className="text-xs text-dark-400">
                                    {formatDate(result.date)}
                                    </p>
                                </div>
                                </div>
                                <div className="text-right">
                                <div className={`inline-flex items-center px-4 py-2 rounded-lg font-bold text-2xl ${getScoreColor(result.score)}`}>
                                    {result.score.toFixed(1)}
                                </div>
                                <p className="text-xs text-dark-400 mt-1">
                                    Tiempo: {Math.floor(result.timeSpent / 60)}:{(result.timeSpent % 60).toString().padStart(2, '0')} min
                                </p>
                                </div>
                            </div>
                            </div>
                        ))}
                    </div>
                    </div>
                </>
                ) : (
                <div className="text-center py-12">
                    <div className="text-6xl mb-4">📚</div>
                    <p className="text-dark-600 text-lg">
                    Este usuario aún no ha realizado ningún simulacro
                    </p>
                </div>
                )}

                <div className="mt-6">
                <button
                    onClick={() => {
                    setShowScoresModal(false)
                    setSelectedUserScores(null)
                    setSelectedUserInfo(null)
                    }}
                    className="w-full bg-primary hover:bg-primary-600 text-white py-3 rounded-lg font-semibold transition"
                >
                    Cerrar
                </button>
                </div>
            </div>
            </div>
        )}
        {/* ==================================================== */}
        </div>
    )
}