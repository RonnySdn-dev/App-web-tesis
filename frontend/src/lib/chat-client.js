// Servicio para manejar conversaciones en el cliente
// Usa localStorage para persistencia

export class ChatClient {
  // Obtener todas las conversaciones del usuario actual
    static getConversations(userId) {
        try {
        const key = `studyfetch_conversations_${userId}`;
        const stored = localStorage.getItem(key);
        return stored ? JSON.parse(stored) : [];
        } catch (error) {
        console.error('Error obteniendo conversaciones:', error);
        return [];
        }
    }

    // Guardar conversaciones
    static saveConversations(userId, conversations) {
        try {
        const key = `studyfetch_conversations_${userId}`;
        localStorage.setItem(key, JSON.stringify(conversations));
        } catch (error) {
        console.error('Error guardando conversaciones:', error);
        }
    }

    // Crear nueva conversación
    static createConversation(userId, title) {
        const conversations = this.getConversations(userId);
        
        // Limpiar conversaciones vacías antes de crear una nueva
        const nonEmptyConversations = conversations.filter(
        conv => conv.messages && conv.messages.length > 0
        );
        
        // Verificar límite de 10 conversaciones (solo las que tienen mensajes)
        if (nonEmptyConversations.length >= 10) {
        // Eliminar la más antigua (FIFO)
        nonEmptyConversations.shift();
        }

        const newConversation = {
        id: Date.now().toString(),
        userId,
        title: title || 'Nueva conversación',
        messages: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
        };

        nonEmptyConversations.push(newConversation);
        this.saveConversations(userId, nonEmptyConversations);
        
        return newConversation;
    }

    // Obtener una conversación específica
    static getConversation(userId, conversationId) {
        const conversations = this.getConversations(userId);
        return conversations.find(c => c.id === conversationId);
    }

    // Agregar mensaje a conversación
    static addMessage(userId, conversationId, role, content) {
        const conversations = this.getConversations(userId);
        const conversationIndex = conversations.findIndex(c => c.id === conversationId);
        
        if (conversationIndex === -1) {
        console.error('Conversación no encontrada:', conversationId);
        console.log('Conversaciones disponibles:', conversations.map(c => c.id));
        throw new Error('Conversación no encontrada');
        }

        const message = {
        id: Date.now().toString(),
        role,
        content,
        createdAt: new Date().toISOString()
        };

        conversations[conversationIndex].messages.push(message);
        conversations[conversationIndex].updatedAt = new Date().toISOString();
        
        this.saveConversations(userId, conversations);
        
        console.log('Mensaje agregado. Total de mensajes:', conversations[conversationIndex].messages.length);
        
        return message;
    }

    // Eliminar conversación
    static deleteConversation(userId, conversationId) {
        const conversations = this.getConversations(userId);
        const filtered = conversations.filter(c => c.id !== conversationId);
        this.saveConversations(userId, filtered);
    }

    // Actualizar título de conversación
    static updateConversationTitle(userId, conversationId, title) {
        const conversations = this.getConversations(userId);
        const conversationIndex = conversations.findIndex(c => c.id === conversationId);
        
        if (conversationIndex !== -1) {
        conversations[conversationIndex].title = title;
        conversations[conversationIndex].updatedAt = new Date().toISOString();
        this.saveConversations(userId, conversations);
        }
    }
}