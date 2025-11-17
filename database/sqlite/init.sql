-- Esquema Básico STUDYFETCH - Versión Simple
-- Base de datos: san_marcos.db

-- Tabla de Usuarios (simplificada)
CREATE TABLE IF NOT EXISTS usuarios (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    contrasena_hash TEXT NOT NULL,
    fecha_registro DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de Conversaciones (simplificada)
CREATE TABLE IF NOT EXISTS conversaciones (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    usuario_id INTEGER NOT NULL,
    titulo TEXT NOT NULL DEFAULT 'Nueva conversación',
    fecha_creacion DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
);

-- Tabla de Mensajes (simplificada)
CREATE TABLE IF NOT EXISTS mensajes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    conversacion_id INTEGER NOT NULL,
    tipo TEXT NOT NULL CHECK(tipo IN ('user', 'assistant')),
    contenido TEXT NOT NULL,
    fecha_creacion DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (conversacion_id) REFERENCES conversaciones(id) ON DELETE CASCADE
);

-- Índices básicos para mejor performance
CREATE INDEX IF NOT EXISTS idx_usuarios_email ON usuarios(email);
CREATE INDEX IF NOT EXISTS idx_conversaciones_usuario ON conversaciones(usuario_id);
CREATE INDEX IF NOT EXISTS idx_mensajes_conversacion ON mensajes(conversacion_id);

-- Trigger simple para límite de 10 conversaciones por usuario
CREATE TRIGGER IF NOT EXISTS trigger_limite_conversaciones
AFTER INSERT ON conversaciones
FOR EACH ROW
BEGIN
    DELETE FROM conversaciones 
    WHERE usuario_id = NEW.usuario_id 
    AND id NOT IN (
        SELECT id FROM conversaciones 
        WHERE usuario_id = NEW.usuario_id 
        ORDER BY fecha_creacion DESC 
        LIMIT 10
    );
END;