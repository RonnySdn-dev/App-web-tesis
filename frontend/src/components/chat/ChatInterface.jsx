'use client'
import { useState, useRef, useEffect } from 'react'
import { AuthClient } from '@/lib/auth-client'
import { ChatClient } from '@/lib/chat-client'
import ChatMessage from './ChatMessage'
import ChatInput from './ChatInput'
import ChatSidebar from './ChatSidebar'

export default function ChatInterface() {
    const [messages, setMessages] = useState([])
    const [isLoading, setIsLoading] = useState(false)
    const [currentConversationId, setCurrentConversationId] = useState(null)
    const [error, setError] = useState(null)
    const [isSidebarOpen, setIsSidebarOpen] = useState(false)
    const messagesEndRef = useRef(null)
    const currentUser = AuthClient.getCurrentUser()

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
    }

    useEffect(() => {
        scrollToBottom()
    }, [messages])

    // Crear nueva conversación
    const createNewConversation = () => {
        if (!currentUser) return;

        console.log('Creando nueva conversación para usuario:', currentUser.email);

        const welcomeMessage = {
        id: 'welcome',
        role: 'assistant',
        content: '¡Hola! 👋 Soy tu asistente de estudio para el examen de admisión de San Marcos. ¿En qué área necesitas practicar hoy?\n\nPuedo ayudarte con:\n📐 Matemáticas\n⚛️ Física y Química\n📚 Razonamiento Verbal\n🔢 Razonamiento Matemático\n🌍 Geografía e Historia\n...y mucho más!\n\n¿Qué te gustaría estudiar?'
        };
        
        setMessages([welcomeMessage]);

        try {
        const conversation = ChatClient.createConversation(
            currentUser.id,
            'Nueva conversación'
        );
        console.log('Conversación creada:', conversation.id);
        setCurrentConversationId(conversation.id);
        setError(null);
        } catch (error) {
        console.error('Error creando conversación:', error);
        setError('Error al inicializar el chat');
        }
    };

    // Inicializar al cargar
    useEffect(() => {
        if (!currentUser || currentConversationId) return; // Solo crear si no hay conversación activa
        createNewConversation();
    }, [currentUser]); // Solo depende de currentUser

    // Cargar conversación existente
    const loadConversation = (conversationId) => {
        if (!currentUser) return;

        try {
        const conversation = ChatClient.getConversation(currentUser.id, conversationId);
        
        if (!conversation) {
            console.error('Conversación no encontrada');
            return;
        }

        console.log('Cargando conversación:', conversationId, 'con', conversation.messages.length, 'mensajes');
        
        // Verificar que la conversación tenga mensajes
        if (!conversation.messages || conversation.messages.length === 0) {
            console.warn('Conversación vacía, creando nueva');
            createNewConversation();
            return;
        }

        // Cargar mensajes de la conversación
        const loadedMessages = conversation.messages.map(msg => ({
            id: msg.id,
            role: msg.role,
            content: msg.content
        }));

        console.log('Mensajes cargados:', loadedMessages.length);
        
        setMessages(loadedMessages);
        setCurrentConversationId(conversationId);
        setError(null);
        
        // Cerrar sidebar en móvil
        if (window.innerWidth < 1024) {
            setIsSidebarOpen(false);
        }
        } catch (error) {
        console.error('Error cargando conversación:', error);
        setError('Error al cargar la conversación');
        }
    };

    const handleNewChat = () => {
        createNewConversation();
        // Cerrar sidebar en móvil
        if (window.innerWidth < 1024) {
        setIsSidebarOpen(false);
        }
    };

    const handleSendMessage = async (messageText) => {
        if (!currentUser) {
        setError('No hay sesión activa');
        return;
        }

        if (!currentConversationId) {
        setError('Chat no inicializado correctamente');
        return;
        }

        setError(null);

        const userMessage = { 
        id: Date.now().toString(), 
        role: 'user', 
        content: messageText 
        };
        
        setMessages(prev => [...prev, userMessage]);
        setIsLoading(true);

        try {
        console.log('Enviando mensaje. Usuario:', currentUser.id, 'Conversación:', currentConversationId);
        
        const existingConversation = ChatClient.getConversation(currentUser.id, currentConversationId);
        
        if (!existingConversation) {
            console.error('Conversación no encontrada, creando nueva...');
            const newConversation = ChatClient.createConversation(
            currentUser.id,
            messageText.substring(0, 50)
            );
            setCurrentConversationId(newConversation.id);
            
            ChatClient.addMessage(
            currentUser.id,
            newConversation.id,
            'user',
            messageText
            );
        } else {
            ChatClient.addMessage(
            currentUser.id,
            currentConversationId,
            'user',
            messageText
            );

            // Actualizar título si es el primer mensaje
            if (existingConversation.messages.length === 0) {
            const title = messageText.substring(0, 50) + (messageText.length > 50 ? '...' : '');
            ChatClient.updateConversationTitle(currentUser.id, currentConversationId, title);
            }
        }

        const conversationData = ChatClient.getConversation(currentUser.id, currentConversationId);
        const chatHistory = conversationData.messages.map(msg => ({
            role: msg.role,
            content: msg.content
        }));

        console.log('Enviando a API:', chatHistory.length, 'mensajes');

        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: {
            'Content-Type': 'application/json',
            },
            body: JSON.stringify({
            messages: chatHistory
            }),
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || 'Error en la respuesta del servidor');
        }

        const data = await response.json();

        if (!data.success) {
            throw new Error(data.error || 'Error desconocido');
        }

        const assistantMessage = {
            id: (Date.now() + 1).toString(),
            role: 'assistant',
            content: data.message
        };

        setMessages(prev => [...prev, assistantMessage]);

        ChatClient.addMessage(
            currentUser.id,
            currentConversationId,
            'assistant',
            data.message
        );

        console.log('Conversación actualizada correctamente');

        } catch (error) {
        console.error('Error enviando mensaje:', error);
        
        const errorMessage = { 
            id: (Date.now() + 1).toString(),
            role: 'assistant', 
            content: `❌ Lo siento, ocurrió un error: ${error.message}\n\nPor favor verifica que:\n- Tu API key de OpenAI esté configurada correctamente\n- Tengas créditos disponibles en tu cuenta de OpenAI\n- Tu conexión a internet esté activa`
        };
        
        setMessages(prev => [...prev, errorMessage]);
        setError(error.message);
        } finally {
        setIsLoading(false);
        }
    };

    if (!currentUser) {
        return (
        <div className="flex items-center justify-center h-full">
            <p className="text-dark-400">Debes iniciar sesión para usar el chat</p>
        </div>
        );
    }

    return (
        <div className="flex h-full relative">
        {/* Sidebar de Historial */}
        <ChatSidebar 
            isOpen={isSidebarOpen}
            onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
            currentConversationId={currentConversationId}
            onSelectConversation={loadConversation}
            onNewChat={handleNewChat}
        />

        {/* Área principal del chat */}
        <div className="flex-1 flex flex-col">
            {/* Header con botón de historial */}
            <div className="bg-white border-b border-light-300 p-4 flex items-center justify-between">
            <button
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="p-2 hover:bg-light-200 rounded-lg transition flex items-center space-x-2"
            >
                <svg className="w-6 h-6 text-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
                <span className="text-dark font-medium hidden sm:inline">
                {isSidebarOpen ? 'Ocultar Historial' : 'Mostrar Historial'}
                </span>
            </button>

            <button
                onClick={handleNewChat}
                className="bg-primary hover:bg-primary-600 text-white px-4 py-2 rounded-lg font-semibold transition flex items-center space-x-2"
            >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                <span className="hidden sm:inline">Nuevo Chat</span>
            </button>
            </div>

            {/* Error banner */}
            {error && (
            <div className="bg-red-50 border-l-4 border-red-500 p-4 mx-6 mt-4">
                <div className="flex">
                <div className="flex-shrink-0">
                    <span className="text-red-500">⚠️</span>
                </div>
                <div className="ml-3">
                    <p className="text-sm text-red-700">{error}</p>
                </div>
                <button 
                    onClick={() => setError(null)}
                    className="ml-auto text-red-500 hover:text-red-700"
                >
                    ✕
                </button>
                </div>
            </div>
            )}

            {/* Mensajes */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {messages.map((message) => (
                <ChatMessage key={message.id} message={message} />
            ))}
            
            {isLoading && (
                <div className="flex justify-start">
                <div className="bg-light-200 rounded-2xl p-4 max-w-md">
                    <div className="flex space-x-2">
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></div>
                    </div>
                </div>
                </div>
            )}
            <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="border-t border-light-300 p-6">
            <ChatInput onSendMessage={handleSendMessage} disabled={isLoading} />
            </div>
        </div>
        </div>
    );
}