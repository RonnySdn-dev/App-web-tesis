'use client'
import { useState, useEffect } from 'react'
import { AuthClient } from '@/lib/auth-client'
import { ChatClient } from '@/lib/chat-client'

export default function ChatSidebar({ 
    isOpen, 
    onToggle, 
    currentConversationId, 
    onSelectConversation,
    onNewChat 
    }) {
    const [conversations, setConversations] = useState([])
    const currentUser = AuthClient.getCurrentUser()

    useEffect(() => {
        if (!currentUser) return
        
        loadConversations()
        
        // Recargar conversaciones cuando se abre el sidebar
        if (isOpen) {
        loadConversations()
        }
    }, [isOpen]) // Solo depende de isOpen

    const loadConversations = () => {
        if (!currentUser) return

        try {
        const userConversations = ChatClient.getConversations(currentUser.id)
        
        // Filtrar solo conversaciones con mensajes
        const validConversations = userConversations.filter(
            conv => conv.messages && conv.messages.length > 0
        )
        
        // Ordenar por fecha de actualización (más reciente primero)
        const sorted = validConversations.sort((a, b) => 
            new Date(b.updatedAt) - new Date(a.updatedAt)
        )
        
        setConversations(sorted)
        } catch (error) {
        console.error('Error cargando conversaciones:', error)
        }
    }

    const handleDelete = (conversationId, event) => {
        event.stopPropagation()
        
        if (confirm('¿Estás seguro de eliminar esta conversación?')) {
        ChatClient.deleteConversation(currentUser.id, conversationId)
        loadConversations()
        
        // Si estamos viendo la conversación eliminada, crear una nueva
        if (conversationId === currentConversationId) {
            onNewChat()
        }
        }
    }

    const formatDate = (dateString) => {
        const date = new Date(dateString)
        const now = new Date()
        const diffInHours = (now - date) / (1000 * 60 * 60)
        
        if (diffInHours < 1) {
        return 'Ahora'
        } else if (diffInHours < 24) {
        return 'Hoy'
        } else if (diffInHours < 48) {
        return 'Ayer'
        } else if (diffInHours < 168) { // 7 días
        const days = Math.floor(diffInHours / 24)
        return `Hace ${days} día${days > 1 ? 's' : ''}`
        } else {
        return date.toLocaleDateString('es-PE', { 
            day: 'numeric', 
            month: 'short'
        })
        }
    }

    return (
        <>
        {/* Overlay para móvil */}
        {isOpen && (
            <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
            onClick={onToggle}
            />
        )}

        {/* Sidebar */}
        <div className={`
            fixed top-0 left-0 h-full bg-dark text-light z-50
            transform transition-transform duration-300 ease-in-out
            ${isOpen ? 'translate-x-0' : '-translate-x-full'}
            w-80 flex flex-col
        `}>
            {/* Header */}
            <div className="p-4 border-b border-dark-700 flex items-center justify-between">
            <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <span className="font-bold text-sm">SF</span>
                </div>
                <div>
                <h2 className="font-semibold">STUDYFETCH</h2>
                <p className="text-xs text-light-400">Historial</p>
                </div>
            </div>
            <button
                onClick={onToggle}
                className="p-2 hover:bg-dark-700 rounded-lg transition"
                title="Cerrar historial"
            >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>
            </div>

            {/* Botón Nueva Conversación */}
            <div className="p-4 border-b border-dark-700">
            <button
                onClick={onNewChat}
                className="w-full bg-primary hover:bg-primary-600 text-white py-3 px-4 rounded-lg font-semibold transition flex items-center justify-center space-x-2"
            >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                <span>Nueva Conversación</span>
            </button>
            </div>

            {/* Lista de Conversaciones */}
            <div className="flex-1 overflow-y-auto">
            {conversations.length === 0 ? (
                <div className="p-8 text-center">
                <div className="text-4xl mb-3">💬</div>
                <p className="text-light-400 text-sm">
                    No hay conversaciones guardadas
                </p>
                </div>
            ) : (
                <div className="p-2 space-y-1">
                {conversations.map((conversation) => {
                    const isActive = conversation.id === currentConversationId
                    const messageCount = conversation.messages.length
                    
                    return (
                    <div
                        key={conversation.id}
                        onClick={() => onSelectConversation(conversation.id)}
                        className={`
                        group relative p-3 rounded-lg cursor-pointer transition
                        ${isActive 
                            ? 'bg-primary text-white' 
                            : 'hover:bg-dark-700 text-light-300'
                        }
                        `}
                    >
                        {/* Contenido */}
                        <div className="flex items-start justify-between">
                        <div className="flex-1 min-w-0 pr-2">
                            <h3 className={`
                            text-sm font-medium truncate mb-1
                            ${isActive ? 'text-white' : 'text-light'}
                            `}>
                            {conversation.title}
                            </h3>
                            <div className="flex items-center space-x-2">
                            <span className={`
                                text-xs
                                ${isActive ? 'text-white/70' : 'text-light-400'}
                            `}>
                                {formatDate(conversation.updatedAt)}
                            </span>
                            <span className={`
                                text-xs
                                ${isActive ? 'text-white/70' : 'text-light-400'}
                            `}>
                                • {messageCount} msg
                            </span>
                            </div>
                        </div>

                        {/* Botón eliminar */}
                        <button
                            onClick={(e) => handleDelete(conversation.id, e)}
                            className={`
                            opacity-0 group-hover:opacity-100 transition p-1 rounded
                            ${isActive 
                                ? 'hover:bg-white/20' 
                                : 'hover:bg-dark-600'
                            }
                            `}
                            title="Eliminar"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                        </button>
                        </div>
                    </div>
                    )
                })}
                </div>
            )}
            </div>

            {/* Info del límite */}
            <div className="p-4 border-t border-dark-700">
            <div className="bg-dark-800 rounded-lg p-3">
                <div className="flex items-center space-x-2 mb-1">
                <span className="text-xs">📊</span>
                <span className="text-xs font-semibold">
                    {conversations.length} de 10 conversaciones
                </span>
                </div>
                <p className="text-xs text-light-400">
                Las conversaciones más antiguas se eliminan automáticamente
                </p>
            </div>
            </div>

            {/* Usuario */}
            <div className="p-4 border-t border-dark-700">
            <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <span className="font-semibold text-sm">
                    {currentUser?.nombre?.charAt(0).toUpperCase() || 'U'}
                </span>
                </div>
                <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">
                    {currentUser?.nombre || 'Usuario'}
                </p>
                <p className="text-xs text-light-400 truncate">
                    {currentUser?.email || ''}
                </p>
                </div>
            </div>
            </div>
        </div>
        </>
    )
}