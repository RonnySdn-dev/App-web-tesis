// Usaremos una variable global en memoria para el servidor
let memoryUsers = [
    {
        id: 1,
        nombre: 'Usuario Demo',
        email: 'demo@gmail.com',
        contrasena_hash: 'password123',
        fecha_registro: new Date().toISOString()
    }
];

// Función para obtener usuarios desde localStorage
const getUsersFromStorage = () => {
    if (typeof window === 'undefined') {
        return [...memoryUsers];
    }
    
    try {
        const stored = localStorage.getItem('studyfetch_users');
        if (stored) {
            const parsed = JSON.parse(stored);
            // Actualizar también la memoria del servidor
            memoryUsers = parsed;
            return parsed;
        }
    } catch (error) {
        console.error('Error leyendo localStorage:', error);
    }
    
    // Usuario demo por defecto
    return [...memoryUsers];
    };

    // Función para guardar usuarios en localStorage
    const saveUsersToStorage = (users) => {
        // Actualizar memoria del servidor
        memoryUsers = [...users];

        // Guardar en localStorage si estamos en el cliente
        if (typeof window !== 'undefined') {
            try {
                localStorage.setItem('studyfetch_users', JSON.stringify(users));
                console.log('Usuarios guardados en localStorage:', users.map(u => u.email));
                } catch (error) {
                console.error('Error guardando en localStorage:', error);
            }
        }
    };

    export class AuthService {
    static async registerUser(userData) {
        try {
            // Validar formato de email
            if (!userData.email.includes('@gmail.com')) {
                return {
                success: false,
                error: 'Por favor usa un correo de Gmail (ejemplo@gmail.com)'
                };
            }

            // Obtener usuarios actuales
            const users = getUsersFromStorage();
            console.log('Usuarios actuales al registrar:', users.map(u => u.email));

            // Verificar si el usuario ya existe
            const existingUser = users.find(u => u.email === userData.email);
            if (existingUser) {
                return {
                success: false,
                error: 'Este correo ya está registrado'
                };
            }

            // Validar contraseña
            if (userData.contrasena.length < 6) {
                return {
                success: false,
                error: 'La contraseña debe tener al menos 6 caracteres'
                };
            }

            // Crear nuevo usuario
            const newUser = {
                id: users.length + 1,
                nombre: `${userData.nombre} ${userData.apellido}`,
                email: userData.email,
                contrasena_hash: userData.contrasena,
                telefono: userData.telefono || '',
                sexo: userData.sexo || '',
                fecha_registro: new Date().toISOString()
            };

            // Agregar y guardar
            users.push(newUser);
            saveUsersToStorage(users);
            
            console.log('Usuario registrado:', newUser.email);
            console.log('Usuarios en sistema:', users.map(u => u.email));

            return {
                success: true,
                user: {
                    id: newUser.id,
                    nombre: newUser.nombre,
                    email: newUser.email
                }
            };
        } catch (error) {
        console.error('Error en registro:', error);
        return {
            success: false,
            error: 'Error al registrar usuario'
        };
        }
    }

    static async loginUser(email, password) {
        try {
        console.log('Buscando usuario:', email);
        
        // Obtener usuarios actuales
        const users = getUsersFromStorage();
        console.log('Usuarios disponibles:', users.map(u => u.email));
        
        // Buscar usuario
        const user = users.find(u => u.email === email);
        
        if (!user) {
            console.log('Usuario no encontrado:', email);
            return {
            success: false,
            error: 'Usuario no encontrado'
            };
        }

        console.log('Usuario encontrado:', user.email);
        console.log('Contraseña recibida:', password);
        console.log('Contraseña guardada:', user.contrasena_hash);

        // Verificar contraseña
        if (user.contrasena_hash !== password) {
            console.log('Contraseña incorrecta');
            return {
                success: false,
                error: 'Contraseña incorrecta'
            };
        }

        console.log('Login exitoso para:', user.email);
        
        // Guardar sesión actual en localStorage
        if (typeof window !== 'undefined') {
            localStorage.setItem('studyfetch_current_user', JSON.stringify({
            id: user.id,
            nombre: user.nombre,
            email: user.email
            }));
            console.log('Sesión guardada en localStorage');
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
            console.error('Error en login:', error);
            return {
                success: false,
                error: 'Error en el login'
            };
        }
    }

    // Obtener usuario actual
    static getCurrentUser() {
        if (typeof window !== 'undefined') {
        try {
            const stored = localStorage.getItem('studyfetch_current_user');
            console.log('Usuario actual en localStorage:', stored);
            return stored ? JSON.parse(stored) : null;
        } catch (error) {
            console.error('Error obteniendo usuario actual:', error);
        }
        }
        return null;
    }

    // Cerrar sesión
    static logout() {
        if (typeof window !== 'undefined') {
        localStorage.removeItem('studyfetch_current_user');
        console.log('Sesión cerrada');
        }
    }

    // Para debugging - ver usuarios registrados
    static getUsers() {
        return getUsersFromStorage();
    }

    // Limpiar todos los datos (para testing)
    static clearAllData() {
        if (typeof window !== 'undefined') {
            localStorage.removeItem('studyfetch_users');
            localStorage.removeItem('studyfetch_current_user');
        }
        memoryUsers = [
        {
            id: 1,
            nombre: 'Usuario Demo',
            email: 'demo@gmail.com',
            contrasena_hash: 'password123',
            fecha_registro: new Date().toISOString()
        }
        ];
        console.log('Todos los datos limpiados');
    }
}

/*//import bcrypt from 'bcryptjs';

// Simulación de base de datos en memoria (para desarrollo)
let users = [
    {
        id: 1,
        nombre: 'Usuario Demo',
        email: 'demo@gmail.com',
        contrasena_hash: 'password123', // En realidad debería ser hash
        fecha_registro: new Date().toISOString()
    }
];
// En producción, usarías la base de datos real
//const users = [];

export class AuthService {
    static async registerUser(userData) {
        try {
            // Validar formato de email
            if (!userData.email.includes('@gmail.com')) {
                return {
                success: false,
                error: 'Por favor usa un correo de Gmail (ejemplo@gmail.com)'
                };
            }

            // Verificar si el usuario ya existe
            const existingUser = users.find(u => u.email === userData.email);
            if (existingUser) {
                return {
                success: false,
                error: 'Este correo ya está registrado'
                };
            }

            // Validar contraseña
            if (userData.contrasena.length < 6) {
                return {
                success: false,
                error: 'La contraseña debe tener al menos 6 caracteres'
                };
            }
            
            // crear nuevo usuario
            const newUser = {
                id: users.length + 1,
                nombre: `${userData.nombre} ${userData.apellido}`,
                email: userData.email,
                contrasena_hash: userData.contrasena, // En producción usaríamos bcrypt
                telefono: userData.telefono || '',
                sexo: userData.sexo || '',
                fecha_registro: new Date().toISOString()
            };
            
            users.push(newUser);

            console.log('Usuarios registrados:', users); // Para debug
            console.log('Usuarios en sistema:', users.map(u => ({ email: u.email, pass: u.contrasena_hash })));
            
            return {
                success: true,
                user: {
                    id: newUser.id,
                    nombre: newUser.nombre,
                    email: newUser.email
                }
            };
        } catch (error) {
            console.error('Error en registro:', error);
            return {
                success: false,
                error: 'Error al registrar usuario'
            };
        }
    }

    static async loginUser(email, password) {
        try {
            console.log('Buscando usuario:', email);
            console.log('Usuarios disponibles:', users.map(u => u.email));
            // Buscar usuario (en implementación real, buscar en BD)
            const user = users.find(u => u.email === email);
            
            if (!user) {
                console.log('Usuario no encontrado:', email);
                return {
                    success: false,
                    error: 'Usuario no encontrado'
                };
            }

            console.log('Usuario encontrado:', user.email);
            console.log('Contraseña recibida:', password);
            console.log('Contraseña guardada:', user.contrasena_hash);
            
            // Verificar contraseña
            //const isValid = await bcrypt.compare(password, user.contrasena_hash);
            
            // Verificar contraseña - comparación directa
            if (user.contrasena_hash !== password) {
                console.log('Contraseña incorrecta');
                return {
                success: false,
                error: 'Contraseña incorrecta'
                };
            }

            console.log('Login exitoso para:', user.email);
            return {
                success: true,
                user: {
                id: user.id,
                nombre: user.nombre,
                email: user.email
                }
            };
        } catch (error) {
            console.error('Error en login:', error);
            return {
                success: false,
                error: 'Error en el login'
            };
        }
    }
    static getUsers() {
        return users;
    }
}*/