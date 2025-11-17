'use client'
import ChatInterface from '@/components/chat/ChatInterface'

export default function ChatPage() {
    return (
        <div className="max-w-6xl mx-auto">
        <div className="mb-8">
            <h1 className="text-3xl font-bold text-dark mb-2">Asistente de Estudio</h1>
            <p className="text-dark-600">
            Pregúntame sobre cualquier tema del examen de San Marcos. Generaré ejercicios personalizados para ti.
            </p>
        </div>
        
        <div className="bg-white rounded-2xl shadow-lg border border-light-300 h-[600px]">
            <ChatInterface />
        </div>
        </div>
    )
}