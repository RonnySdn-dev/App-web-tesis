import { AuthService } from '@/lib/auth';
import { NextResponse } from 'next/server';

export async function POST(request) {
    try {
        const { email, password } = await request.json();
        
        console.log('Intento de login recibido:');
        console.log('Email:', email); // Para debug
        console.log('Contraseña:', password);

        if (!email || !password) {
        return NextResponse.json(
            { error: 'Email y contraseña son requeridos' },
            { status: 400 }
        );
        }

        const result = await AuthService.loginUser(email, password);

        console.log('Resultado del login:', result);
        
        if (result.success) {
            return NextResponse.json({
                message: 'Login exitoso',
                user: result.user
            });
        } else {
            return NextResponse.json(
                { error: result.error },
                { status: 401 }
            );
        }
    } catch (error) {
        console.error('Error en API de login:', error);
        return NextResponse.json(
        { error: 'Error interno del servidor' },
        { status: 500 }
        );
    }
}
/*import { NextResponse } from 'next/server'

// Datos de usuario de prueba
const demoUser = {
    id: 1,
    nombre: 'Usuario Demo',
    email: 'demo@studyfetch.com',
    contrasena: 'password123' // En realidad debería ser un hash
    }

    export async function POST(request) {
    try {
        const { email, password } = await request.json()
        
        if (!email || !password) {
        return NextResponse.json(
            { error: 'Email y contraseña son requeridos' },
            { status: 400 }
        )
        }
        
        // Simular validación (en producción usarías bcrypt)
        if (email === demoUser.email && password === demoUser.contrasena) {
        return NextResponse.json({
            message: 'Login exitoso',
            user: {
            id: demoUser.id,
            nombre: demoUser.nombre,
            email: demoUser.email
            }
        })
        } else {
        return NextResponse.json(
            { error: 'Credenciales incorrectas' },
            { status: 401 }
        )
        }
    } catch (error) {
        console.error('Login error:', error)
        return NextResponse.json(
        { error: 'Error interno del servidor' },
        { status: 500 }
        )
    }
}*/