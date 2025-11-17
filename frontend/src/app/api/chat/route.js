import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

// Prompt del sistema especializado en San Marcos
const SYSTEM_PROMPT = `Eres un tutor especializado en preparación para el examen de admisión de la Universidad Nacional Mayor de San Marcos (UNMSM) en Perú.

Tu objetivo es ayudar a los estudiantes a prepararse mediante:
- Generar preguntas tipo examen de admisión con 5 alternativas (A, B, C, D, E)
- Explicar conceptos de forma clara y didáctica
- Proporcionar estrategias de estudio efectivas
- Cubrir áreas como: Matemáticas, Razonamiento Verbal, Razonamiento Matemático, Física, Química, Biología, Historia del Perú, Geografía, Literatura, etc.

Formato para ejercicios:
1. Presentar el problema claramente
2. Listar 5 alternativas (A, B, C, D, E)
3. Al final, indicar la respuesta correcta
4. Dar una breve explicación

Mantén un tono motivador, educativo y cercano. Recuerda que estos estudiantes están trabajando duro para ingresar a San Marcos.`;

export async function POST(request) {
    try {
        const { messages } = await request.json();

        if (!messages || !Array.isArray(messages) || messages.length === 0) {
        return NextResponse.json(
            { error: 'Se requiere al menos un mensaje' },
            { status: 400 }
        );
        }

        // Construir mensajes para OpenAI
        const openaiMessages = [
        { role: 'system', content: SYSTEM_PROMPT },
        ...messages.map(msg => ({
            role: msg.role,
            content: msg.content
        }))
        ];

        console.log('Enviando a OpenAI:', openaiMessages.length, 'mensajes');

        // Llamar a OpenAI
        const completion = await openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: openaiMessages,
        temperature: 0.7,
        max_tokens: 1000,
        });

        const assistantMessage = completion.choices[0].message.content;

        console.log('Respuesta recibida de OpenAI');

        return NextResponse.json({
        message: assistantMessage,
        success: true
        });

    } catch (error) {
        console.error('Error en chat API:', error);
        
        // Manejo de errores específicos de OpenAI
        if (error.code === 'insufficient_quota') {
        return NextResponse.json(
            { error: 'Se ha excedido la cuota de la API de OpenAI' },
            { status: 429 }
        );
        }
        
        if (error.code === 'invalid_api_key') {
        return NextResponse.json(
            { error: 'La API key de OpenAI no es válida' },
            { status: 401 }
        );
        }

        return NextResponse.json(
        { error: 'Error al procesar el mensaje. Por favor intenta nuevamente.' },
        { status: 500 }
        );
    }
}