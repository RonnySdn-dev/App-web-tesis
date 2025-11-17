'use client'
import { useState, useRef, useEffect } from 'react'
import { AuthClient } from '@/lib/auth-client'
import { ChatClient } from '@/lib/chat-client'
import ChatMessage from './ChatMessage'
import ChatInput from './ChatInput'

export default function ChatInterface() {
    const [messages, setMessages] = useState([])
    const [isLoading, setIsLoading] = useState(false)
    const [currentConversationId, setCurrentConversationId] = useState(null)
    const [error, setError] = useState(null)
    const [isInitialized, setIsInitialized] = useState(false)
    const messagesEndRef = useRef(null)
    const currentUser = AuthClient.getCurrentUser()

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
    }

    useEffect(() => {
        scrollToBottom()
    }, [messages])

    // Inicializar conversación
    useEffect(() => {
        if (!currentUser || isInitialized) return;

        console.log('Inicializando chat para usuario:', currentUser.email);

        // Mensaje de bienvenida inicial
        const welcomeMessage = {
        id: 'welcome',
        role: 'assistant',
        content: '¡Hola! 👋 Soy tu asistente de estudio para el examen de admisión de San Marcos. ¿En qué área necesitas practicar hoy?\n\nPuedo ayudarte con:\n📐 Matemáticas\n⚛️ Física y Química\n📚 Razonamiento Verbal\n🔢 Razonamiento Matemático\n🌍 Geografía e Historia\n...y mucho más!\n\n¿Qué te gustaría estudiar?'
        };
        
        setMessages([welcomeMessage]);

        // Crear nueva conversación
        try {
        const conversation = ChatClient.createConversation(
            currentUser.id,
            'Nueva conversación'
        );
        console.log('Conversación creada:', conversation.id);
        setCurrentConversationId(conversation.id);
        setIsInitialized(true);
        } catch (error) {
        console.error('Error creando conversación:', error);
        setError('Error al inicializar el chat');
        }
    }, [currentUser, isInitialized]);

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

        // Agregar mensaje del usuario a la UI
        const userMessage = { 
        id: Date.now().toString(), 
        role: 'user', 
        content: messageText 
        };
        
        setMessages(prev => [...prev, userMessage]);
        setIsLoading(true);

        try {
        console.log('Usuario:', currentUser.id);
        console.log('Conversación:', currentConversationId);
        
        // Verificar que la conversación existe antes de agregar mensaje
        const existingConversation = ChatClient.getConversation(currentUser.id, currentConversationId);
        
        if (!existingConversation) {
            console.error('Conversación no encontrada, creando nueva...');
            const newConversation = ChatClient.createConversation(
            currentUser.id,
            messageText.substring(0, 50)
            );
            setCurrentConversationId(newConversation.id);
            
            // Guardar mensaje en la nueva conversación
            ChatClient.addMessage(
            currentUser.id,
            newConversation.id,
            'user',
            messageText
            );
        } else {
            // Guardar mensaje del usuario en localStorage
            ChatClient.addMessage(
            currentUser.id,
            currentConversationId,
            'user',
            messageText
            );

            // Actualizar título de la conversación si es el primer mensaje real
            if (existingConversation.messages.length === 1) {
            const title = messageText.substring(0, 50) + (messageText.length > 50 ? '...' : '');
            ChatClient.updateConversationTitle(currentUser.id, currentConversationId, title);
            }
        }

        // Obtener historial de mensajes actualizado
        const conversationData = ChatClient.getConversation(currentUser.id, currentConversationId);
        const chatHistory = conversationData.messages.map(msg => ({
            role: msg.role,
            content: msg.content
        }));

        console.log('Enviando historial de', chatHistory.length, 'mensajes a la API');

        // Llamar a la API de chat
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

        console.log('Respuesta recibida de la API');

        // Agregar respuesta del asistente
        const assistantMessage = {
            id: (Date.now() + 1).toString(),
            role: 'assistant',
            content: data.message
        };

        setMessages(prev => [...prev, assistantMessage]);

        // Guardar respuesta en localStorage
        ChatClient.addMessage(
            currentUser.id,
            currentConversationId,
            'assistant',
            data.message
        );

        console.log('Mensaje guardado correctamente');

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
        <div className="flex flex-col h-full">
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

        {/* Chat Messages */}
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

        {/* Chat Input */}
        <div className="border-t border-light-300 p-6">
            <ChatInput onSendMessage={handleSendMessage} disabled={isLoading} />
        </div>
        </div>
    );
}