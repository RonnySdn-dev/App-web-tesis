'use client'
import { useState } from 'react'

export default function ChatInput({ onSendMessage, disabled }) {
    const [message, setMessage] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()
        if (message.trim() && !disabled) {
        onSendMessage(message.trim())
        setMessage('')
        }
    }

    return (
        <form onSubmit={handleSubmit} className="flex space-x-4">
            <div className="flex-1">
                <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Escribe tu pregunta o el área que quieres practicar..."
                disabled={disabled}
                className="w-full px-4 py-3 border border-light-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition disabled:opacity-50"
                />
            </div>
            <button
                type="submit"
                disabled={!message.trim() || disabled}
                className="bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-600 focus:ring-2 focus:ring-primary focus:ring-offset-2 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
                Enviar
            </button>
        </form>
    )
}