// Este archivo solo se usa en el lado del cliente

// CLAVE SECRETA PARA ADMINISTRADORES (6 dígitos)
const ADMIN_SECRET_KEY = '123456'; // Cambia esto por tu clave secreta

// Inicializar usuarios si no existen
const initializeUsers = () => {
    if (typeof window === 'undefined') return;
    
    const existing = localStorage.getItem('studyfetch_users');
    if (!existing) {
        const defaultUsers = [
        {
            id: 1,
            nombre: 'Admin Demo',
            email: 'admin@gmail.com',
            contrasena_hash: 'admin123',
            telefono: '',
            sexo: 'otro',
            rol: 'admin',
            fecha_registro: new Date().toISOString()
        }
        ];
        localStorage.setItem('studyfetch_users', JSON.stringify(defaultUsers));
        console.log('Usuario admin creado:', defaultUsers[0].email);
    }
    };

    // Ejecutar al importar
    if (typeof window !== 'undefined') {
    initializeUsers();
    }

    export class AuthClient {
    // Validar clave secreta de admin
    static validateAdminSecret(secret) {
        return secret === ADMIN_SECRET_KEY;
    }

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

            // Si es admin, validar clave secreta
            if (userData.rol === 'admin') {
            if (!userData.adminSecret) {
                resolve({
                success: false,
                error: 'Debes ingresar la clave secreta de administrador'
                });
                return;
            }

            if (!this.validateAdminSecret(userData.adminSecret)) {
                resolve({
                success: false,
                error: 'Clave secreta de administrador incorrecta'
                });
                return;
            }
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
            rol: userData.rol || 'user', // 'user' o 'admin'
            fecha_registro: new Date().toISOString()
            };

            // Agregar y guardar
            users.push(newUser);
            localStorage.setItem('studyfetch_users', JSON.stringify(users));
            
            console.log('Usuario registrado exitosamente:', newUser.email, 'Rol:', newUser.rol);
            console.log('Total de usuarios:', users.length);

            resolve({
            success: true,
            user: {
                id: newUser.id,
                nombre: newUser.nombre,
                email: newUser.email,
                rol: newUser.rol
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

            console.log('Login exitoso. Rol:', user.rol);
            
            // Guardar sesión actual
            localStorage.setItem('studyfetch_current_user', JSON.stringify({
            id: user.id,
            nombre: user.nombre,
            email: user.email,
            rol: user.rol || 'user'
            }));

            resolve({
            success: true,
            user: {
                id: user.id,
                nombre: user.nombre,
                email: user.email,
                rol: user.rol || 'user'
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

    static isAdmin() {
        const user = this.getCurrentUser();
        return user && user.rol === 'admin';
    }

    static logout() {
        localStorage.removeItem('studyfetch_current_user');
        console.log('Sesión cerrada');
    }

    // CRUD para administradores
    static updateUser(userId, userData) {
        try {
        const users = this.getUsers();
        const userIndex = users.findIndex(u => u.id === userId);
        
        if (userIndex === -1) {
            return { success: false, error: 'Usuario no encontrado' };
        }

        // Actualizar datos
        users[userIndex] = {
            ...users[userIndex],
            ...userData,
            id: userId // Mantener el ID original
        };

        localStorage.setItem('studyfetch_users', JSON.stringify(users));
        
        return { success: true, user: users[userIndex] };
        } catch (error) {
        console.error('Error actualizando usuario:', error);
        return { success: false, error: 'Error al actualizar usuario' };
        }
    }

    static deleteUser(userId) {
        try {
        const users = this.getUsers();
        const filteredUsers = users.filter(u => u.id !== userId);
        
        if (users.length === filteredUsers.length) {
            return { success: false, error: 'Usuario no encontrado' };
        }

        localStorage.setItem('studyfetch_users', JSON.stringify(filteredUsers));
        
        return { success: true };
        } catch (error) {
        console.error('Error eliminando usuario:', error);
        return { success: false, error: 'Error al eliminar usuario' };
        }
    }

    // Para debugging
    static debug() {
        console.log('DEBUG - Estado actual:');
        console.log('Usuario actual:', this.getCurrentUser());
        console.log('Todos los usuarios:', this.getUsers());
        console.log('¿Es admin?:', this.isAdmin());
    }
}