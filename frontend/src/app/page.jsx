import Link from 'next/link'

export default function HomePage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-light to-light-200">
        {/* Header */}
        <header className="bg-dark text-light py-4 px-6">
            <div className="container mx-auto flex justify-between items-center">
            <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded-full"></div>
                <span className="text-xl font-bold">STUDYFETCH</span>
            </div>
            <nav className="hidden md:flex space-x-6">
                <a href="#features" className="hover:text-primary transition">Características</a>
                <a href="#about" className="hover:text-primary transition">Acerca de</a>
            </nav>
            </div>
        </header>

        {/* Hero Section */}
        <section 
        className="relative min-h-[600px] flex items-center py-20 px-6 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/imagenes/Estudiantes.png')" }}
        >
            <div className="absolute inset-0 bg-black/70"></div>
            <div className="relative z-10 container mx-auto max-w-4xl text-center text-white">
                
                <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                    Prepárate para el 
                    <span className="block">Examen de Admision</span>
                </h1>
                
                <p className="text-lg md:text-xl mb-10 max-w-2xl mx-auto opacity-90">
                    Plataforma especializada con inteligencia artificial para tu preparación al examen de admisión. Ejercicios basados en exámenes reales.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center font-semibold">
                    <Link 
                        href="/auth/register" 
                        className="bg-red-600 text-white px-8 py-3 rounded-md hover:bg-red-700 transition-colors duration-300"
                    >
                        Registrarse
                    </Link>
                    <Link 
                        href="/auth/login" 
                        className="bg-transparent text-white border-2 border-white px-8 py-3 rounded-md hover:bg-white hover:text-black transition-colors duration-300"
                    >
                        Iniciar Sesión
                    </Link>
                </div>
            </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-16 bg-white px-6">
            <div className="container mx-auto max-w-6xl">
            <h2 className="text-3xl font-bold text-center text-dark mb-12">Características Principales</h2>
            <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center p-6">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl text-light">🤖</span>
                </div>
                <h3 className="text-xl font-semibold mb-3">Chatbot Especializado</h3>
                <p className="text-dark-600">Asistente IA entrenado específicamente en exámenes de Admision</p>
                </div>
                <div className="text-center p-6">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl text-light">📚</span>
                </div>
                <h3 className="text-xl font-semibold mb-3">Ejercicios Reales</h3>
                <p className="text-dark-600">Basados en exámenes de los últimos 10 años de la universidades Nacionales</p>
                </div>
                <div className="text-center p-6">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl text-light">⚡</span>
                </div>
                <h3 className="text-xl font-semibold mb-3">Respuesta Rápida</h3>
                <p className="text-dark-600">Generación instantánea de ejercicios y explicaciones</p>
                </div>
            </div>
            </div>
        </section>

        {/* Footer */}
        <footer className="bg-dark text-light py-8 px-6 mt-auto">
            <div className="container mx-auto text-center">
            <p>&copy; 2024 STUDYFETCH. Todos los derechos reservados.</p>
            </div>
        </footer>
        </div>
    )
}