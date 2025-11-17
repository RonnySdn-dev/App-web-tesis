import bcrypt from 'bcryptjs';

// Base de datos en memoria (solo para desarrollo)
let users = [
    {
        id: 1,
        nombre: 'Usuario Demo',
        email: 'demo@studyfetch.com',
        contrasena_hash: '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdCvWfWInoHm/OS' // password123
    }
];

export class AuthService {
    static async registerUser(userData) {
        try {
            // Verificar si el usuario ya existe
            const existingUser = users.find(u => u.email === userData.email);
            if (existingUser) {
                return {
                    success: false,
                    error: 'El usuario ya existe'
                };
            }

            // Hash de la contraseña
            const hashedPassword = await bcrypt.hash(userData.contrasena, 12);
            
            const newUser = {
                id: users.length + 1,
                nombre: userData.nombre,
                email: userData.email,
                contrasena_hash: hashedPassword,
                fecha_registro: new Date().toISOString()
            };
            
            users.push(newUser);
            
            return {
                success: true,
                user: {
                    id: newUser.id,
                    nombre: newUser.nombre,
                    email: newUser.email
                }
            };
        } catch (error) {
            return {
                success: false,
                error: 'Error al registrar usuario'
            };
        }
    }

    static async loginUser(email, password) {
        try {
            const user = users.find(u => u.email === email);
            
            if (!user) {
                return {
                    success: false,
                    error: 'Usuario no encontrado'
                };
            }
            
            const isValid = await bcrypt.compare(password, user.contrasena_hash);
            
            if (!isValid) {
                return {
                    success: false,
                    error: 'Contraseña incorrecta'
                };
            }
            
            return {
                success: true,
                user: {
                    id: user.id,
                    nombre: user.nombre,
                    email: user.email
                }
            };
        } catch (error) {
            return {
                success: false,
                error: 'Error en el login'
            };
        }
    }
}