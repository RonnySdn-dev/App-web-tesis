export default function ChatMessage({ message }) {
    const isUser = message.role === 'user'
    
    // Formatear el contenido (preservar saltos de línea y formato)
    const formatContent = (content) => {
        return content.split('\n').map((line, i) => (
        <span key={i}>
            {line}
            {i < content.split('\n').length - 1 && <br />}
        </span>
        ))
    }
    
    return (
        <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
        <div className={`max-w-3xl rounded-2xl p-4 ${
            isUser 
            ? 'bg-primary text-white rounded-br-none shadow-md' 
            : 'bg-light-200 text-dark rounded-bl-none shadow-sm'
        }`}>
            {/* Icono de usuario o asistente */}
            {!isUser && (
            <div className="flex items-center mb-2">
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center mr-2">
                <span className="text-white text-xs font-bold">AI</span>
                </div>
                <span className="text-xs font-semibold text-dark-600">
                Asistente San Marcos
                </span>
            </div>
            )}
            
            <div className={`leading-relaxed ${isUser ? 'text-white' : 'text-dark'}`}>
            {formatContent(message.content)}
            </div>
            
            {/* Timestamp */}
            <div className={`text-xs mt-2 ${isUser ? 'text-white/70' : 'text-dark-400'}`}>
            {new Date().toLocaleTimeString('es-PE', { 
                hour: '2-digit', 
                minute: '2-digit' 
            })}
            </div>
        </div>
        </div>
    )
}