// Este archivo solo se usa en el lado del cliente

// Inicializar usuarios si no existen
const initializeUsers = () => {
    if (typeof window === 'undefined') return;
    
    const existing = localStorage.getItem('studyfetch_users');
    if (!existing) {
        const defaultUsers = [];
        localStorage.setItem('studyfetch_users', JSON.stringify(defaultUsers));
        console.log('Usuarios inicializados:', defaultUsers.map(u => u.email));
    }
    };

    // Ejecutar al importar
    if (typeof window !== 'undefined') {
    initializeUsers();
    }

    export class AuthClient {
    static registerUser(userData) {
        return new Promise((resolve) => {
        try {
            console.log('Iniciando registro para:', userData.email);
            
            // Validar formato de email
            if (!userData.email.includes('@gmail.com')) {
            resolve({
                success: false,
                error: 'Por favor usa un correo de Gmail (ejemplo@gmail.com)'
            });
            return;
            }

            // Obtener usuarios actuales
            const users = this.getUsers();
            console.log('Usuarios existentes:', users.map(u => u.email));

            // Verificar si el usuario ya existe
            const existingUser = users.find(u => u.email === userData.email);
            if (existingUser) {
            resolve({
                success: false,
                error: 'Este correo ya está registrado'
            });
            return;
            }

            // Validar contraseña
            if (userData.contrasena.length < 6) {
            resolve({
                success: false,
                error: 'La contraseña debe tener al menos 6 caracteres'
            });
            return;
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
            localStorage.setItem('studyfetch_users', JSON.stringify(users));
            
            console.log('Usuario registrado exitosamente:', newUser.email);
            console.log('Total de usuarios:', users.length);

            resolve({
            success: true,
            user: {
                id: newUser.id,
                nombre: newUser.nombre,
                email: newUser.email
            }
            });

        } catch (error) {
            console.error('Error en registro:', error);
            resolve({
            success: false,
            error: 'Error al registrar usuario'
            });
        }
        });
    }

    static loginUser(email, password) {
        return new Promise((resolve) => {
        try {
            console.log('Intentando login para:', email);
            
            // Obtener usuarios
            const users = this.getUsers();
            console.log('Usuarios en sistema:', users.map(u => u.email));
            
            // Buscar usuario
            const user = users.find(u => u.email === email);
            
            if (!user) {
            console.log('Usuario no encontrado');
            resolve({
                success: false,
                error: 'Usuario no encontrado'
            });
            return;
            }

            console.log('Usuario encontrado, verificando contraseña...');

            // Verificar contraseña
            if (user.contrasena_hash !== password) {
            console.log('Contraseña incorrecta');
            resolve({
                success: false,
                error: 'Contraseña incorrecta'
            });
            return;
            }

            console.log('Login exitoso');
            
            // Guardar sesión actual
            localStorage.setItem('studyfetch_current_user', JSON.stringify({
            id: user.id,
            nombre: user.nombre,
            email: user.email
            }));

            resolve({
            success: true,
            user: {
                id: user.id,
                nombre: user.nombre,
                email: user.email
            }
            });

        } catch (error) {
            console.error('Error en login:', error);
            resolve({
            success: false,
            error: 'Error en el login'
            });
        }
        });
    }

    static getUsers() {
        try {
        const stored = localStorage.getItem('studyfetch_users');
        return stored ? JSON.parse(stored) : [];
        } catch (error) {
        console.error('Error obteniendo usuarios:', error);
        return [];
        }
    }

    static getCurrentUser() {
        try {
        const stored = localStorage.getItem('studyfetch_current_user');
        return stored ? JSON.parse(stored) : null;
        } catch (error) {
        console.error('Error obteniendo usuario actual:', error);
        return null;
        }
    }

    static logout() {
        localStorage.removeItem('studyfetch_current_user');
        console.log('Sesión cerrada');
    }

    // Para debugging
    static debug() {
        console.log('DEBUG - Estado actual:');
        console.log('Usuario actual:', this.getCurrentUser());
        console.log('Todos los usuarios:', this.getUsers());
    }
}