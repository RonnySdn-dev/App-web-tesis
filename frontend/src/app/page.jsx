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
        <section className="py-20 px-6">
            <div className="container mx-auto max-w-4xl text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-dark mb-6">
                Prepárate para el 
                <span className="text-primary block">Examen de San Marcos</span>
            </h1>
            <p className="text-xl text-dark-600 mb-8 max-w-2xl mx-auto">
                Plataforma especializada con inteligencia artificial para tu preparación al examen de admisión UNMSM. Ejercicios basados en exámenes reales.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                href="/auth/login" 
                className="bg-primary text-light px-8 py-4 rounded-lg font-semibold hover:bg-primary-600 transition shadow-lg"
                >
                Iniciar Sesión
                </Link>
                <Link 
                href="/auth/register" 
                className="border-2 border-dark text-dark px-8 py-4 rounded-lg font-semibold hover:bg-dark hover:text-light transition"
                >
                Registrarse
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
                <p className="text-dark-600">Asistente IA entrenado específicamente en exámenes de San Marcos</p>
                </div>
                <div className="text-center p-6">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl text-light">📚</span>
                </div>
                <h3 className="text-xl font-semibold mb-3">Ejercicios Reales</h3>
                <p className="text-dark-600">Basados en exámenes de los últimos 10 años de la UNMSM</p>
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