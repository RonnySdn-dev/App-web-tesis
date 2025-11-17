'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { AuthClient } from '@/lib/auth-client'
import { ChatClient } from '@/lib/chat-client'

export default function HistoryPage() {
    const [conversations, setConversations] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const router = useRouter()
    const currentUser = AuthClient.getCurrentUser()

    useEffect(() => {
        if (!currentUser) {
        router.push('/auth/login')
        return
        }

        loadConversations()
    }, [currentUser, router])

    const loadConversations = () => {
        try {
        const userConversations = ChatClient.getConversations(currentUser.id)
        // Ordenar por fecha de actualización (más reciente primero)
        const sorted = userConversations.sort((a, b) => 
            new Date(b.updatedAt) - new Date(a.updatedAt)
        )
        setConversations(sorted)
        } catch (error) {
        console.error('Error cargando conversaciones:', error)
        } finally {
        setIsLoading(false)
        }
    }

    const handleDelete = (conversationId, event) => {
        event.stopPropagation()
        
        if (confirm('¿Estás seguro de eliminar esta conversación?')) {
        ChatClient.deleteConversation(currentUser.id, conversationId)
        loadConversations()
        }
    }

    const handleViewConversation = (conversation) => {
        // Por ahora solo mostrar alerta, luego implementarás la vista
        alert(`Ver conversación: ${conversation.title}\nMensajes: ${conversation.messages.length}`)
        // Después podrás hacer: router.push(`/dashboard/chat/${conversation.id}`)
    }

    const formatDate = (dateString) => {
        const date = new Date(dateString)
        const now = new Date()
        const diffInHours = (now - date) / (1000 * 60 * 60)
        
        if (diffInHours < 24) {
        return 'Hoy'
        } else if (diffInHours < 48) {
        return 'Ayer'
        } else {
        return date.toLocaleDateString('es-PE', { 
            day: 'numeric', 
            month: 'short',
            year: 'numeric'
        })
        }
    }

    const getPreview = (messages) => {
        if (!messages || messages.length === 0) {
        return 'Sin mensajes'
        }
        
        // Obtener el primer mensaje del usuario (saltando el de bienvenida)
        const userMessage = messages.find(m => m.role === 'user')
        if (userMessage) {
        return userMessage.content.substring(0, 100) + 
            (userMessage.content.length > 100 ? '...' : '')
        }
        
        return 'Nueva conversación'
    }

    if (isLoading) {
        return (
        <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-center h-64">
            <div className="text-center">
                <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                <p className="text-dark-400">Cargando historial...</p>
            </div>
            </div>
        </div>
        )
    }

    return (
        <div className="max-w-4xl mx-auto">
        <div className="mb-8">
            <h1 className="text-3xl font-bold text-dark mb-2">Historial de Conversaciones</h1>
            <p className="text-dark-600">
            Tienes {conversations.length} de 10 conversaciones guardadas. 
            {conversations.length >= 10 && ' Se eliminará la más antigua al crear una nueva.'}
            </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg border border-light-300">
            {conversations.length === 0 ? (
            <div className="p-12 text-center">
                <div className="text-6xl mb-4">📚</div>
                <h3 className="text-xl font-semibold text-dark mb-2">
                Aún no tienes conversaciones
                </h3>
                <p className="text-dark-600 mb-6">
                Comienza a chatear con el asistente para ver tu historial aquí.
                </p>
                <button
                onClick={() => router.push('/dashboard/chat')}
                className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary-600 transition font-semibold"
                >
                Iniciar Chat
                </button>
            </div>
            ) : (
            <div className="divide-y divide-light-300">
                {conversations.map((conversation) => (
                <div 
                    key={conversation.id} 
                    className="p-6 hover:bg-light-50 transition cursor-pointer group relative"
                    onClick={() => handleViewConversation(conversation)}
                >
                    <div className="flex justify-between items-start mb-2">
                    <div className="flex-1 pr-4">
                        <h3 className="text-lg font-semibold text-dark group-hover:text-primary transition">
                        {conversation.title}
                        </h3>
                        <div className="flex items-center space-x-3 mt-1">
                        <span className="text-sm text-dark-400">
                            {formatDate(conversation.updatedAt)}
                        </span>
                        <span className="text-sm text-dark-400">
                            • {conversation.messages.length} mensajes
                        </span>
                        </div>
                    </div>
                    <button
                        onClick={(e) => handleDelete(conversation.id, e)}
                        className="text-red-500 hover:text-red-700 opacity-0 group-hover:opacity-100 transition p-2"
                        title="Eliminar conversación"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                    </button>
                    </div>
                    <p className="text-dark-600 text-sm">
                    {getPreview(conversation.messages)}
                    </p>
                </div>
                ))}
            </div>
            )}
        </div>

        {/* Info sobre el límite */}
        {conversations.length > 0 && (
            <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start">
                <span className="text-blue-500 text-xl mr-3">ℹ️</span>
                <div>
                <h4 className="font-semibold text-blue-900 mb-1">
                    Sistema de límite de conversaciones
                </h4>
                <p className="text-sm text-blue-700">
                    Puedes tener hasta 10 conversaciones guardadas. Cuando crees la conversación #11, 
                    se eliminará automáticamente la más antigua (sistema FIFO).
                </p>
                </div>
            </div>
            </div>
        )}
        </div>
    )
}