'use client'
import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { AuthClient } from '@/lib/auth-client'
import { ChatClient } from '@/lib/chat-client'
import {
    Plus,
    Clock,
    BookOpen,
    Atom,
    Calculator,
    Dna,
    Beaker,
    Info,
    Settings,
    LogOut,
    User,
    SendHorizontal,
    Menu,
    X,
    Crown,
    Trash2,
    ChevronLeft,
    ChevronRight,
    FileText  // ← NUEVO ICONO
    } from 'lucide-react'

    const glassPanelClasses = 'bg-white/10 backdrop-blur-xl border border-white/20 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] rounded-[2rem] text-white'
    const glassInputClasses = 'bg-white/20 backdrop-blur-md border border-white/30 rounded-full text-white placeholder:text-white/70'
    const glassButtonClasses = 'bg-white/15 hover:bg-white/25 transition-all backdrop-blur-md border border-white/20 rounded-xl text-white'

    export default function GlassmorphismDashboard() {
    const [messages, setMessages] = useState([])
    const [inputMessage, setInputMessage] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [showSidebar, setShowSidebar] = useState(true)
    const [showProfileMenu, setShowProfileMenu] = useState(false)
    const [conversations, setConversations] = useState([])
    const [currentConversationId, setCurrentConversationId] = useState(null)
    const [showWelcome, setShowWelcome] = useState(true)
    const messagesEndRef = useRef(null)
    const router = useRouter()
    const currentUser = AuthClient.getCurrentUser()

    useEffect(() => {
        if (!currentUser) {
        router.push('/auth/login')
        return
        }
        loadConversations()
        if (!currentConversationId) {
        createNewConversation()
        }
    }, [])

    useEffect(() => {
        scrollToBottom()
    }, [messages])

    useEffect(() => {
        const handleClickOutside = (e) => {
        if (showProfileMenu && !e.target.closest('.profile-menu')) {
            setShowProfileMenu(false)
        }
        }
        document.addEventListener('click', handleClickOutside)
        return () => document.removeEventListener('click', handleClickOutside)
    }, [showProfileMenu])

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }

    const loadConversations = () => {
        if (!currentUser) return
        const userConversations = ChatClient.getConversations(currentUser.id)
        const validConversations = userConversations.filter(c => c.messages && c.messages.length > 0)
        setConversations(validConversations.slice(0, 10))
    }

    const createNewConversation = () => {
        if (!currentUser) return
        const conversation = ChatClient.createConversation(currentUser.id, 'Nueva conversación')
        setCurrentConversationId(conversation.id)
        setMessages([])
        setShowWelcome(true)
    }

    const handleSendMessage = async () => {
        if (!inputMessage.trim() || isLoading || !currentUser || !currentConversationId) return

        // Ocultar bienvenida al enviar primer mensaje
        setShowWelcome(false)

        const userMessage = {
        id: Date.now().toString(),
        role: 'user',
        content: inputMessage
        }

        setMessages(prev => [...prev, userMessage])
        setInputMessage('')
        setIsLoading(true)

        try {
        ChatClient.addMessage(currentUser.id, currentConversationId, 'user', inputMessage)

        const conversation = ChatClient.getConversation(currentUser.id, currentConversationId)
        if (conversation && conversation.messages.length === 1) {
            const title = inputMessage.substring(0, 50) + (inputMessage.length > 50 ? '...' : '')
            ChatClient.updateConversationTitle(currentUser.id, currentConversationId, title)
        }

        const conversationData = ChatClient.getConversation(currentUser.id, currentConversationId)
        const chatHistory = conversationData.messages.map(msg => ({
            role: msg.role,
            content: msg.content
        }))

        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ messages: chatHistory })
        })

        if (!response.ok) throw new Error('Error en la respuesta')

        const data = await response.json()

        const assistantMessage = {
            id: (Date.now() + 1).toString(),
            role: 'assistant',
            content: data.message
        }

        setMessages(prev => [...prev, assistantMessage])
        ChatClient.addMessage(currentUser.id, currentConversationId, 'assistant', data.message)
        loadConversations()

        } catch (error) {
        console.error('Error:', error)
        setMessages(prev => [...prev, {
            id: (Date.now() + 1).toString(),
            role: 'assistant',
            content: '❌ Error al procesar tu mensaje. Intenta nuevamente.'
        }])
        } finally {
        setIsLoading(false)
        }
    }

    const handleLogout = () => {
        if (confirm('¿Estás seguro de cerrar sesión?')) {
        AuthClient.logout()
        router.push('/auth/login')
        }
    }

    const formatDate = (dateString) => {
        const date = new Date(dateString)
        const now = new Date()
        const diffInHours = (now - date) / (1000 * 60 * 60)
        if (diffInHours < 1) return 'Ahora'
        if (diffInHours < 24) return 'Hoy'
        if (diffInHours < 48) return 'Ayer'
        return date.toLocaleDateString('es-PE', { day: 'numeric', month: 'short' })
    }

    const deleteConversation = (convId, e) => {
        e.stopPropagation()
        if (confirm('¿Eliminar esta conversación?')) {
        ChatClient.deleteConversation(currentUser.id, convId)
        loadConversations()
        if (convId === currentConversationId) {
            createNewConversation()
        }
        }
    }

    const loadConversation = (convId) => {
        const conv = ChatClient.getConversation(currentUser.id, convId)
        if (!conv || !conv.messages || conv.messages.length === 0) return
        
        setCurrentConversationId(convId)
        setMessages(conv.messages.map(m => ({
        id: m.id,
        role: m.role,
        content: m.content
        })))
        setShowWelcome(false)
    }

    const suggestions = [
        { icon: <Calculator className="w-5 h-5" />, label: 'Matemática', prompt: 'Dame ejercicios de matemática para San Marcos' },
        { icon: <BookOpen className="w-5 h-5" />, label: 'Comunicación', prompt: 'Ayúdame con razonamiento verbal' },
        { icon: <Atom className="w-5 h-5" />, label: 'Física', prompt: 'Necesito ejercicios de física' },
        { icon: <Beaker className="w-5 h-5" />, label: 'Química', prompt: 'Dame problemas de química' },
        { icon: <Dna className="w-5 h-5" />, label: 'Biología', prompt: 'Quiero practicar biología' },
        { icon: <Info className="w-5 h-5" />, label: 'Historia', prompt: 'Ayúdame con historia del Perú' }
    ]

    return (
        <main className="min-h-screen bg-[#A60202] relative overflow-hidden font-sans antialiased">
        {/* Efectos de luz de fondo */}
        <div className="fixed top-0 left-0 w-[500px] h-[500px] bg-red-500/30 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
        <div className="fixed bottom-0 right-0 w-[500px] h-[500px] bg-orange-500/20 rounded-full blur-[120px] translate-x-1/2 translate-y-1/2 pointer-events-none"></div>

        {/* HEADER STICKY */}
        <header className={`${glassPanelClasses} mx-4 md:mx-6 lg:mx-10 mt-4 md:mt-6 px-6 py-3 flex justify-between items-center z-50 sticky top-4`}>
            <button 
            onClick={() => setShowSidebar(!showSidebar)}
            className="p-2 hover:bg-white/10 rounded-full transition"
            >
            {showSidebar ? <ChevronLeft className="w-6 h-6" /> : <ChevronRight className="w-6 h-6" />}
            </button>
            <h1 className="text-xl font-bold tracking-wider">STUDYFETCH</h1>
            <div className="relative profile-menu">
            <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="w-10 h-10 rounded-full border-2 border-white/50 bg-white/10 flex items-center justify-center hover:bg-white/20 transition"
            >
                <User className="w-6 h-6 text-white/80"/>
            </button>

            {showProfileMenu && (
                <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-2xl shadow-2xl overflow-hidden z-50">
                <div className="p-4 bg-gradient-to-r from-primary to-red-600 text-white">
                    <div className="flex items-center gap-3 mb-2">
                    <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                        <span className="text-xl font-bold">{currentUser?.nombre?.charAt(0).toUpperCase()}</span>
                    </div>
                    <div>
                        <p className="font-semibold">{currentUser?.nombre}</p>
                        <p className="text-xs text-white/80">{currentUser?.email}</p>
                    </div>
                    </div>
                </div>

                <div className="p-2">
                    <button className="w-full flex items-center gap-3 p-3 hover:bg-gray-100 rounded-xl transition text-dark text-left">
                    <User className="w-5 h-5" />
                    <span>Ver Perfil</span>
                    </button>
                    {/* ========== NUEVO BOTÓN: REALIZAR SIMULACRO ========== */}
                    <button 
                        onClick={() => {
                        router.push('/dashboard/practice')
                        setShowProfileMenu(false)
                        }}
                        className="w-full flex items-center gap-3 p-3 hover:bg-blue-50 rounded-xl transition text-dark text-left"
                    >
                        <FileText className="w-5 h-5 text-blue-600" />
                        <span className="font-medium">Realizar Simulacro</span>
                    </button>
                    {/* ===================================================== */}

                    {currentUser?.rol === 'admin' && (
                    <button 
                        onClick={() => {
                        router.push('/admin/dashboard')
                        setShowProfileMenu(false)
                        }}
                        className="w-full flex items-center gap-3 p-3 hover:bg-gray-100 rounded-xl transition text-dark text-left"
                    >
                        <Crown className="w-5 h-5 text-yellow-600" />
                        <span className="font-medium">Panel de Admin</span>
                    </button>
                    )}

                    <button className="w-full flex items-center gap-3 p-3 hover:bg-gray-100 rounded-xl transition text-dark text-left">
                    <Settings className="w-5 h-5" />
                    <span>Configuración</span>
                    </button>

                    <div className="h-px bg-gray-200 my-2"></div>

                    <button 
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 p-3 hover:bg-red-50 rounded-xl transition text-red-600 text-left"
                    >
                    <LogOut className="w-5 h-5" />
                    <span className="font-medium">Cerrar Sesión</span>
                    </button>
                </div>
                </div>
            )}
            </div>
        </header>

        {/* CONTENIDO PRINCIPAL */}
        <div className="flex gap-4 md:gap-6 px-4 md:px-6 lg:px-10 mt-6 pb-6 relative z-10 h-[calc(100vh-120px)]">
            {/* SIDEBAR IZQUIERDO */}
            {showSidebar && (
            <aside className={`${glassPanelClasses} w-80 p-6 flex flex-col gap-6 flex-shrink-0 overflow-y-auto`}>
                <button 
                onClick={createNewConversation}
                className={`${glassButtonClasses} py-3 px-4 flex items-center justify-center gap-2 font-medium`}
                >
                <Plus className="w-5 h-5" />
                <span>Nuevo Chat</span>
                </button>

                <div className="flex flex-col gap-3 flex-1">
                <h3 className="text-sm font-medium text-white/70 uppercase tracking-wider ml-2">Recientes</h3>
                {conversations.length === 0 ? (
                    <p className="text-white/50 text-sm text-center py-4">No hay conversaciones</p>
                ) : (
                    <ul className="flex flex-col gap-2">
                    {conversations.map(conv => (
                        <li key={conv.id} className="relative group">
                        <button 
                            onClick={() => loadConversation(conv.id)}
                            className={`flex items-start gap-3 p-3 hover:bg-white/10 rounded-xl transition w-full text-left ${
                            conv.id === currentConversationId ? 'bg-white/20' : ''
                            }`}
                        >
                            <Clock className="w-5 h-5 text-white/60 flex-shrink-0 mt-0.5" />
                            <div className="flex-1 min-w-0">
                            <p className="truncate text-sm">{conv.title}</p>
                            <p className="text-xs text-white/50">{formatDate(conv.updatedAt)}</p>
                            </div>
                        </button>
                        <button
                            onClick={(e) => deleteConversation(conv.id, e)}
                            className="absolute right-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 p-2 hover:bg-red-500/30 rounded-lg transition"
                        >
                            <Trash2 className="w-4 h-4" />
                        </button>
                        </li>
                    ))}
                    </ul>
                )}
                </div>
            </aside>
            )}

            {/* ÁREA CENTRAL */}
            <section className="flex-1 flex flex-col min-w-0">
            {showWelcome ? (
                <div className="flex-1 flex flex-col justify-center items-center text-center px-4">
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 drop-shadow-lg leading-tight">
                    ¡Hola! Soy tu asistente de estudio...
                </h2>
                <p className="text-white/80 text-lg md:text-xl mb-10 max-w-xl leading-relaxed font-light">
                    Prepárate para el examen de admisión de San Marcos con ejercicios personalizados
                </p>

                <div className="flex flex-wrap justify-center gap-3 mb-12">
                    {suggestions.map((sug, i) => (
                    <button 
                        key={i}
                        onClick={() => setInputMessage(sug.prompt)}
                        className={`${glassButtonClasses} flex items-center gap-2 py-2 px-4 text-sm md:text-base hover:scale-105 active:scale-95`}
                    >
                        {sug.icon}
                        <span>{sug.label}</span>
                    </button>
                    ))}
                </div>
                </div>
            ) : (
                <div className={`${glassPanelClasses} flex-1 p-6 overflow-y-auto mb-6`}>
                <div className="space-y-4">
                    {messages.map(msg => (
                    <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[80%] p-4 rounded-2xl ${
                        msg.role === 'user' 
                            ? 'bg-white text-dark ml-auto' 
                            : 'bg-white/20 backdrop-blur-md text-white'
                        }`}>
                        <p className="whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                        </div>
                    </div>
                    ))}
                    {isLoading && (
                    <div className="flex justify-start">
                        <div className="bg-white/20 backdrop-blur-md p-4 rounded-2xl">
                        <div className="flex space-x-2">
                            <div className="w-2 h-2 bg-white rounded-full animate-bounce"></div>
                            <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                            <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></div>
                        </div>
                        </div>
                    </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>
                </div>
            )}

            {/* INPUT */}
            <div className={`${glassInputClasses} w-full pl-6 pr-2 py-2 flex items-center gap-2 shadow-2xl`}>
                <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && handleSendMessage()}
                placeholder="Escribe tu mensaje..."
                disabled={isLoading}
                className="bg-transparent border-none outline-none flex-1 text-white placeholder:text-white/60 text-lg py-2"
                />
                <button 
                onClick={handleSendMessage}
                disabled={isLoading || !inputMessage.trim()}
                className="bg-white text-[#A60202] p-3 rounded-full hover:bg-white/90 transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                <SendHorizontal className="w-6 h-6" />
                </button>
            </div>
            </section>
        </div>
        </main>
    )
}