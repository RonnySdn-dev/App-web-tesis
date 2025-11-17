import { AuthService } from '@/lib/auth';
import { NextResponse } from 'next/server'

export async function POST(request) {
    try {
        const userData = await request.json();
        console.log('Datos recibidos para registro:', userData); // Para debug
        
        // Validaciones básicas
        if (!userData.nombre || !userData.apellido || !userData.email || !userData.contrasena) {
            return NextResponse.json(
                { error: 'Todos los campos son requeridos' },
                { status: 400 }
            );
        }

        if (!userData.sexo) {
        return NextResponse.json(
            { error: 'Por favor selecciona tu sexo' },
            { status: 400 }
        );
        }
        
        if (userData.contrasena.length < 6) {
        return NextResponse.json(
            { error: 'La contraseña debe tener al menos 6 caracteres' },
            { status: 400 }
        )
        }
        
        // Simular registro exitoso
        const result = await AuthService.registerUser(userData);
    
        if (result.success) {
            return NextResponse.json({
                message: 'Usuario registrado exitosamente',
                user: result.user
            }, { status: 201 });
            } else {
            return NextResponse.json(
                { error: result.error },
                { status: 400 }
            );
        }
        
    } catch (error) {
        console.error('Register error:', error)
        return NextResponse.json(
        { error: 'Error interno del servidor' },
        { status: 500 }
        )
    }
}